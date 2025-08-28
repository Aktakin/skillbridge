const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  // Request creator (customer)
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Request details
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
  
  // Budget and timeline
  budget: {
    min: {
      type: Number,
      required: true,
      min: 0
    },
    max: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    type: {
      type: String,
      enum: ['hourly', 'fixed', 'negotiable'],
      default: 'fixed'
    }
  },
  
  deadline: {
    type: Date,
    required: true
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Location and service type
  serviceType: {
    type: String,
    enum: ['remote', 'in-person', 'both'],
    default: 'both'
  },
  location: {
    address: String,
    city: String,
    state: String,
    country: String,
    coordinates: {
      lat: Number,
      lng: Number
    },
    radius: {
      type: Number, // in kilometers
      default: 50
    }
  },
  
  // Requirements and preferences
  requirements: [String],
  preferredQualifications: [String],
  additionalInfo: String,
  
  // Attachments
  attachments: [{
    type: {
      type: String,
      enum: ['image', 'document', 'video']
    },
    url: String,
    filename: String,
    description: String
  }],
  
  // Applications/Proposals
  proposals: [{
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    proposedPrice: {
      type: Number,
      required: true
    },
    proposedTimeline: {
      value: Number,
      unit: {
        type: String,
        enum: ['hours', 'days', 'weeks'],
        default: 'days'
      }
    },
    coverLetter: {
      type: String,
      required: true,
      maxlength: 1000
    },
    attachments: [{
      url: String,
      filename: String,
      description: String
    }],
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
      default: 'pending'
    },
    submittedAt: {
      type: Date,
      default: Date.now
    },
    respondedAt: Date
  }],
  
  // Request status
  status: {
    type: String,
    enum: ['open', 'in_review', 'assigned', 'in_progress', 'completed', 'cancelled', 'expired'],
    default: 'open'
  },
  
  // Selected provider (when assigned)
  selectedProvider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  selectedProposal: {
    type: mongoose.Schema.Types.ObjectId
  },
  
  // Completion details
  assignedAt: Date,
  completedAt: Date,
  finalPrice: Number,
  
  // Request settings
  isPublic: {
    type: Boolean,
    default: true
  },
  allowMessages: {
    type: Boolean,
    default: true
  },
  maxProposals: {
    type: Number,
    default: 50,
    min: 1,
    max: 100
  },
  
  // Analytics
  views: {
    type: Number,
    default: 0
  },
  analytics: {
    impressions: {
      type: Number,
      default: 0
    },
    clicks: {
      type: Number,
      default: 0
    }
  },
  
  // SEO
  slug: {
    type: String,
    unique: true
  },
  
  // Expiration
  expiresAt: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Indexes for better performance
requestSchema.index({ title: 'text', description: 'text', tags: 'text' });
requestSchema.index({ category: 1 });
requestSchema.index({ status: 1 });
requestSchema.index({ 'budget.min': 1, 'budget.max': 1 });
requestSchema.index({ deadline: 1 });
requestSchema.index({ customer: 1 });
requestSchema.index({ selectedProvider: 1 });
requestSchema.index({ createdAt: -1 });
requestSchema.index({ expiresAt: 1 });
requestSchema.index({ 'location.coordinates': '2dsphere' });

// Generate slug before saving
requestSchema.pre('save', function(next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') + '-' + this._id.toString().slice(-6);
  }
  
  // Set expiration date if not set (default: 30 days from creation)
  if (!this.expiresAt) {
    this.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
  
  next();
});

// Virtual for proposal count
requestSchema.virtual('proposalCount').get(function() {
  return this.proposals.length;
});

// Virtual for pending proposals count
requestSchema.virtual('pendingProposalCount').get(function() {
  return this.proposals.filter(p => p.status === 'pending').length;
});

// Virtual for time remaining
requestSchema.virtual('timeRemaining').get(function() {
  const now = new Date();
  const deadline = new Date(this.deadline);
  const diff = deadline - now;
  
  if (diff <= 0) return 'Expired';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (days > 0) return `${days} days remaining`;
  if (hours > 0) return `${hours} hours remaining`;
  return 'Less than 1 hour remaining';
});

// Add proposal
requestSchema.methods.addProposal = function(proposalData) {
  // Check if provider already submitted a proposal
  const existingProposal = this.proposals.find(
    p => p.provider.toString() === proposalData.provider.toString()
  );
  
  if (existingProposal) {
    throw new Error('Provider has already submitted a proposal for this request');
  }
  
  // Check if maximum proposals reached
  if (this.proposals.length >= this.maxProposals) {
    throw new Error('Maximum number of proposals reached');
  }
  
  this.proposals.push(proposalData);
  return this.save();
};

// Accept proposal
requestSchema.methods.acceptProposal = function(proposalId, providerId) {
  const proposal = this.proposals.id(proposalId);
  
  if (!proposal) {
    throw new Error('Proposal not found');
  }
  
  if (proposal.provider.toString() !== providerId.toString()) {
    throw new Error('Provider mismatch');
  }
  
  // Update proposal status
  proposal.status = 'accepted';
  proposal.respondedAt = new Date();
  
  // Reject all other proposals
  this.proposals.forEach(p => {
    if (p._id.toString() !== proposalId.toString() && p.status === 'pending') {
      p.status = 'rejected';
      p.respondedAt = new Date();
    }
  });
  
  // Update request
  this.status = 'assigned';
  this.selectedProvider = providerId;
  this.selectedProposal = proposalId;
  this.assignedAt = new Date();
  this.finalPrice = proposal.proposedPrice;
  
  return this.save();
};

// Reject proposal
requestSchema.methods.rejectProposal = function(proposalId) {
  const proposal = this.proposals.id(proposalId);
  
  if (!proposal) {
    throw new Error('Proposal not found');
  }
  
  proposal.status = 'rejected';
  proposal.respondedAt = new Date();
  
  return this.save();
};

// Mark as completed
requestSchema.methods.markCompleted = function() {
  this.status = 'completed';
  this.completedAt = new Date();
  return this.save();
};

// Increment view count
requestSchema.methods.incrementViews = function() {
  this.views += 1;
  this.analytics.impressions += 1;
  return this.save();
};

// Static method to find expired requests
requestSchema.statics.findExpired = function() {
  return this.find({
    expiresAt: { $lt: new Date() },
    status: { $in: ['open', 'in_review'] }
  });
};

// Static method to auto-expire requests
requestSchema.statics.expireOldRequests = function() {
  return this.updateMany(
    {
      expiresAt: { $lt: new Date() },
      status: { $in: ['open', 'in_review'] }
    },
    {
      status: 'expired'
    }
  );
};

module.exports = mongoose.model('Request', requestSchema);

