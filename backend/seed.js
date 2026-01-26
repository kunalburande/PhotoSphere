const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/photoportfolio', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create photographers
    const photographers = await User.insertMany([
      {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'photographer',
        avatar: 'https://via.placeholder.com/150',
        bio: 'Professional photographer specializing in portraits and landscapes.',
        location: 'New York, NY',
        website: 'https://sarahjohnsonphoto.com',
        socialLinks: {
          instagram: '@sarahjohnson',
          facebook: 'sarah.johnson',
          twitter: '@sarahphoto'
        },
        isVerified: true
      },
      {
        name: 'Mike Chen',
        email: 'mike@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'photographer',
        avatar: 'https://via.placeholder.com/150',
        bio: 'Wedding and event photographer with 10 years of experience.',
        location: 'Los Angeles, CA',
        website: 'https://mikechenphoto.com',
        socialLinks: {
          instagram: '@mikechen_photo',
          facebook: 'mike.chen.photo'
        },
        isVerified: true
      }
    ]);

    // Create regular users
    const users = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'client',
        avatar: 'https://via.placeholder.com/150',
        bio: 'Art enthusiast',
        isVerified: true
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: await bcrypt.hash('password123', 10),
        role: 'client',
        avatar: 'https://via.placeholder.com/150',
        bio: 'Photography lover',
        isVerified: true
      }
    ]);

    // Create products
    const products = await Product.insertMany([
      {
        title: 'Golden Hour Portrait Session',
        description: 'Beautiful portrait session during the golden hour with professional editing and 50+ high-resolution images.',
        price: 250,
        category: 'service',
        images: [
          { url: 'https://via.placeholder.com/400x300', alt: 'Portrait Session' }
        ],
        photographer: photographers[0]._id,
        tags: ['portrait', 'session', 'photography'],
        isAvailable: true,
        stock: 5
      },
      {
        title: 'Fine Art Print - Landscape',
        description: 'High-quality fine art print on premium matte paper. Available in multiple sizes.',
        price: 89.99,
        category: 'print',
        images: [
          { url: 'https://via.placeholder.com/400x300', alt: 'Landscape Print' }
        ],
        photographer: photographers[0]._id,
        tags: ['print', 'landscape', 'nature'],
        dimensions: { width: 16, height: 20, unit: 'inch' },
        paperType: 'Premium Matte',
        frameType: 'Frameless',
        isAvailable: true,
        stock: 10
      },
      {
        title: 'Wedding Photography Package',
        description: 'Complete wedding photography service including pre-wedding shoot, ceremony, reception, and 500+ edited images.',
        price: 2500,
        category: 'package',
        images: [
          { url: 'https://via.placeholder.com/400x300', alt: 'Wedding Package' }
        ],
        photographer: photographers[1]._id,
        tags: ['wedding', 'photography', 'package'],
        isAvailable: true,
        stock: 3
      },
      {
        title: 'Digital Download - Abstract Art',
        description: 'High-resolution digital download of abstract photography. Perfect for digital use or printing at home.',
        price: 19.99,
        category: 'digital',
        images: [
          { url: 'https://via.placeholder.com/400x300', alt: 'Abstract Art' }
        ],
        photographer: photographers[1]._id,
        tags: ['digital', 'abstract', 'download'],
        isAvailable: true,
        stock: 999
      },
      {
        title: 'Family Portrait Session',
        description: 'Fun and relaxed family portrait session in your preferred location. Includes 100+ raw images and professional editing.',
        price: 199.99,
        category: 'service',
        images: [
          { url: 'https://via.placeholder.com/400x300', alt: 'Family Portrait' }
        ],
        photographer: photographers[0]._id,
        tags: ['family', 'portrait', 'session'],
        isAvailable: true,
        stock: 10
      }
    ]);

    console.log('Database seeded successfully!');
    console.log(`Created ${photographers.length} photographers`);
    console.log(`Created ${users.length} regular users`);
    console.log(`Created ${products.length} products`);
    
    console.log('\n--- Sample Credentials ---');
    console.log('Photographer:');
    console.log('  Email: sarah@example.com');
    console.log('  Password: password123');
    console.log('\nClient:');
    console.log('  Email: john@example.com');
    console.log('  Password: password123');

    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
