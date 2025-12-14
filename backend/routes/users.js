const express = require('express');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all photographers
router.get('/photographers', async (req, res) => {
  try {
    const photographers = await User.find({ role: 'photographer' })
      .select('name email avatar bio location website socialLinks createdAt')
      .sort({ createdAt: -1 });

    res.json({ photographers });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -resetPasswordToken -resetPasswordExpires -verificationToken');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile (own profile)
router.put('/profile', auth, async (req, res) => {
  try {
    const updates = {};
    const allowedFields = ['name', 'bio', 'location', 'website', 'socialLinks', 'avatar'];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true })
      .select('-password -resetPasswordToken -resetPasswordExpires -verificationToken');

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;