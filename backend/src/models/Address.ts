import mongoose, { Schema } from 'mongoose';
import { IAddress } from '@/types';

const addressSchema = new Schema<IAddress>({
  userId: {
    type: String,
    required: true,
    ref: 'User',
    index: true,
  },
  type: {
    type: String,
    enum: ['shipping', 'billing'],
    required: true,
  },
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  address1: {
    type: String,
    required: true,
    trim: true,
  },
  address2: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  state: {
    type: String,
    required: true,
    trim: true,
  },
  zipCode: {
    type: String,
    required: true,
    trim: true,
  },
  country: {
    type: String,
    required: true,
    trim: true,
    default: 'US',
  },
  phone: {
    type: String,
    trim: true,
  },
  isDefault: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Transform output to exclude sensitive fields
addressSchema.set('toJSON', {
  transform: function(_doc, ret) {
    delete (ret as any).__v;
    return ret;
  }
});

// Indexes
addressSchema.index({ userId: 1, type: 1 });
addressSchema.index({ userId: 1, isDefault: 1 });

// Ensure only one default address per type per user
addressSchema.pre('save', async function(next) {
  if (this.isDefault) {
    await mongoose.model('Address').updateMany(
      { 
        userId: this.userId, 
        type: this.type, 
        _id: { $ne: this._id } 
      },
      { isDefault: false }
    );
  }
  next();
});

// Static method to find by user and type
addressSchema.statics.findByUserAndType = function(userId: string, type: 'shipping' | 'billing') {
  return this.find({ userId, type });
};

// Static method to find default address
addressSchema.statics.findDefaultAddress = function(userId: string, type: 'shipping' | 'billing') {
  return this.findOne({ userId, type, isDefault: true });
};

export const Address = mongoose.model<IAddress>('Address', addressSchema);
