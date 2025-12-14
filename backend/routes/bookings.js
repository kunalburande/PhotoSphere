const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get user's bookings
router.get('/', auth, async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'photographer') {
      query.photographer = req.user._id;
    } else {
      query.client = req.user._id;
    }

    const bookings = await Booking.find(query)
      .populate('client', 'name email avatar')
      .populate('photographer', 'name email avatar')
      .sort({ date: -1 });

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single booking
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('client', 'name email avatar')
      .populate('photographer', 'name email avatar');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user is client or photographer
    if (booking.client.toString() !== req.user._id.toString() &&
        booking.photographer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create booking
router.post('/', auth, [
  body('photographer').isMongoId().withMessage('Invalid photographer ID'),
  body('service').trim().isLength({ min: 1 }).withMessage('Service is required'),
  body('date').isISO8601().withMessage('Invalid date'),
  body('time').trim().isLength({ min: 1 }).withMessage('Time is required'),
  body('duration').isInt({ min: 1 }).withMessage('Duration must be at least 1 hour'),
  body('location').trim().isLength({ min: 1 }).withMessage('Location is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { photographer, service, date, time, duration, location, notes, price } = req.body;

    // Check if photographer exists and is a photographer
    const photographerUser = await require('../models/User').findById(photographer);
    if (!photographerUser || photographerUser.role !== 'photographer') {
      return res.status(400).json({ message: 'Invalid photographer' });
    }

    const booking = new Booking({
      client: req.user._id,
      photographer,
      service,
      date: new Date(date),
      time,
      duration: parseInt(duration),
      location,
      notes,
      price: parseFloat(price)
    });

    await booking.save();
    await booking.populate('client', 'name email avatar');
    await booking.populate('photographer', 'name email avatar');

    res.status(201).json({ booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status
router.put('/:id/status', auth, [
  body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Only photographer can update status
    if (booking.photographer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = req.body.status;
    await booking.save();

    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Only client or photographer can cancel
    if (booking.client.toString() !== req.user._id.toString() &&
        booking.photographer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Can only cancel pending bookings
    if (booking.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot cancel booking at this stage' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;