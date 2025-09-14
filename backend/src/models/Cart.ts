import mongoose, { Schema } from 'mongoose';
import { ICart, ICartItem } from '@/types';

const cartItemSchema = new Schema<ICartItem>({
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

const cartSchema = new Schema<ICart>({
  userId: {
    type: String,
    required: true,
    ref: 'User',
    unique: true,
    index: true,
  },
  items: [cartItemSchema],
  totalItems: {
    type: Number,
    default: 0,
  },
  totalPrice: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: { createdAt: false, updatedAt: true },
});

// Transform output to exclude sensitive fields
cartSchema.set('toJSON', {
  transform: function(_doc, ret) {
    delete (ret as any).__v;
    return ret;
  }
});

// Calculate totals before saving
cartSchema.pre('save', function(next) {
  this.totalItems = this.items.reduce((total: number, item: any) => total + item.quantity, 0);
  this.totalPrice = this.items.reduce((total: number, item: any) => total + (item.price * item.quantity), 0);
  next();
});

// Instance method to add item
cartSchema.methods.addItem = function(productId: string, quantity: number, price: number) {
  const existingItem = this.items.find((item: any) => item.productId.toString() === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    this.items.push({ productId, quantity, price });
  }
};

// Instance method to update item quantity
cartSchema.methods.updateItem = function(productId: string, quantity: number) {
  const item = this.items.find((item: any) => item.productId.toString() === productId);
  
  if (item) {
    this.items = this.items.filter((item: any) => item.productId.toString() !== productId);
    if (quantity > 0) {
      this.items.push({ productId, quantity, price: item.price });
    }
  }
};

// Instance method to remove item
cartSchema.methods.removeItem = function(productId: string) {
  this.items = this.items.filter((item: any) => item.productId !== productId);
};

// Instance method to clear cart
cartSchema.methods.clearCart = function() {
  this.items = [];
};

// Static method to find by user ID
cartSchema.statics.findByUserId = function(userId: string) {
  return this.findOne({ userId }).populate('items.productId');
};

export const Cart = mongoose.model<ICart>('Cart', cartSchema);
