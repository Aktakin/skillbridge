const express = require('express');
const { body, validationResult, query } = require('express-validator');
const multer = require('multer');
const Skill = require('../models/Skill');
const User = require('../models/User');
const Review = require('../models/Review');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image and video files are allowed'), false);
    }
  }
});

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

// Validation rules for skill creation/update
const skillValidation = [
  body('title').notEmpty().trim().isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('description').notEmpty().isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('category').notEmpty().isIn([
    'Technology', 'Design', 'Writing', 'Marketing', 'Music', 'Photography',
    'Video', 'Business', 'Education', 'Health', 'Home Services', 'Events',
    'Legal', 'Consulting', 'Crafts', 'Other'
  ]).withMessage('Invalid category'),
  body('pricing.amount').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('pricing.type').optional().isIn(['hourly', 'fixed', 'negotiable']),
  body('serviceType').optional().isIn(['remote', 'in-person', 'both']),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('deliveryTime.value').optional().isInt({ min: 1 }),
  body('deliveryTime.unit').optional().isIn(['hours', 'days', 'weeks'])
];

// @route   GET /api/skills
// @desc    Get all skills with filters and search
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isString(),
  query('search').optional().isString(),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('serviceType').optional().isIn(['remote', 'in-person', 'both']),
  query('location').optional().isString(),
  query('sortBy').optional().isIn(['newest', 'oldest', 'price-low', 'price-high', 'rating', 'popular'])
], handleValidationErrors, optionalAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build query
    const query = { isActive: true };

    // Category filter
    if (req.query.category && req.query.category !== 'all') {
      query.category = req.query.category;
    }

    // Search filter
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      query['pricing.amount'] = {};
      if (req.query.minPrice) {
        query['pricing.amount'].$gte = parseFloat(req.query.minPrice);
      }
      if (req.query.maxPrice) {
        query['pricing.amount'].$lte = parseFloat(req.query.maxPrice);
      }
    }

    // Service type filter
    if (req.query.serviceType) {
      query.serviceType = { $in: [req.query.serviceType, 'both'] };
    }

    // Location filter
    if (req.query.location) {
      query.$or = [
        { 'serviceArea.city': new RegExp(req.query.location, 'i') },
        { 'serviceArea.state': new RegExp(req.query.location, 'i') },
        { 'serviceArea.country': new RegExp(req.query.location, 'i') }
      ];
    }

    // Build sort criteria
    let sort = {};
    switch (req.query.sortBy) {
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'price-low':
        sort = { 'pricing.amount': 1 };
        break;
      case 'price-high':
        sort = { 'pricing.amount': -1 };
        break;
      case 'rating':
        sort = { 'rating.average': -1, 'rating.count': -1 };
        break;
      case 'popular':
        sort = { views: -1, orders: -1 };
        break;
      default: // newest
        sort = { createdAt: -1 };
    }

    // If search query, include text score in sort
    if (req.query.search) {
      sort = { score: { $meta: 'textScore' }, ...sort };
    }

    // Execute query
    const skills = await Skill.find(query)
      .populate('provider', 'firstName lastName profilePicture rating location')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Skill.countDocuments(query);

    // Get categories for filter options
    const categories = await Skill.distinct('category', { isActive: true });

    res.json({
      skills,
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
    console.error('Get skills error:', error);
    res.status(500).json({
      message: 'Failed to fetch skills'
    });
  }
});

// @route   GET /api/skills/:id
// @desc    Get skill by ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id)
      .populate('provider', 'firstName lastName profilePicture rating location bio')
      .lean();

    if (!skill || !skill.isActive) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Increment view count (but don't await to avoid slowing response)
    Skill.findByIdAndUpdate(req.params.id, { 
      $inc: { views: 1, 'analytics.impressions': 1 } 
    }).exec();

    // Get reviews for this skill
    const reviews = await Review.find({
      skill: req.params.id,
      status: 'approved',
      isPublic: true
    })
    .populate('reviewer', 'firstName lastName profilePicture')
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();

    // Get related skills (same category, different provider)
    const relatedSkills = await Skill.find({
      category: skill.category,
      provider: { $ne: skill.provider._id },
      isActive: true,
      _id: { $ne: skill._id }
    })
    .populate('provider', 'firstName lastName profilePicture rating')
    .limit(6)
    .lean();

    res.json({
      skill,
      reviews,
      relatedSkills
    });

  } catch (error) {
    console.error('Get skill error:', error);
    res.status(500).json({
      message: 'Failed to fetch skill'
    });
  }
});

