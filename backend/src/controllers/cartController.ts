import { Response } from 'express';
import { Cart } from '@/models/Cart';
import { Product } from '@/models/Product';
import { asyncHandler } from '@/utils/asyncHandler';
import { ApiResponse, AuthenticatedRequest } from '@/types';
import { AppError } from '@/middlewares/errorHandler';

export const getCart = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();

  let cart = await Cart.findOne({ userId });
  
  if (!cart) {
    // Create empty cart if doesn't exist
    cart = new Cart({ userId, items: [] });
    await cart.save();
  }

  const response: ApiResponse = {
    success: true,
    data: cart,
  };

  res.json(response);
});

export const addToCart = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const { productId, quantity } = req.body;

  // Verify product exists and is in stock
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (!product.inStock || product.stockQuantity < quantity) {
    throw new AppError('Product is out of stock or insufficient quantity', 400);
  }

  // Find or create cart
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  // Add item to cart
  (cart as any).addItem(productId, quantity, product.price);
  await cart.save();

  // Populate cart with product details
  await cart.populate('items.productId');

  const response: ApiResponse = {
    success: true,
    data: cart,
    message: 'Product added to cart',
  };

  res.json(response);
});

export const updateCartItem = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const { productId, quantity } = req.body;

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    throw new AppError('Cart not found', 404);
  }

  if (quantity > 0) {
    // Verify product stock
    const product = await Product.findById(productId);
    if (!product) {
      throw new AppError('Product not found', 404);
    }

    if (!product.inStock || product.stockQuantity < quantity) {
      throw new AppError('Product is out of stock or insufficient quantity', 400);
    }
  }

  // Update item quantity
  (cart as any).updateItem(productId, quantity);
  await cart.save();

  // Populate cart with product details
  await cart.populate('items.productId');

  const response: ApiResponse = {
    success: true,
    data: cart,
    message: 'Cart updated',
  };

  res.json(response);
});

export const removeFromCart = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const { productId } = req.params;

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    throw new AppError('Cart not found', 404);
  }

  // Remove item from cart
  (cart as any).removeItem(productId);
  await cart.save();

  // Populate cart with product details
  await cart.populate('items.productId');

  const response: ApiResponse = {
    success: true,
    data: cart,
    message: 'Product removed from cart',
  };

  res.json(response);
});

export const clearCart = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();

  const cart = await Cart.findOne({ userId });
  if (!cart) {
    throw new AppError('Cart not found', 404);
  }

  // Clear all items
  (cart as any).clearCart();
  await cart.save();

  const response: ApiResponse = {
    success: true,
    data: cart,
    message: 'Cart cleared',
  };

  res.json(response);
});
