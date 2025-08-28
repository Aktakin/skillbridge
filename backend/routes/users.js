const express = require('express');
const { body, validationResult, query } = require('express-validator');
const multer = require('multer');
const User = require('../models/User');
const Skill = require('../models/Skill');
const Review = require('../models/Review');
const { authenticateToken, requireOwnership } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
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

// @route   GET /api/users
// @desc    Get all users with filters
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('userType').optional().isIn(['customer', 'provider', 'both']).withMessage('Invalid user type'),
  query('location').optional().isString().withMessage('Location must be a string'),
  query('skills').optional().isString().withMessage('Skills must be a string'),
  query('minRating').optional().isFloat({ min: 0, max: 5 }).withMessage('Rating must be between 0 and 5')
], handleValidationErrors, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Build query
    const query = { isActive: true };
    
    if (req.query.userType) {
      query.userType = { $in: [req.query.userType, 'both'] };
    }
    
    if (req.query.location) {
      query.$or = [
        { 'location.city': new RegExp(req.query.location, 'i') },
        { 'location.state': new RegExp(req.query.location, 'i') },
        { 'location.country': new RegExp(req.query.location, 'i') }
      ];
    }
    
    if (req.query.skills) {
      const skillKeywords = req.query.skills.split(',').map(s => s.trim());
      query.$or = [
        { 'skills.title': { $in: skillKeywords.map(s => new RegExp(s, 'i')) } },
        { 'skills.tags': { $in: skillKeywords.map(s => new RegExp(s, 'i')) } }
      ];
    }
    
    if (req.query.minRating) {
      query['rating.average'] = { $gte: parseFloat(req.query.minRating) };
    }

    // Execute query
    const users = await User.find(query)
      .select('-password -verificationToken -email -phone')
      .sort({ 'rating.average': -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      message: 'Failed to fetch users'
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -verificationToken')
      .lean();

    if (!user || !user.isActive) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    // Get user's skills
    const skills = await Skill.find({ 
      provider: req.params.id, 
      isActive: true 
    }).select('title description category pricing images rating');

    // Get user's reviews
    const reviews = await Review.find({ 
      reviewee: req.params.id,
      status: 'approved',
      isPublic: true
    })
    .populate('reviewer', 'firstName lastName profilePicture')
    .sort({ createdAt: -1 })
    .limit(10);

    // Hide sensitive info based on privacy settings
    const publicProfile = { ...user };
    if (!user.preferences?.privacy?.showEmail) {
      delete publicProfile.email;
    }
    if (!user.preferences?.privacy?.showPhone) {
      delete publicProfile.phone;
    }

    res.json({
      user: publicProfile,
      skills,
      reviews
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      message: 'Failed to fetch user'
    });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user profile
// @access  Private (owner only)
router.put('/:id', authenticateToken, [
  body('firstName').optional().trim().isLength({ min: 2, max: 50 }),
  body('lastName').optional().trim().isLength({ min: 2, max: 50 }),
  body('bio').optional().isLength({ max: 500 }),
  body('phone').optional().isMobilePhone(),
  body('location.city').optional().isString(),
  body('location.state').optional().isString(),
  body('location.country').optional().isString(),
  body('userType').optional().isIn(['customer', 'provider', 'both'])
], handleValidationErrors, async (req, res) => {
  try {
    // Check if user is updating their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const allowedUpdates = [
      'firstName', 'lastName', 'bio', 'phone', 'location', 
      'userType', 'socialLinks', 'preferences', 'availability'
    ];
    
    const updates = {};
    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password -verificationToken');

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.json({
      message: 'Profile updated successfully',
      user: user.getPublicProfile()
    });

  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      message: 'Failed to update profile'
    });
  }
});

