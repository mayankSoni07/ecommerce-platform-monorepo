import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ApiResponse } from '@/types';

export const validateRequest = (schema: {
  body?: Joi.ObjectSchema;
  query?: Joi.ObjectSchema;
  params?: Joi.ObjectSchema;
}) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: string[] = [];

    // Validate body
    if (schema.body) {
      const { error } = schema.body.validate(req.body);
      if (error) {
        errors.push(`Body: ${error.details.map(d => d.message).join(', ')}`);
      }
    }

    // Validate query
    if (schema.query) {
      const { error } = schema.query.validate(req.query);
      if (error) {
        errors.push(`Query: ${error.details.map(d => d.message).join(', ')}`);
      }
    }

    // Validate params
    if (schema.params) {
      const { error } = schema.params.validate(req.params);
      if (error) {
        errors.push(`Params: ${error.details.map(d => d.message).join(', ')}`);
      }
    }

    if (errors.length > 0) {
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: errors.join('; '),
      } as ApiResponse);
      return;
    }

    next();
  };
};

// Common validation schemas
export const schemas = {
  // Auth schemas
  signup: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    firstName: Joi.string().trim().min(1).required(),
    lastName: Joi.string().trim().min(1).required(),
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  refreshToken: Joi.object({
    refreshToken: Joi.string().required(),
  }),

  // Product schemas
  createProduct: Joi.object({
    name: Joi.string().trim().max(200).required(),
    description: Joi.string().trim().max(2000).required(),
    price: Joi.number().min(0).required(),
    originalPrice: Joi.number().min(0).optional(),
    category: Joi.string().valid('electronics', 'clothing', 'books', 'home', 'sports', 'beauty', 'toys', 'automotive').required(),
    images: Joi.array().items(Joi.string().uri()).min(1).required(),
    stockQuantity: Joi.number().min(0).required(),
    tags: Joi.array().items(Joi.string()).optional(),
    specifications: Joi.object().pattern(Joi.string(), Joi.string()).optional(),
  }),

  updateProduct: Joi.object({
    name: Joi.string().trim().max(200).optional(),
    description: Joi.string().trim().max(2000).optional(),
    price: Joi.number().min(0).optional(),
    originalPrice: Joi.number().min(0).optional(),
    category: Joi.string().valid('electronics', 'clothing', 'books', 'home', 'sports', 'beauty', 'toys', 'automotive').optional(),
    images: Joi.array().items(Joi.string().uri()).min(1).optional(),
    stockQuantity: Joi.number().min(0).optional(),
    tags: Joi.array().items(Joi.string()).optional(),
    specifications: Joi.object().pattern(Joi.string(), Joi.string()).optional(),
  }),

  productQuery: Joi.object({
    page: Joi.number().min(1).optional(),
    limit: Joi.number().min(1).max(100).optional(),
    category: Joi.string().optional(),
    minPrice: Joi.number().min(0).optional(),
    maxPrice: Joi.number().min(0).optional(),
    inStock: Joi.boolean().optional(),
    rating: Joi.number().min(0).max(5).optional(),
    q: Joi.string().optional(),
    sortBy: Joi.string().valid('name', 'price', 'rating', 'createdAt').optional(),
    sortOrder: Joi.string().valid('asc', 'desc').optional(),
  }),

  // Cart schemas
  addToCart: Joi.object({
    productId: Joi.string().required(),
    quantity: Joi.number().min(1).required(),
  }),

  updateCart: Joi.object({
    productId: Joi.string().required(),
    quantity: Joi.number().min(0).required(),
  }),

  // Address schemas
  createAddress: Joi.object({
    type: Joi.string().valid('shipping', 'billing').required(),
    firstName: Joi.string().trim().required(),
    lastName: Joi.string().trim().required(),
    company: Joi.string().trim().optional(),
    address1: Joi.string().trim().required(),
    address2: Joi.string().trim().optional(),
    city: Joi.string().trim().required(),
    state: Joi.string().trim().required(),
    zipCode: Joi.string().trim().required(),
    country: Joi.string().trim().default('US'),
    phone: Joi.string().trim().optional(),
    isDefault: Joi.boolean().default(false),
  }),

  // Order schemas
  createOrder: Joi.object({
    shippingAddressId: Joi.string().required(),
    billingAddressId: Joi.string().required(),
    paymentMethod: Joi.string().required(),
  }),

  // User profile schema
  updateProfile: Joi.object({
    firstName: Joi.string().trim().min(1).optional(),
    lastName: Joi.string().trim().min(1).optional(),
    avatar: Joi.string().uri().optional(),
  }),

  // Common schemas
  mongoId: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),

  slug: Joi.object({
    slug: Joi.string().required(),
  }),
};
