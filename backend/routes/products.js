const express = require('express');
const multer = require('multer');
const path = require('path');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Images only!'));
    }
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 12, category, search, photographer } = req.query;

    let query = { isAvailable: true };

    if (category) query.category = category;
    if (photographer) query.photographer = photographer;
    if (search) {
      query.$text = { $search: search };
    }

    const products = await Product.find(query)
      .populate('photographer', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('photographer', 'name avatar bio socialLinks');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create product (photographers only)
router.post('/', auth, requireRole(['photographer']), [
  body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isIn(['print', 'digital', 'service', 'package']).withMessage('Invalid category')
], upload.array('images', 10), async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, price, category, tags, dimensions, paperType, frameType, stock } = req.body;

    const images = req.files.map(file => ({
      url: `/uploads/${file.filename}`,
      alt: file.originalname
    }));

    const product = new Product({
      title,
      description,
      price: parseFloat(price),
      category,
      images,
      photographer: req.user._id,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      dimensions: dimensions ? JSON.parse(dimensions) : undefined,
      paperType,
      frameType,
      stock: stock ? parseInt(stock) : 1
    });

    await product.save();
    await product.populate('photographer', 'name avatar');

    res.status(201).json({ product });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update product
router.put('/:id', auth, requireRole(['photographer']), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.photographer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updates = {};
    const allowedFields = ['title', 'description', 'price', 'category', 'tags', 'dimensions', 'paperType', 'frameType', 'isAvailable', 'stock'];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, updates, { new: true })
      .populate('photographer', 'name avatar');

    res.json({ product: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete product
router.delete('/:id', auth, requireRole(['photographer']), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.photographer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get photographer's products
router.get('/photographer/:photographerId', async (req, res) => {
  try {
    const products = await Product.find({ photographer: req.params.photographerId, isAvailable: true })
      .sort({ createdAt: -1 });

    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;