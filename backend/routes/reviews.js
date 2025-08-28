const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Review = require('../models/Review');
const Skill = require('../models/Skill');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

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

// Validation rules for review creation
const reviewValidation = [
  body('skill').isMongoId().withMessage('Valid skill ID is required'),
  body('reviewee').isMongoId().withMessage('Valid reviewee ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('title').notEmpty().trim().isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),
  body('content').notEmpty().trim().isLength({ min: 10, max: 1000 })
    .withMessage('Content must be between 10 and 1000 characters'),
  body('detailedRatings.communication').optional().isInt({ min: 1, max: 5 }),
  body('detailedRatings.quality').optional().isInt({ min: 1, max: 5 }),
  body('detailedRatings.timeliness').optional().isInt({ min: 1, max: 5 }),
  body('detailedRatings.professionalism').optional().isInt({ min: 1, max: 5 }),
  body('detailedRatings.value').optional().isInt({ min: 1, max: 5 }),
  body('isRecommended').optional().isBoolean()
];

// @route   GET /api/reviews
// @desc    Get reviews with filters
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('skill').optional().isMongoId(),
  query('reviewee').optional().isMongoId(),
  query('reviewer').optional().isMongoId(),
  query('minRating').optional().isInt({ min: 1, max: 5 }),
  query('sortBy').optional().isIn(['newest', 'oldest', 'rating-high', 'rating-low', 'helpful'])
], handleValidationErrors, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build query
    const query = { 
      status: 'approved',
      isPublic: true
    };

    if (req.query.skill) {
      query.skill = req.query.skill;
    }

    if (req.query.reviewee) {
      query.reviewee = req.query.reviewee;
    }

    if (req.query.reviewer) {
      query.reviewer = req.query.reviewer;
    }

    if (req.query.minRating) {
      query.rating = { $gte: parseInt(req.query.minRating) };
    }

    // Build sort criteria
    let sort = {};
    switch (req.query.sortBy) {
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'rating-high':
        sort = { rating: -1, createdAt: -1 };
        break;
      case 'rating-low':
        sort = { rating: 1, createdAt: -1 };
        break;
      case 'helpful':
        sort = { 'helpfulVotes': -1, createdAt: -1 };
        break;
      default: // newest
        sort = { createdAt: -1 };
    }

    // Execute query
    const reviews = await Review.find(query)
      .populate('reviewer', 'firstName lastName profilePicture')
      .populate('reviewee', 'firstName lastName profilePicture')
      .populate('skill', 'title category pricing')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Review.countDocuments(query);

    res.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({
      message: 'Failed to fetch reviews'
    });
  }
});

// @route   GET /api/reviews/:id
// @desc    Get review by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('reviewer', 'firstName lastName profilePicture')
      .populate('reviewee', 'firstName lastName profilePicture')
      .populate('skill', 'title category pricing images')
      .lean();

    if (!review || review.status !== 'approved' || !review.isPublic) {
      return res.status(404).json({
        message: 'Review not found'
      });
    }

    res.json({
      review
    });

  } catch (error) {
    console.error('Get review error:', error);
    res.status(500).json({
      message: 'Failed to fetch review'
    });
  }
});

// @route   POST /api/reviews
// @desc    Create a new review
// @access  Private
router.post('/', authenticateToken, reviewValidation, handleValidationErrors, async (req, res) => {
  try {
    const { skill, reviewee, rating, title, content, detailedRatings, isRecommended, request } = req.body;

    // Verify skill exists
    const skillDoc = await Skill.findById(skill);
    if (!skillDoc || !skillDoc.isActive) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Verify reviewee exists and is the skill provider
    const revieweeUser = await User.findById(reviewee);
    if (!revieweeUser || revieweeUser._id.toString() !== skillDoc.provider.toString()) {
      return res.status(400).json({
        message: 'Invalid reviewee'
      });
    }

    // Check if reviewer is not the same as reviewee
    if (req.user._id.toString() === reviewee) {
      return res.status(400).json({
        message: 'Cannot review yourself'
      });
    }

    // Check if user already reviewed this skill
    const existingReview = await Review.findOne({
      reviewer: req.user._id,
      skill: skill
    });

    if (existingReview) {
      return res.status(409).json({
        message: 'You have already reviewed this skill'
      });
    }

    // Create review
    const review = new Review({
      reviewer: req.user._id,
      reviewee,
      skill,
      request,
      rating,
      title,
      content,
      detailedRatings,
      isRecommended: isRecommended !== undefined ? isRecommended : rating >= 4,
      isVerified: true // Set to true if user actually used the service
    });

    await review.save();

    // Update skill rating
    await skillDoc.updateRating(rating);

    // Update user rating
    await revieweeUser.updateRating(rating);

    // Populate for response
    await review.populate('reviewer', 'firstName lastName profilePicture');
    await review.populate('reviewee', 'firstName lastName profilePicture');
    await review.populate('skill', 'title category');

    res.status(201).json({
      message: 'Review created successfully',
      review
    });

  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      message: 'Failed to create review'
    });
  }
});