// @route   POST /api/users/:id/upload-avatar
// @desc    Upload profile picture
// @access  Private (owner only)
router.post('/:id/upload-avatar', authenticateToken, upload.single('avatar'), async (req, res) => {
  try {
    // Check if user is updating their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: 'No file uploaded'
      });
    }

    // In production, upload to Cloudinary or AWS S3
    // For now, we'll just simulate the URL
    const avatarUrl = `/uploads/avatars/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { profilePicture: avatarUrl },
      { new: true }
    ).select('-password -verificationToken');

    res.json({
      message: 'Profile picture updated successfully',
      profilePicture: avatarUrl
    });

  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({
      message: 'Failed to upload profile picture'
    });
  }
});

// @route   POST /api/users/:id/skills
// @desc    Add skill to user profile
// @access  Private (owner only)
router.post('/:id/skills', authenticateToken, [
  body('title').notEmpty().trim().isLength({ max: 100 }),
  body('category').notEmpty().isString(),
  body('description').notEmpty().isLength({ max: 500 }),
  body('hourlyRate').optional().isFloat({ min: 0 }),
  body('tags').optional().isArray()
], handleValidationErrors, async (req, res) => {
  try {
    // Check if user is updating their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const { title, category, description, hourlyRate, tags } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    user.skills.push({
      title,
      category,
      description,
      hourlyRate,
      tags: tags || []
    });

    await user.save();

    res.json({
      message: 'Skill added successfully',
      skills: user.skills
    });

  } catch (error) {
    console.error('Add skill error:', error);
    res.status(500).json({
      message: 'Failed to add skill'
    });
  }
});

// @route   PUT /api/users/:id/skills/:skillId
// @desc    Update user skill
// @access  Private (owner only)
router.put('/:id/skills/:skillId', authenticateToken, [
  body('title').optional().trim().isLength({ max: 100 }),
  body('category').optional().isString(),
  body('description').optional().isLength({ max: 500 }),
  body('hourlyRate').optional().isFloat({ min: 0 }),
  body('tags').optional().isArray(),
  body('isActive').optional().isBoolean()
], handleValidationErrors, async (req, res) => {
  try {
    // Check if user is updating their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    const skill = user.skills.id(req.params.skillId);
    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found'
      });
    }

    // Update skill fields
    Object.keys(req.body).forEach(key => {
      if (skill[key] !== undefined) {
        skill[key] = req.body[key];
      }
    });

    await user.save();

    res.json({
      message: 'Skill updated successfully',
      skill
    });

  } catch (error) {
    console.error('Update skill error:', error);
    res.status(500).json({
      message: 'Failed to update skill'
    });
  }
});

// @route   DELETE /api/users/:id/skills/:skillId
// @desc    Remove skill from user profile
// @access  Private (owner only)
router.delete('/:id/skills/:skillId', authenticateToken, async (req, res) => {
  try {
    // Check if user is updating their own profile
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    user.skills.pull(req.params.skillId);
    await user.save();

    res.json({
      message: 'Skill removed successfully'
    });

  } catch (error) {
    console.error('Remove skill error:', error);
    res.status(500).json({
      message: 'Failed to remove skill'
    });
  }
});

// @route   GET /api/users/search
// @desc    Search users by various criteria
// @access  Public
router.get('/search', [
  query('q').notEmpty().withMessage('Search query is required'),
  query('type').optional().isIn(['all', 'providers', 'customers']),
  query('location').optional().isString(),
  query('radius').optional().isInt({ min: 1, max: 500 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], handleValidationErrors, async (req, res) => {
  try {
    const { q, type = 'all', location, radius = 50, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    // Build search query
    const searchQuery = {
      isActive: true,
      $text: { $search: q }
    };

    if (type === 'providers') {
      searchQuery.userType = { $in: ['provider', 'both'] };
    } else if (type === 'customers') {
      searchQuery.userType = { $in: ['customer', 'both'] };
    }

    // Location-based search
    if (location) {
      // In production, implement geospatial search
      searchQuery.$or = [
        { 'location.city': new RegExp(location, 'i') },
        { 'location.state': new RegExp(location, 'i') },
        { 'location.country': new RegExp(location, 'i') }
      ];
    }

    const users = await User.find(searchQuery)
      .select('-password -verificationToken -email -phone')
      .sort({ score: { $meta: 'textScore' }, 'rating.average': -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await User.countDocuments(searchQuery);

    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      query: { q, type, location }
    });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({
      message: 'Failed to search users'
    });
  }
});

module.exports = router;

