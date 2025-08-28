const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Skill = require('../models/Skill');
const Request = require('../models/Request');
const Message = require('../models/Message');
const Review = require('../models/Review');
const { requireAdmin, requirePermission, requireSuperAdmin } = require('../middleware/adminAuth');

// Apply admin authentication to all routes
router.use(requireAdmin);

// Dashboard Stats
router.get('/dashboard/stats', requirePermission('view_analytics'), async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      totalSkills,
      activeSkills,
      totalRequests,
      pendingRequests,
      totalMessages,
      totalReviews
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      Skill.countDocuments(),
      Skill.countDocuments({ isActive: true }),
      Request.countDocuments(),
      Request.countDocuments({ status: 'pending' }),
      Message.countDocuments(),
      Review.countDocuments()
    ]);

    // Calculate revenue (mock calculation)
    const totalRevenue = totalRequests * 50; // Assuming average $50 per request

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          active: activeUsers,
          growth: '+12%' // Mock growth percentage
        },
        skills: {
          total: totalSkills,
          active: activeSkills,
          growth: '+8%'
        },
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          growth: '+15%'
        },
        revenue: {
          total: totalRevenue,
          growth: '+15%'
        },
        engagement: {
          messages: totalMessages,
          reviews: totalReviews
        }
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard stats' });
  }
});

// User Management
router.get('/users', requirePermission('view_users'), async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      search = '', 
      userType = '', 
      adminLevel = '',
      isActive 
    } = req.query;

    const query = {};
    
    // Search by name or email
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by user type
    if (userType) {
      query.userType = userType;
    }
    
    // Filter by admin level
    if (adminLevel) {
      query.adminLevel = adminLevel;
    }
    
    // Filter by active status
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const users = await User.find(query)
      .select('-password -verificationToken')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Users fetch error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

// Get single user details
router.get('/users/:id', requirePermission('view_users'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -verificationToken')
      .populate('skills');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('User fetch error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch user' });
  }
});

// Update user
router.put('/users/:id', requirePermission('edit_users'), async (req, res) => {
  try {
    const { isActive, userType, bio, adminLevel, adminPermissions } = req.body;
    const updateData = {};

    // Regular user updates
    if (isActive !== undefined) updateData.isActive = isActive;
    if (userType) updateData.userType = userType;
    if (bio !== undefined) updateData.bio = bio;

    // Admin-specific updates (only super_admin can modify)
    if (req.user.adminLevel === 'super_admin') {
      if (adminLevel !== undefined) {
        updateData.adminLevel = adminLevel;
        updateData.isAdmin = adminLevel !== 'none';
      }
      if (adminPermissions) updateData.adminPermissions = adminPermissions;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password -verificationToken');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('User update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update user' });
  }
});

// Suspend/Unsuspend user
router.post('/users/:id/toggle-suspension', requirePermission('suspend_users'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent suspending super admins
    if (user.adminLevel === 'super_admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Cannot suspend super admin users' 
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({ 
      success: true, 
      message: `User ${user.isActive ? 'activated' : 'suspended'} successfully`,
      data: { isActive: user.isActive }
    });
  } catch (error) {
    console.error('User suspension error:', error);
    res.status(500).json({ success: false, message: 'Failed to toggle user suspension' });
  }
});

// Delete user (super admin only)
router.delete('/users/:id', requireSuperAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent deleting super admins
    if (user.adminLevel === 'super_admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Cannot delete super admin users' 
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('User deletion error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete user' });
  }
});

// Promote user to admin
router.post('/users/:id/promote', requireSuperAdmin, async (req, res) => {
  try {
    const { adminLevel = 'admin', permissions = [] } = req.body;
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await user.makeAdmin(adminLevel, permissions);

    res.json({ 
      success: true, 
      message: `User promoted to ${adminLevel} successfully`,
      data: {
        isAdmin: user.isAdmin,
        adminLevel: user.adminLevel,
        adminPermissions: user.adminPermissions
      }
    });
  } catch (error) {
    console.error('User promotion error:', error);
    res.status(500).json({ success: false, message: 'Failed to promote user' });
  }
});

// Remove admin privileges
router.post('/users/:id/demote', requireSuperAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent demoting super admins
    if (user.adminLevel === 'super_admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Cannot demote super admin users' 
      });
    }

    await user.removeAdmin();

    res.json({ 
      success: true, 
      message: 'Admin privileges removed successfully',
      data: {
        isAdmin: user.isAdmin,
        adminLevel: user.adminLevel,
        adminPermissions: user.adminPermissions
      }
    });
  } catch (error) {
    console.error('User demotion error:', error);
    res.status(500).json({ success: false, message: 'Failed to remove admin privileges' });
  }
});

// Content Management
router.get('/content/flagged', requirePermission('view_reports'), async (req, res) => {
  try {
    // This would integrate with a reporting system
    // For now, return mock data
    const flaggedContent = [
      {
        id: 1,
        type: 'skill',
        title: 'Suspicious Web Development Service',
        reporter: 'user123',
        reason: 'spam',
        status: 'pending',
        createdAt: new Date(),
        contentId: 'skill_id_123'
      },
      {
        id: 2,
        type: 'review',
        title: 'Inappropriate language in review',
        reporter: 'user456',
        reason: 'inappropriate',
        status: 'under_review',
        createdAt: new Date(),
        contentId: 'review_id_456'
      }
    ];

    res.json({ success: true, data: flaggedContent });
  } catch (error) {
    console.error('Flagged content error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch flagged content' });
  }
});

// Analytics
router.get('/analytics/overview', requirePermission('view_analytics'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // This would contain actual analytics logic
    // For now, return mock data
    const analytics = {
      userGrowth: [
        { date: '2024-01-01', count: 100 },
        { date: '2024-01-02', count: 120 },
        { date: '2024-01-03', count: 150 }
      ],
      revenueGrowth: [
        { date: '2024-01-01', amount: 1000 },
        { date: '2024-01-02', amount: 1200 },
        { date: '2024-01-03', amount: 1500 }
      ],
      topCategories: [
        { category: 'Technology', count: 45, percentage: 35 },
        { category: 'Design', count: 36, percentage: 28 },
        { category: 'Writing', count: 24, percentage: 19 },
        { category: 'Marketing', count: 23, percentage: 18 }
      ],
      keyMetrics: {
        dailyActiveUsers: 2847,
        conversionRate: 12.4,
        averageOrderValue: 156,
        customerSatisfaction: 4.8
      }
    };

    res.json({ success: true, data: analytics });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch analytics' });
  }
});

module.exports = router;