// @route   PUT /api/reviews/:id
// @desc    Update review (reviewer only)
// @access  Private
router.put('/:id', authenticateToken, [
  body('rating').optional().isInt({ min: 1, max: 5 }),
  body('title').optional().trim().isLength({ min: 3, max: 100 }),
  body('content').optional().trim().isLength({ min: 10, max: 1000 }),
  body('isRecommended').optional().isBoolean()
], handleValidationErrors, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: 'Review not found'
      });
    }

    // Check if user is the reviewer
    if (review.reviewer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Only allow updates within 24 hours of creation
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    if (review.createdAt < oneDayAgo) {
      return res.status(400).json({
        message: 'Reviews can only be edited within 24 hours of creation'
      });
    }

    const allowedUpdates = ['rating', 'title', 'content', 'detailedRatings', 'isRecommended'];
    const updates = {};

    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const oldRating = review.rating;
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    )
    .populate('reviewer', 'firstName lastName profilePicture')
    .populate('reviewee', 'firstName lastName profilePicture')
    .populate('skill', 'title category');

    // If rating changed, update skill and user ratings
    if (updates.rating && updates.rating !== oldRating) {
      const skill = await Skill.findById(review.skill);
      const user = await User.findById(review.reviewee);

      if (skill) {
        // Recalculate skill rating
        const skillRatingData = await Review.getSkillAverageRating(skill._id);
        skill.rating.average = skillRatingData.averageRating;
        skill.rating.count = skillRatingData.totalReviews;
        await skill.save();
      }

      if (user) {
        // Recalculate user rating
        const userRatingData = await Review.getUserAverageRating(user._id);
        user.rating.average = userRatingData.averageRating;
        user.rating.count = userRatingData.totalReviews;
        await user.save();
      }
    }

    res.json({
      message: 'Review updated successfully',
      review: updatedReview
    });

  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({
      message: 'Failed to update review'
    });
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete review (reviewer only)
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: 'Review not found'
      });
    }

    // Check if user is the reviewer
    if (review.reviewer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Only allow deletion within 24 hours of creation
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    if (review.createdAt < oneDayAgo) {
      return res.status(400).json({
        message: 'Reviews can only be deleted within 24 hours of creation'
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    // Update skill and user ratings after deletion
    const skill = await Skill.findById(review.skill);
    const user = await User.findById(review.reviewee);

    if (skill) {
      const skillRatingData = await Review.getSkillAverageRating(skill._id);
      skill.rating.average = skillRatingData.averageRating;
      skill.rating.count = skillRatingData.totalReviews;
      await skill.save();
    }

    if (user) {
      const userRatingData = await Review.getUserAverageRating(user._id);
      user.rating.average = userRatingData.averageRating;
      user.rating.count = userRatingData.totalReviews;
      await user.save();
    }

    res.json({
      message: 'Review deleted successfully'
    });

  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({
      message: 'Failed to delete review'
    });
  }
});

// @route   POST /api/reviews/:id/helpful
// @desc    Vote review as helpful/unhelpful
// @access  Private
router.post('/:id/helpful', authenticateToken, [
  body('isHelpful').isBoolean().withMessage('isHelpful must be a boolean')
], handleValidationErrors, async (req, res) => {
  try {
    const { isHelpful } = req.body;
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: 'Review not found'
      });
    }

    // Users cannot vote on their own reviews
    if (review.reviewer.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: 'Cannot vote on your own review'
      });
    }

    await review.addHelpfulVote(req.user._id, isHelpful);

    res.json({
      message: 'Vote recorded successfully',
      helpfulCount: review.helpfulCount,
      unhelpfulCount: review.unhelpfulCount
    });

  } catch (error) {
    console.error('Vote helpful error:', error);
    res.status(500).json({
      message: 'Failed to record vote'
    });
  }
});

// @route   POST /api/reviews/:id/response
// @desc    Add provider response to review
// @access  Private (reviewee only)
router.post('/:id/response', authenticateToken, [
  body('content').notEmpty().trim().isLength({ min: 10, max: 500 })
    .withMessage('Response must be between 10 and 500 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { content } = req.body;
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: 'Review not found'
      });
    }

    // Check if user is the reviewee (service provider)
    if (review.reviewee.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the service provider can respond to this review'
      });
    }

    // Check if response already exists
    if (review.response && review.response.content) {
      return res.status(400).json({
        message: 'Response already exists for this review'
      });
    }

    await review.addResponse(content);

    res.json({
      message: 'Response added successfully',
      response: review.response
    });

  } catch (error) {
    console.error('Add response error:', error);
    res.status(500).json({
      message: 'Failed to add response'
    });
  }
});

// @route   GET /api/reviews/skill/:skillId/stats
// @desc    Get review statistics for a skill
// @access  Public
router.get('/skill/:skillId/stats', async (req, res) => {
  try {
    const stats = await Review.getSkillAverageRating(req.params.skillId);

    res.json({
      stats
    });

  } catch (error) {
    console.error('Get skill review stats error:', error);
    res.status(500).json({
      message: 'Failed to get review statistics'
    });
  }
});

// @route   GET /api/reviews/user/:userId/stats
// @desc    Get review statistics for a user
// @access  Public
router.get('/user/:userId/stats', async (req, res) => {
  try {
    const stats = await Review.getUserAverageRating(req.params.userId);

    res.json({
      stats
    });

  } catch (error) {
    console.error('Get user review stats error:', error);
    res.status(500).json({
      message: 'Failed to get review statistics'
    });
  }
});

module.exports = router;

