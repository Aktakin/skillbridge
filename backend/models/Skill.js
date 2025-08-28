const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  // Basic Information
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Technology', 'Design', 'Writing', 'Marketing', 'Music', 'Photography',
      'Video', 'Business', 'Education', 'Health', 'Home Services', 'Events',
      'Legal', 'Consulting', 'Crafts', 'Other'
    ]
  },
  tags: [{
    type: String,
    trim: true
  }],
  
  // Provider Information
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Pricing
  pricing: {
    type: {
      type: String,
      enum: ['hourly', 'fixed', 'negotiable'],
      default: 'hourly'
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  
  // Media
  images: [{
    url: String,
    caption: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  videos: [{
    url: String,
    caption: String,
    thumbnail: String
  }],
  
  // Service Details
  deliveryTime: {
    value: Number,
    unit: {
      type: String,
      enum: ['hours', 'days', 'weeks'],
      default: 'days'
    }
  },
  serviceType: {
    type: String,
    enum: ['remote', 'in-person', 'both'],
    default: 'both'
  },
  
  // Location (for in-person services)
  serviceArea: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      index: '2dsphere'
    },
    radius: {
      type: Number, // in kilometers
      default: 50
    },
    address: String,
    city: String,
    state: String,
    country: String
  },
  
  // Requirements and Details
  requirements: [String],
  whatYouGet: [String],
  faq: [{
    question: String,
    answer: String
  }],
  
  // Packages/Tiers (optional)
  packages: [{
    name: String,
    description: String,
    price: Number,
    deliveryTime: {
      value: Number,
      unit: String
    },
    features: [String],
    revisions: Number
  }],
  
  // Status and Metrics
  isActive: {
    type: Boolean,
    default: true
  },
  isPromoted: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  orders: {
    type: Number,
    default: 0
  },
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
  
  // SEO and Search
  slug: {
    type: String,
    unique: true
  },
  metaDescription: String,
  
  // Analytics
  analytics: {
    impressions: {
      type: Number,
      default: 0
    },
    clicks: {
      type: Number,
      default: 0
    },
    conversions: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Indexes for better search performance
skillSchema.index({ title: 'text', description: 'text', tags: 'text' });
skillSchema.index({ category: 1 });
skillSchema.index({ 'pricing.amount': 1 });
skillSchema.index({ 'rating.average': -1 });
skillSchema.index({ isActive: 1, isPromoted: -1 });
skillSchema.index({ 'serviceArea.coordinates': '2dsphere' });
skillSchema.index({ provider: 1 });
skillSchema.index({ createdAt: -1 });

// Generate slug before saving
skillSchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') + '-' + this._id.toString().slice(-6);
  }
  next();
});

// Update rating
skillSchema.methods.updateRating = function(newRating) {
  const totalRating = (this.rating.average * this.rating.count) + newRating;
  this.rating.count += 1;
  this.rating.average = totalRating / this.rating.count;
  return this.save();
};

// Increment view count
skillSchema.methods.incrementViews = function() {
  this.views += 1;
  this.analytics.impressions += 1;
  return this.save();
};

// Get primary image
skillSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary ? primary.url : (this.images[0] ? this.images[0].url : null);
});

// Get average delivery time in days
skillSchema.virtual('deliveryTimeInDays').get(function() {
  if (!this.deliveryTime) return null;
  
  const { value, unit } = this.deliveryTime;
  switch (unit) {
    case 'hours':
      return value / 24;
    case 'days':
      return value;
    case 'weeks':
      return value * 7;
    default:
      return value;
  }
});

module.exports = mongoose.model('Skill', skillSchema);

