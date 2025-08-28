const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  
  // Profile Information
  profilePicture: {
    type: String,
    default: ''
  },
  bio: {
    type: String,
    maxlength: 500,
    default: ''
  },
  location: {
    address: String,
    city: String,
    state: String,
    country: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  
  // User Type and Verification
  userType: {
    type: String,
    enum: ['customer', 'provider', 'both'],
    default: 'customer'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  
  // Skills and Services (for providers)
  skills: [{
    title: String,
    category: String,
    description: String,
    hourlyRate: Number,
    tags: [String],
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  
  // Availability
  availability: {
    isAvailable: {
      type: Boolean,
      default: true
    },
    schedule: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      startTime: String,
      endTime: String,
      isAvailable: Boolean
    }]
  },
  
  // Ratings and Reviews
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  
  // Portfolio
  portfolio: [{
    title: String,
    description: String,
    images: [String],
    videos: [String],
    completedDate: Date
  }],
  
  // Social Links
  socialLinks: {
    website: String,
    linkedin: String,
    instagram: String,
    facebook: String
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
  
  // Admin Role System
  isAdmin: {
    type: Boolean,
    default: false
  },
  
  adminLevel: {
    type: String,
    enum: ['none', 'moderator', 'admin', 'super_admin'],
    default: 'none'
  },
  
  adminPermissions: [{
    type: String,
    enum: [
      'view_users', 'edit_users', 'delete_users', 'suspend_users',
      'view_content', 'moderate_content', 'delete_content',
      'view_reports', 'resolve_reports',
      'view_analytics', 'export_data',
      'manage_payments', 'resolve_disputes',
      'manage_admins', 'system_settings'
    ]
  }],
  
  // Preferences
  preferences: {
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      messages: {
        type: Boolean,
        default: true
      }
    },
    privacy: {
      showEmail: {
        type: Boolean,
        default: false
      },
      showPhone: {
        type: Boolean,
        default: false
      }
    }
  }
}, {
  timestamps: true
});

// Indexes for better performance
userSchema.index({ email: 1 });
userSchema.index({ 'location.coordinates': '2dsphere' });
userSchema.index({ 'skills.category': 1 });
userSchema.index({ 'rating.average': -1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Get public profile (remove sensitive data)
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.verificationToken;
  delete userObject.__v;
  
  // Hide email/phone based on privacy settings
  if (!userObject.preferences?.privacy?.showEmail) {
    delete userObject.email;
  }
  if (!userObject.preferences?.privacy?.showPhone) {
    delete userObject.phone;
  }
  
  return userObject;
};

// Update rating
userSchema.methods.updateRating = function(newRating) {
  const totalRating = (this.rating.average * this.rating.count) + newRating;
  this.rating.count += 1;
  this.rating.average = totalRating / this.rating.count;
  return this.save();
};

// Admin helper methods
userSchema.methods.makeAdmin = function(level = 'admin', permissions = []) {
  this.isAdmin = true;
  this.adminLevel = level;
  
  // Set default permissions based on level
  const defaultPermissions = {
    moderator: ['view_users', 'view_content', 'moderate_content', 'view_reports', 'resolve_reports'],
    admin: ['view_users', 'edit_users', 'suspend_users', 'view_content', 'moderate_content', 'delete_content', 'view_reports', 'resolve_reports', 'view_analytics', 'manage_payments', 'resolve_disputes'],
    super_admin: ['view_users', 'edit_users', 'delete_users', 'suspend_users', 'view_content', 'moderate_content', 'delete_content', 'view_reports', 'resolve_reports', 'view_analytics', 'export_data', 'manage_payments', 'resolve_disputes', 'manage_admins', 'system_settings']
  };
  
  this.adminPermissions = permissions.length > 0 ? permissions : defaultPermissions[level] || [];
  return this.save();
};

userSchema.methods.removeAdmin = function() {
  this.isAdmin = false;
  this.adminLevel = 'none';
  this.adminPermissions = [];
  return this.save();
};

userSchema.methods.hasPermission = function(permission) {
  return this.isAdmin && this.adminPermissions.includes(permission);
};

userSchema.methods.canAccessAdmin = function() {
  return this.isAdmin && ['moderator', 'admin', 'super_admin'].includes(this.adminLevel);
};

module.exports = mongoose.model('User', userSchema);
