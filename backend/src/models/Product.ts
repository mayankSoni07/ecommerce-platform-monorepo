import mongoose, { Schema } from 'mongoose';
import { IProduct, IProductModel } from '@/types';

const productSchema = new Schema<IProduct>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200,
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  originalPrice: {
    type: Number,
    min: 0,
  },
  category: {
    type: String,
    required: true,
    lowercase: true,
    enum: ['electronics', 'clothing', 'books', 'home', 'sports', 'beauty', 'toys', 'automotive'],
  },
  slug: {
    type: String,
    unique: true,
    index: true,
  },
  images: [{
    type: String,
    required: true,
  }],
  inStock: {
    type: Boolean,
    default: true,
  },
  stockQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  numReviews: {
    type: Number,
    min: 0,
    default: 0,
  },
  tags: [{
    type: String,
    lowercase: true,
  }],
  specifications: {
    type: Map,
    of: String,
  },
}, {
  timestamps: true,
  toJSON: {
    transform: function(_doc, ret) {
      delete (ret as any).__v;
      return ret;
    },
  },
});

// Indexes for performance and search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ inStock: 1 });
productSchema.index({ slug: 1 });

// Generate slug before saving
productSchema.pre('save', function(next) {
  if (this.isModified('name') || this.isNew) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  
  // Update inStock based on stockQuantity
  this.inStock = this.stockQuantity > 0;
  
  next();
});

// Static method to search products
productSchema.statics.searchProducts = function(query: string, filters: any = {}) {
  let searchQuery = this.find();
  
  if (query) {
    searchQuery = searchQuery.where({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } }
      ]
    });
  }
  
  // Apply additional filters
  if (filters.category) {
    searchQuery = searchQuery.where('category').equals(filters.category);
  }
  
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const priceFilter: any = {};
    if (filters.minPrice !== undefined) priceFilter.$gte = filters.minPrice;
    if (filters.maxPrice !== undefined) priceFilter.$lte = filters.maxPrice;
    searchQuery = searchQuery.where('price', priceFilter);
  }
  
  if (filters.inStock !== undefined) {
    searchQuery = searchQuery.where('inStock').equals(filters.inStock);
  }
  
  if (filters.rating !== undefined) {
    searchQuery = searchQuery.where('rating').gte(filters.rating);
  }
  
  return searchQuery;
};

// Static method to find by slug
productSchema.statics.findBySlug = function(slug: string) {
  return this.findOne({ slug });
};

// Static method to get related products
productSchema.statics.getRelatedProducts = function(productId: string, category: string, limit = 4) {
  return this.find({
    _id: { $ne: productId },
    category,
    inStock: true,
  }).limit(limit).sort({ rating: -1 });
};

export const Product = mongoose.model<IProduct, IProductModel>('Product', productSchema);
