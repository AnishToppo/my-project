const mongoose = require('mongoose');

const websiteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  images: [{
    url: String,
    alt: String,
    caption: String
  }],
  category: {
    type: String,
    required: true,
    enum: ['portfolio', 'business', 'blog', 'ecommerce', 'tool', 'entertainment', 'education', 'other']
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: 20
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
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
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  }
}, {
  timestamps: true
});

// Index for search optimization
websiteSchema.index({ title: 'text', description: 'text', tags: 'text' });
websiteSchema.index({ category: 1, isActive: 1 });
websiteSchema.index({ author: 1, createdAt: -1 });

module.exports = mongoose.model('Website', websiteSchema);
