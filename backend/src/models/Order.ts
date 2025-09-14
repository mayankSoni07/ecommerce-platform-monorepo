import mongoose, { Schema } from 'mongoose';
import { IOrder, ICartItem } from '@/types';

const orderItemSchema = new Schema<ICartItem>({
  productId: {
    type: String,
    required: true,
    ref: 'Product',
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
}, { _id: false });

const orderSchema = new Schema<IOrder>({
  userId: {
    type: String,
    required: true,
    ref: 'User',
    index: true,
  },
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending',
  },
  items: [orderItemSchema],
  shippingAddress: {
    type: Schema.Types.Mixed,
    required: true,
  },
  billingAddress: {
    type: Schema.Types.Mixed,
    required: true,
  },
  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
  shipping: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  tax: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  total: {
    type: Number,
    required: true,
    min: 0,
  },
}, {
  timestamps: true,
});

// Transform output to exclude sensitive fields
orderSchema.set('toJSON', {
  transform: function(_doc, ret) {
    delete (ret as any).__v;
    return ret;
  }
});

// Indexes
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentStatus: 1 });

// Generate order number before saving
orderSchema.pre('save', function(next) {
  if (this.isNew) {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }
  next();
});

// Static method to find by user
orderSchema.statics.findByUserId = function(userId: string) {
  return this.find({ userId }).sort({ createdAt: -1 }).populate('items.productId');
};

// Static method to find by order number
orderSchema.statics.findByOrderNumber = function(orderNumber: string) {
  return this.findOne({ orderNumber }).populate('items.productId');
};

export const Order = mongoose.model<IOrder>('Order', orderSchema);
