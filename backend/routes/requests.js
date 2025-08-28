const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Request = require('../models/Request');
const User = require('../models/User');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Helper function to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Validation rules for request creation
const requestValidation = [
  body('title').notEmpty().trim().isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description').notEmpty().isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('category').notEmpty().isIn([
    'Technology', 'Design', 'Writing', 'Marketing', 'Music', 'Photography',
    'Video', 'Business', 'Education', 'Health', 'Home Services', 'Events',
    'Legal', 'Consulting', 'Crafts', 'Other'
  ]).withMessage('Invalid category'),
  body('budget.min').isFloat({ min: 0 }).withMessage('Minimum budget must be a positive number'),
  body('budget.max').isFloat({ min: 0 }).withMessage('Maximum budget must be a positive number'),
  body('budget.type').optional().isIn(['hourly', 'fixed', 'negotiable']),
  body('deadline').isISO8601().withMessage('Valid deadline date is required'),
  body('urgency').optional().isIn(['low', 'medium', 'high', 'urgent']),
  body('serviceType').optional().isIn(['remote', 'in-person', 'both']),
  body('tags').optional().isArray().withMessage('Tags must be an array')
];

// @route   GET /api/requests
// @desc    Get all requests with filters
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isString(),
  query('search').optional().isString(),
  query('minBudget').optional().isFloat({ min: 0 }),
  query('maxBudget').optional().isFloat({ min: 0 }),
  query('serviceType').optional().isIn(['remote', 'in-person', 'both']),
  query('urgency').optional().isIn(['low', 'medium', 'high', 'urgent']),
  query('location').optional().isString(),
  query('status').optional().isIn(['open', 'in_review', 'assigned', 'in_progress', 'completed', 'cancelled', 'expired']),
  query('sortBy').optional().isIn(['newest', 'oldest', 'budget-low', 'budget-high', 'deadline', 'urgency'])
], handleValidationErrors, optionalAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build query
    const query = { 
      isPublic: true,
      status: { $in: ['open', 'in_review'] },
      expiresAt: { $gt: new Date() }
    };

    // Category filter
    if (req.query.category && req.query.category !== 'all') {
      query.category = req.query.category;
    }

    // Search filter
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    // Budget range filter
    if (req.query.minBudget || req.query.maxBudget) {
      if (req.query.minBudget) {
        query['budget.max'] = { $gte: parseFloat(req.query.minBudget) };
      }
      if (req.query.maxBudget) {
        query['budget.min'] = { $lte: parseFloat(req.query.maxBudget) };
      }
    }

    // Service type filter
    if (req.query.serviceType) {
      query.serviceType = { $in: [req.query.serviceType, 'both'] };
    }

    // Urgency filter
    if (req.query.urgency) {
      query.urgency = req.query.urgency;
    }

    // Location filter
    if (req.query.location) {
      query.$or = [
        { 'location.city': new RegExp(req.query.location, 'i') },
        { 'location.state': new RegExp(req.query.location, 'i') },
        { 'location.country': new RegExp(req.query.location, 'i') }
      ];
    }

    // Status filter (for authenticated users who can see their own requests)
    if (req.query.status && req.user) {
      query.status = req.query.status;
      query.customer = req.user._id;
      delete query.isPublic; // Allow private requests for owner
    }

    // Build sort criteria
    let sort = {};
    switch (req.query.sortBy) {
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'budget-low':
        sort = { 'budget.min': 1 };
        break;
      case 'budget-high':
        sort = { 'budget.max': -1 };
        break;
      case 'deadline':
        sort = { deadline: 1 };
        break;
      case 'urgency':
        sort = { 
          urgency: { 
            $switch: {
              branches: [
                { case: { $eq: ['$urgency', 'urgent'] }, then: 4 },
                { case: { $eq: ['$urgency', 'high'] }, then: 3 },
                { case: { $eq: ['$urgency', 'medium'] }, then: 2 },
                { case: { $eq: ['$urgency', 'low'] }, then: 1 }
              ],
              default: 0
            }
          }
        };
        break;
      default: // newest
        sort = { createdAt: -1 };
    }

    // If search query, include text score in sort
    if (req.query.search) {
      sort = { score: { $meta: 'textScore' }, ...sort };
    }

    // Execute query
    const requests = await Request.find(query)
      .populate('customer', 'firstName lastName profilePicture rating location')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Request.countDocuments(query);

    // Get categories for filter options
    const categories = await Request.distinct('category', { 
      isPublic: true, 
      status: { $in: ['open', 'in_review'] } 
    });

    res.json({
      requests,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      },
      filters: {
        categories
      }
    });

  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({
      message: 'Failed to fetch requests'
    });
  }
});