// @route   POST /api/skills
// @desc    Create a new skill
// @access  Private
router.post('/', authenticateToken, skillValidation, handleValidationErrors, async (req, res) => {
  try {
    const skillData = {
      ...req.body,
      provider: req.user._id
    };

    const skill = new Skill(skillData);
    await skill.save();

    await skill.populate('provider', 'firstName lastName profilePicture rating');

    res.status(201).json({
      message: 'Skill created successfully',
      skill
    });

  } catch (error) {
    console.error('Create skill error:', error);
    res.status(500).json({
      message: 'Failed to create skill'
    });
  }
});

// @route   PUT /api/skills/:id
// @desc    Update skill
// @access  Private (owner only)
router.put('/:id', authenticateToken, skillValidation, handleValidationErrors, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Check if user is the owner
    if (skill.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const allowedUpdates = [
      'title', 'description', 'category', 'tags', 'pricing', 'deliveryTime',
      'serviceType', 'serviceArea', 'requirements', 'whatYouGet', 'faq',
      'packages', 'isActive', 'metaDescription'
    ];

    const updates = {};
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const updatedSkill = await Skill.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('provider', 'firstName lastName profilePicture rating');

    res.json({
      message: 'Skill updated successfully',
      skill: updatedSkill
    });

  } catch (error) {
    console.error('Update skill error:', error);
    res.status(500).json({
      message: 'Failed to update skill'
    });
  }
});

// @route   DELETE /api/skills/:id
// @desc    Delete skill (soft delete)
// @access  Private (owner only)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Check if user is the owner
    if (skill.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Soft delete by setting isActive to false
    skill.isActive = false;
    await skill.save();

    res.json({
      message: 'Skill deleted successfully'
    });

  } catch (error) {
    console.error('Delete skill error:', error);
    res.status(500).json({
      message: 'Failed to delete skill'
    });
  }
});

// @route   POST /api/skills/:id/upload-media
// @desc    Upload images/videos for skill
// @access  Private (owner only)
router.post('/:id/upload-media', authenticateToken, upload.array('media', 10), async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Check if user is the owner
    if (skill.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: 'No files uploaded'
      });
    }

    const uploadedMedia = [];

    req.files.forEach((file, index) => {
      // In production, upload to Cloudinary or AWS S3
      const mediaUrl = `/uploads/skills/${file.filename}`;
      
      if (file.mimetype.startsWith('image/')) {
        skill.images.push({
          url: mediaUrl,
          caption: req.body.captions ? req.body.captions[index] : '',
          isPrimary: skill.images.length === 0 // First image is primary
        });
      } else if (file.mimetype.startsWith('video/')) {
        skill.videos.push({
          url: mediaUrl,
          caption: req.body.captions ? req.body.captions[index] : '',
          thumbnail: '' // Generate thumbnail in production
        });
      }

      uploadedMedia.push(mediaUrl);
    });

    await skill.save();

    res.json({
      message: 'Media uploaded successfully',
      uploadedMedia,
      skill: {
        images: skill.images,
        videos: skill.videos
      }
    });

  } catch (error) {
    console.error('Upload media error:', error);
    res.status(500).json({
      message: 'Failed to upload media'
    });
  }
});

// @route   GET /api/skills/user/:userId
// @desc    Get all skills by specific user
// @access  Public
router.get('/user/:userId', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], handleValidationErrors, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const skills = await Skill.find({
      provider: req.params.userId,
      isActive: true
    })
    .populate('provider', 'firstName lastName profilePicture rating')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

    const total = await Skill.countDocuments({
      provider: req.params.userId,
      isActive: true
    });

    res.json({
      skills,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get user skills error:', error);
    res.status(500).json({
      message: 'Failed to fetch user skills'
    });
  }
});

// @route   GET /api/skills/categories/stats
// @desc    Get skill statistics by category
// @access  Public
router.get('/categories/stats', async (req, res) => {
  try {
    const stats = await Skill.aggregate([
      {
        $match: { isActive: true }
      },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$pricing.amount' },
          avgRating: { $avg: '$rating.average' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      categoryStats: stats
    });

  } catch (error) {
    console.error('Get category stats error:', error);
    res.status(500).json({
      message: 'Failed to fetch category statistics'
    });
  }
});

module.exports = router;

