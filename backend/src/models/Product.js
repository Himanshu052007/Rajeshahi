const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: 0,
    },
    discountPrice: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: [
        'Kurta',
        'Sherwani',
        'Nehru Jacket',
        'Indo-Western',
        'Dhoti',
        'Pajama Set',
        'Accessories',
        'Wedding Collection',
      ],
    },
    fabric: {
      type: String,
      enum: ['Cotton', 'Silk', 'Linen', 'Rayon', 'Velvet', 'Brocade', 'Georgette', 'Blended'],
    },
    occasion: {
      type: String,
      enum: ['Casual', 'Wedding', 'Festival', 'Party', 'Formal'],
    },
    sizes: [
      {
        size: { type: String, enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'] },
        stock: { type: Number, default: 0 },
      },
    ],
    images: [
      {
        url: { type: String, required: true },
        public_id: String,
      },
    ],
    isFeatured: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    reviews: [reviewSchema],
    numReviews: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    tags: [String],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug using async pre-save (Mongoose 7+ style)
productSchema.pre('save', async function () {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
});

module.exports = mongoose.model('Product', productSchema);
