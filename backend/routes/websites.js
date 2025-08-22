const express = require('express');
const Website = require('../models/Website');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all websites with pagination and search
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, category, search, sort = 'newest' } = req.query;
    
    let query = { isActive: true };
    
    // Category filter
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Search filter
    if (search) {
      query.$text = { $search: search };
    }
    
    // Sorting
    let sortOption = {};
    switch (sort) {
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      case 'oldest':
        sortOption = { createdAt: 1 };
        break;
      case 'popular':
        sortOption = { views: -1 };
        break;
      case 'rating':
        sortOption = { 'rating.average': -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }
    
    const websites = await Website.find(query)
      .populate('author', 'username avatar')
      .sort(sortOption)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();
    
    const total = await Website.countDocuments(query);
    
    res.json({
      websites,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get websites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single website
router.get('/:id', async (req, res) => {
  try {
    const website = await Website.findById(req.params.id)
      .populate('author', 'username avatar bio socialLinks')
      .populate('comments.user', 'username avatar');
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    // Increment views
    website.views += 1;
    await website.save();
    
    res.json(website);
  } catch (error) {
    console.error('Get website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create website
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, url, category, tags, images, seo } = req.body;
    
    const website = new Website({
      title,
      description,
      url,
      category,
      tags,
      images,
      seo,
      author: req.user.userId
    });
    
    await website.save();
    
    const populatedWebsite = await Website.findById(website._id)
      .populate('author', 'username avatar');
    
    res.status(201).json(populatedWebsite);
  } catch (error) {
    console.error('Create website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update website
router.put('/:id', auth, async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    // Check if user owns the website
    if (website.author.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const updatedWebsite = await Website.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('author', 'username avatar');
    
    res.json(updatedWebsite);
  } catch (error) {
    console.error('Update website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete website
router.delete('/:id', auth, async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    // Check if user owns the website
    if (website.author.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    await Website.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Website deleted successfully' });
  } catch (error) {
    console.error('Delete website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like/Unlike website
router.post('/:id/like', auth, async (req, res) => {
  try {
    const website = await Website.findById(req.params.id);
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    const likeIndex = website.likes.indexOf(req.user.userId);
    
    if (likeIndex > -1) {
      website.likes.splice(likeIndex, 1);
    } else {
      website.likes.push(req.user.userId);
    }
    
    await website.save();
    
    res.json({ likes: website.likes.length, isLiked: likeIndex === -1 });
  } catch (error) {
    console.error('Like website error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const { text } = req.body;
    
    const website = await Website.findById(req.params.id);
    
    if (!website) {
      return res.status(404).json({ message: 'Website not found' });
    }
    
    website.comments.push({
      user: req.user.userId,
      text
    });
    
    await website.save();
    
    const populatedWebsite = await Website.findById(req.params.id)
      .populate('comments.user', 'username avatar');
    
    res.json(populatedWebsite.comments);
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