// @route   GET /api/requests/:id
// @desc    Get request by ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('customer', 'firstName lastName profilePicture rating location bio')
      .populate('proposals.provider', 'firstName lastName profilePicture rating')
      .lean();

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user can view this request
    const isOwner = req.user && request.customer._id.toString() === req.user._id.toString();
    const isPublic = request.isPublic && ['open', 'in_review'].includes(request.status);
    
    if (!isOwner && !isPublic) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Increment view count (but don't await to avoid slowing response)
    Request.findByIdAndUpdate(req.params.id, { 
      $inc: { views: 1, 'analytics.impressions': 1 } 
    }).exec();

    // Hide proposal details from non-owners
    if (!isOwner) {
      request.proposals = request.proposals.map(proposal => ({
        provider: proposal.provider,
        proposedPrice: proposal.proposedPrice,
        proposedTimeline: proposal.proposedTimeline,
        submittedAt: proposal.submittedAt,
        status: proposal.status,
        _id: proposal._id
        // Hide cover letter and attachments from public view
      }));
    }

    res.json({
      request
    });

  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({
      message: 'Failed to fetch request'
    });
  }
});

// @route   POST /api/requests
// @desc    Create a new request
// @access  Private
router.post('/', authenticateToken, requestValidation, handleValidationErrors, async (req, res) => {
  try {
    // Validate budget range
    if (req.body.budget.min > req.body.budget.max) {
      return res.status(400).json({
        message: 'Minimum budget cannot be greater than maximum budget'
      });
    }

    // Validate deadline is in the future
    const deadline = new Date(req.body.deadline);
    if (deadline <= new Date()) {
      return res.status(400).json({
        message: 'Deadline must be in the future'
      });
    }

    const requestData = {
      ...req.body,
      customer: req.user._id,
      deadline: deadline
    };

    const request = new Request(requestData);
    await request.save();

    await request.populate('customer', 'firstName lastName profilePicture rating location');

    res.status(201).json({
      message: 'Request created successfully',
      request
    });

  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({
      message: 'Failed to create request'
    });
  }
});

// @route   PUT /api/requests/:id
// @desc    Update request (owner only)
// @access  Private
router.put('/:id', authenticateToken, requestValidation, handleValidationErrors, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user is the owner
    if (request.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Don't allow updates if request is assigned or completed
    if (['assigned', 'in_progress', 'completed'].includes(request.status)) {
      return res.status(400).json({
        message: 'Cannot update request that is assigned or completed'
      });
    }

    const allowedUpdates = [
      'title', 'description', 'category', 'tags', 'budget', 'deadline',
      'urgency', 'serviceType', 'location', 'requirements', 
      'preferredQualifications', 'additionalInfo', 'isPublic', 'maxProposals'
    ];

    const updates = {};
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    // Validate budget range if being updated
    if (updates.budget && updates.budget.min > updates.budget.max) {
      return res.status(400).json({
        message: 'Minimum budget cannot be greater than maximum budget'
      });
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('customer', 'firstName lastName profilePicture rating location');

    res.json({
      message: 'Request updated successfully',
      request: updatedRequest
    });

  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({
      message: 'Failed to update request'
    });
  }
});

// @route   DELETE /api/requests/:id
// @desc    Delete request (owner only)
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user is the owner
    if (request.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Don't allow deletion if request has accepted proposals or is in progress
    if (['assigned', 'in_progress', 'completed'].includes(request.status)) {
      return res.status(400).json({
        message: 'Cannot delete request that is assigned or completed'
      });
    }

    // Soft delete by changing status
    request.status = 'cancelled';
    await request.save();

    res.json({
      message: 'Request cancelled successfully'
    });

  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({
      message: 'Failed to delete request'
    });
  }
});

