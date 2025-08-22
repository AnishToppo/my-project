const express = require('express');
const User = require('../models/User');
const Website = require('../models/Website');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Get user's websites
    const websites = await Website.find({ 
      author: req.params.id, 
      isActive: true 
    }).select('title description images category createdAt views');
    
    res.json({ user, websites });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { username, bio, socialLinks, avatar } = req.body;
    
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Check if username is already taken
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ message: 'Username already taken' });
      }
    }
    
    user.username = username || user.username;
    user.bio = bio || user.bio;
    user.socialLinks = socialLinks || user.socialLinks;
    user.avatar = avatar || user.avatar;
    
    await user.save();
    
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's websites
router.get('/:id/websites', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const websites = await Website.find({ 
      author: req.params.id, 
      isActive: true 
    })
    .populate('author', 'username avatar')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();
    
    const total = await Website.countDocuments({ 
      author: req.params.id, 
      isActive: true 
    });
    
    res.json({
      websites,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get user websites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
