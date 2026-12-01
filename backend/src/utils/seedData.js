/**
 * Seed script — run once to populate initial products and admin user
 * Usage: node src/utils/seedData.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Royal Silk Sherwani',
    description: 'An exquisite wedding sherwani crafted from premium silk with intricate gold zari embroidery. Perfect for the groom who wants to look like royalty.',
    price: 15999,
    discountPrice: 12999,
    category: 'Sherwani',
    fabric: 'Silk',
    occasion: 'Wedding',
    sizes: [
      { size: 'S', stock: 5 }, { size: 'M', stock: 8 }, { size: 'L', stock: 10 },
      { size: 'XL', stock: 7 }, { size: 'XXL', stock: 4 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b8057?w=600', public_id: 'sample1' }],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    tags: ['wedding', 'sherwani', 'silk', 'groom'],
  },
  {
    name: 'Classic Cotton Kurta',
    description: 'A timeless handloom cotton kurta ideal for festivals, casual outings, and everyday wear. Light, breathable, and effortlessly elegant.',
    price: 1299,
    discountPrice: 999,
    category: 'Kurta',
    fabric: 'Cotton',
    occasion: 'Casual',
    sizes: [
      { size: 'S', stock: 15 }, { size: 'M', stock: 20 }, { size: 'L', stock: 18 },
      { size: 'XL', stock: 12 }, { size: 'XXL', stock: 8 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1612901128792-c8dc2cc41f71?w=600', public_id: 'sample2' }],
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: true,
    tags: ['kurta', 'cotton', 'casual', 'festival'],
  },
  {
    name: 'Embroidered Nehru Jacket',
    description: 'A sophisticated Nehru jacket with hand-embroidered motifs. Pairs beautifully with kurtas or even western shirts for a fusion look.',
    price: 3499,
    discountPrice: 2799,
    category: 'Nehru Jacket',
    fabric: 'Brocade',
    occasion: 'Festival',
    sizes: [
      { size: 'S', stock: 6 }, { size: 'M', stock: 10 }, { size: 'L', stock: 10 },
      { size: 'XL', stock: 8 }, { size: 'XXL', stock: 4 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', public_id: 'sample3' }],
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    tags: ['nehru jacket', 'brocade', 'fusion', 'festival'],
  },
  {
    name: 'Indo-Western Dhoti Set',
    description: 'A modern Indo-Western ensemble combining a structured kurta with a stylish dhoti pant. Contemporary silhouette meets traditional craft.',
    price: 5999,
    discountPrice: 4999,
    category: 'Indo-Western',
    fabric: 'Blended',
    occasion: 'Party',
    sizes: [
      { size: 'S', stock: 4 }, { size: 'M', stock: 7 }, { size: 'L', stock: 9 },
      { size: 'XL', stock: 6 }, { size: 'XXL', stock: 3 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600', public_id: 'sample4' }],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    tags: ['indo-western', 'dhoti', 'party', 'fusion'],
  },
  {
    name: 'Velvet Wedding Sherwani',
    description: 'Luxurious velvet sherwani in deep maroon with gold thread work. The pinnacle of bridal wear for the modern Indian groom.',
    price: 22999,
    discountPrice: 18999,
    category: 'Wedding Collection',
    fabric: 'Velvet',
    occasion: 'Wedding',
    sizes: [
      { size: 'S', stock: 2 }, { size: 'M', stock: 5 }, { size: 'L', stock: 6 },
      { size: 'XL', stock: 4 }, { size: 'XXL', stock: 2 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1622495966027-e0173192c728?w=600', public_id: 'sample5' }],
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    tags: ['wedding', 'velvet', 'sherwani', 'luxury'],
  },
  {
    name: 'Linen Casual Kurta',
    description: 'Breathable linen kurta for effortless style. Perfect for summer festivities and casual occasions.',
    price: 1799,
    discountPrice: 0,
    category: 'Kurta',
    fabric: 'Linen',
    occasion: 'Casual',
    sizes: [
      { size: 'S', stock: 12 }, { size: 'M', stock: 15 }, { size: 'L', stock: 14 },
      { size: 'XL', stock: 10 }, { size: 'XXL', stock: 6 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600', public_id: 'sample6' }],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    tags: ['kurta', 'linen', 'summer', 'casual'],
  },
  {
    name: 'Silk Pajama Set',
    description: 'An elegant kurta-pajama set in pure silk. Comfortable yet regal — ideal for religious ceremonies and family gatherings.',
    price: 4499,
    discountPrice: 3799,
    category: 'Pajama Set',
    fabric: 'Silk',
    occasion: 'Festival',
    sizes: [
      { size: 'S', stock: 8 }, { size: 'M', stock: 12 }, { size: 'L', stock: 10 },
      { size: 'XL', stock: 7 }, { size: 'XXL', stock: 4 },
    ],
    images: [{ url: 'https://images.unsplash.com/photo-1619610219879-7a9a6abe7e25?w=600', public_id: 'sample7' }],
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    tags: ['pajama set', 'silk', 'ceremony', 'festival'],
  },
  {
    name: 'Pocket Square & Brooch Set',
    description: 'Complete your look with our handcrafted pocket square and gold brooch set. The perfect accessory for sherwanis and Nehru jackets.',
    price: 799,
    discountPrice: 0,
    category: 'Accessories',
    fabric: 'Silk',
    occasion: 'Wedding',
    sizes: [{ size: 'M', stock: 25 }],
    images: [{ url: 'https://images.unsplash.com/photo-1520463321917-5d59d81d8d93?w=600', public_id: 'sample8' }],
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    tags: ['accessories', 'pocket square', 'brooch', 'wedding'],
  },
];

const seedDatabase = async () => {
  await connectDB();
  
  try {
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({ email: 'admin@rajeshahi.com' });

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@rajeshahi.com',
      phone: '8149610530',
      password: 'admin123',
      role: 'admin',
    });
    console.log('✅ Admin created:', admin.email);

    // Create products
    await Product.insertMany(sampleProducts);
    console.log(`✅ ${sampleProducts.length} products seeded`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('Admin login: admin@rajeshahi.com / admin123');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();
