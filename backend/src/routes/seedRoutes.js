const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');

// Using reliable ethnic wear images from Unsplash with correct subjects
const sampleProducts = [
  {
    name: 'Royal Silk Sherwani',
    description: 'An exquisite wedding sherwani crafted from premium silk with intricate gold zari embroidery. Perfect for the groom who wants to look like royalty.',
    price: 15999, discountPrice: 12999, category: 'Sherwani', fabric: 'Silk', occasion: 'Wedding',
    sizes: [{ size: 'S', stock: 5 }, { size: 'M', stock: 8 }, { size: 'L', stock: 10 }, { size: 'XL', stock: 7 }, { size: 'XXL', stock: 4 }],
    images: [{ url: 'https://images.unsplash.com/photo-1610189020776-80e43c8f8e5e?w=600&q=80', public_id: 'sherwani1' }],
    isFeatured: true, isNewArrival: false, isBestSeller: true,
    tags: ['wedding', 'sherwani', 'silk', 'groom'],
  },
  {
    name: 'Classic Cotton Kurta',
    description: 'A timeless handloom cotton kurta ideal for festivals, casual outings, and everyday wear. Light, breathable, and effortlessly elegant.',
    price: 1299, discountPrice: 999, category: 'Kurta', fabric: 'Cotton', occasion: 'Casual',
    sizes: [{ size: 'S', stock: 15 }, { size: 'M', stock: 20 }, { size: 'L', stock: 18 }, { size: 'XL', stock: 12 }, { size: 'XXL', stock: 8 }],
    images: [{ url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80', public_id: 'kurta1' }],
    isFeatured: true, isNewArrival: true, isBestSeller: true,
    tags: ['kurta', 'cotton', 'casual', 'festival'],
  },
  {
    name: 'Embroidered Nehru Jacket',
    description: 'A sophisticated Nehru jacket with hand-embroidered motifs. Pairs beautifully with kurtas or even western shirts for a fusion look.',
    price: 3499, discountPrice: 2799, category: 'Nehru Jacket', fabric: 'Brocade', occasion: 'Festival',
    sizes: [{ size: 'S', stock: 6 }, { size: 'M', stock: 10 }, { size: 'L', stock: 10 }, { size: 'XL', stock: 8 }, { size: 'XXL', stock: 4 }],
    images: [{ url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80', public_id: 'nehru1' }],
    isFeatured: true, isNewArrival: true, isBestSeller: false,
    tags: ['nehru jacket', 'brocade', 'fusion', 'festival'],
  },
  {
    name: 'Indo-Western Dhoti Set',
    description: 'A modern Indo-Western ensemble combining a structured kurta with a stylish dhoti pant. Contemporary silhouette meets traditional craft.',
    price: 5999, discountPrice: 4999, category: 'Indo-Western', fabric: 'Blended', occasion: 'Party',
    sizes: [{ size: 'S', stock: 4 }, { size: 'M', stock: 7 }, { size: 'L', stock: 9 }, { size: 'XL', stock: 6 }, { size: 'XXL', stock: 3 }],
    images: [{ url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', public_id: 'indowestern1' }],
    isFeatured: false, isNewArrival: true, isBestSeller: false,
    tags: ['indo-western', 'dhoti', 'party', 'fusion'],
  },
  {
    name: 'Velvet Wedding Sherwani',
    description: 'Luxurious velvet sherwani in deep maroon with gold thread work. The pinnacle of bridal wear for the modern Indian groom.',
    price: 22999, discountPrice: 18999, category: 'Wedding Collection', fabric: 'Velvet', occasion: 'Wedding',
    sizes: [{ size: 'S', stock: 2 }, { size: 'M', stock: 5 }, { size: 'L', stock: 6 }, { size: 'XL', stock: 4 }, { size: 'XXL', stock: 2 }],
    images: [{ url: 'https://images.unsplash.com/photo-1610189020776-80e43c8f8e5e?w=600&q=80', public_id: 'wedding1' }],
    isFeatured: true, isNewArrival: false, isBestSeller: true,
    tags: ['wedding', 'velvet', 'sherwani', 'luxury'],
  },
  {
    name: 'Linen Casual Kurta',
    description: 'Breathable linen kurta for effortless style. Perfect for summer festivities and casual occasions.',
    price: 1799, discountPrice: 0, category: 'Kurta', fabric: 'Linen', occasion: 'Casual',
    sizes: [{ size: 'S', stock: 12 }, { size: 'M', stock: 15 }, { size: 'L', stock: 14 }, { size: 'XL', stock: 10 }, { size: 'XXL', stock: 6 }],
    images: [{ url: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80', public_id: 'kurta2' }],
    isFeatured: false, isNewArrival: true, isBestSeller: false,
    tags: ['kurta', 'linen', 'summer', 'casual'],
  },
  {
    name: 'Silk Kurta Pajama Set',
    description: 'An elegant kurta-pajama set in pure silk. Comfortable yet regal — ideal for religious ceremonies and family gatherings.',
    price: 4499, discountPrice: 3799, category: 'Pajama Set', fabric: 'Silk', occasion: 'Festival',
    sizes: [{ size: 'S', stock: 8 }, { size: 'M', stock: 12 }, { size: 'L', stock: 10 }, { size: 'XL', stock: 7 }, { size: 'XXL', stock: 4 }],
    images: [{ url: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&q=80', public_id: 'pajama1' }],
    isFeatured: false, isNewArrival: false, isBestSeller: true,
    tags: ['pajama set', 'silk', 'ceremony', 'festival'],
  },
  {
    name: 'Festive Bandhgala Suit',
    description: 'A regal bandhgala suit perfect for weddings, receptions and festive occasions. Tailored to perfection with premium fabric.',
    price: 8999, discountPrice: 7499, category: 'Sherwani', fabric: 'Brocade', occasion: 'Wedding',
    sizes: [{ size: 'S', stock: 5 }, { size: 'M', stock: 8 }, { size: 'L', stock: 7 }, { size: 'XL', stock: 5 }, { size: 'XXL', stock: 3 }],
    images: [{ url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', public_id: 'bandhgala1' }],
    isFeatured: true, isNewArrival: true, isBestSeller: false,
    tags: ['bandhgala', 'suit', 'wedding', 'festive'],
  },
];

router.get('/', (req, res) => {
  Product.deleteMany({})
    .then(() => User.deleteMany({ email: 'admin@rajeshahi.com' }))
    .then(() => User.create({
      name: 'Admin',
      email: 'admin@rajeshahi.com',
      phone: '8149610530',
      password: 'admin123',
      role: 'admin',
    }))
    .then(() => Promise.all(sampleProducts.map(p => Product.create(p))))
    .then(() => {
      res.json({
        success: true,
        message: 'Seeded 8 products and admin user successfully!',
        adminEmail: 'admin@rajeshahi.com',
        adminPassword: 'admin123',
      });
    })
    .catch((err) => {
      res.status(500).json({ success: false, message: err.message });
    });
});

module.exports = router;