// @route   POST /api/requests/:id/proposals
// @desc    Submit proposal for request
// @access  Private
router.post('/:id/proposals', authenticateToken, [
  body('proposedPrice').isFloat({ min: 0 }).withMessage('Proposed price must be a positive number'),
  body('proposedTimeline.value').isInt({ min: 1 }).withMessage('Timeline value must be positive'),
  body('proposedTimeline.unit').isIn(['hours', 'days', 'weeks']).withMessage('Invalid timeline unit'),
  body('coverLetter').notEmpty().trim().isLength({ min: 10, max: 1000 })
    .withMessage('Cover letter must be between 10 and 1000 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { proposedPrice, proposedTimeline, coverLetter, attachments } = req.body;
    
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if request is still open
    if (!['open', 'in_review'].includes(request.status)) {
      return res.status(400).json({
        message: 'Request is no longer accepting proposals'
      });
    }

    // Check if request has expired
    if (request.expiresAt <= new Date()) {
      return res.status(400).json({
        message: 'Request has expired'
      });
    }

    // Check if user is not the request owner
    if (request.customer.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: 'Cannot submit proposal to your own request'
      });
    }

    const proposalData = {
      provider: req.user._id,
      proposedPrice,
      proposedTimeline,
      coverLetter,
      attachments: attachments || []
    };

    await request.addProposal(proposalData);

    // Update request status to in_review if it was open
    if (request.status === 'open') {
      request.status = 'in_review';
      await request.save();
    }

    // Populate the new proposal
    await request.populate('proposals.provider', 'firstName lastName profilePicture rating');

    const newProposal = request.proposals[request.proposals.length - 1];

    res.status(201).json({
      message: 'Proposal submitted successfully',
      proposal: newProposal
    });

  } catch (error) {
    console.error('Submit proposal error:', error);
    
    if (error.message.includes('already submitted')) {
      return res.status(409).json({
        message: error.message
      });
    }
    
    if (error.message.includes('Maximum number')) {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: 'Failed to submit proposal'
    });
  }
});

// @route   PUT /api/requests/:id/proposals/:proposalId/accept
// @desc    Accept a proposal
// @access  Private (request owner only)
router.put('/:id/proposals/:proposalId/accept', authenticateToken, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user is the request owner
    if (request.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const proposal = request.proposals.id(req.params.proposalId);
    if (!proposal) {
      return res.status(404).json({
        message: 'Proposal not found'
      });
    }

    await request.acceptProposal(req.params.proposalId, proposal.provider);

    await request.populate('customer', 'firstName lastName profilePicture');
    await request.populate('selectedProvider', 'firstName lastName profilePicture rating');

    res.json({
      message: 'Proposal accepted successfully',
      request
    });

  } catch (error) {
    console.error('Accept proposal error:', error);
    res.status(500).json({
      message: 'Failed to accept proposal'
    });
  }
});

// @route   PUT /api/requests/:id/proposals/:proposalId/reject
// @desc    Reject a proposal
// @access  Private (request owner only)
router.put('/:id/proposals/:proposalId/reject', authenticateToken, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user is the request owner
    if (request.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    await request.rejectProposal(req.params.proposalId);

    res.json({
      message: 'Proposal rejected successfully'
    });

  } catch (error) {
    console.error('Reject proposal error:', error);
    res.status(500).json({
      message: 'Failed to reject proposal'
    });
  }
});

// @route   PUT /api/requests/:id/complete
// @desc    Mark request as completed
// @access  Private (request owner only)
router.put('/:id/complete', authenticateToken, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: 'Request not found'
      });
    }

    // Check if user is the request owner
    if (request.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    if (request.status !== 'in_progress') {
      return res.status(400).json({
        message: 'Request must be in progress to be completed'
      });
    }

    await request.markCompleted();

    res.json({
      message: 'Request marked as completed',
      request
    });

  } catch (error) {
    console.error('Complete request error:', error);
    res.status(500).json({
      message: 'Failed to complete request'
    });
  }
});

// @route   GET /api/requests/user/:userId
// @desc    Get requests by user (as customer or provider)
// @access  Public
router.get('/user/:userId', [
  query('type').optional().isIn(['customer', 'provider']),
  query('status').optional().isString(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], handleValidationErrors, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (req.query.type === 'customer') {
      query.customer = req.params.userId;
    } else if (req.query.type === 'provider') {
      query.selectedProvider = req.params.userId;
    } else {
      // Get both customer and provider requests
      query.$or = [
        { customer: req.params.userId },
        { selectedProvider: req.params.userId }
      ];
    }

    if (req.query.status) {
      query.status = req.query.status;
    }

    const requests = await Request.find(query)
      .populate('customer', 'firstName lastName profilePicture')
      .populate('selectedProvider', 'firstName lastName profilePicture rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Request.countDocuments(query);

    res.json({
      requests,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get user requests error:', error);
    res.status(500).json({
      message: 'Failed to fetch user requests'
    });
  }
});

module.exports = router;

