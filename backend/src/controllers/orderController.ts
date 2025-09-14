import { Response } from 'express';
import { Order } from '@/models/Order';
import { Cart } from '@/models/Cart';
import { Address } from '@/models/Address';
import { asyncHandler } from '@/utils/asyncHandler';
import { ApiResponse, AuthenticatedRequest } from '@/types';
import { AppError } from '@/middlewares/errorHandler';
import { getPaginationOptions, createPaginatedResult } from '@/utils/pagination';

export const getOrders = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const paginationOptions = getPaginationOptions(req.query);
  const { page, limit } = paginationOptions;

  const total = await Order.countDocuments({ userId });
  
  const orders = await Order.find({ userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('items.productId');

  const result = createPaginatedResult(orders, total, paginationOptions);

  const response: ApiResponse = {
    success: true,
    data: result,
  };

  res.json(response);
});

export const getOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const { id } = req.params;

  const order = await Order.findOne({ _id: id, userId }).populate('items.productId');
  
  if (!order) {
    throw new AppError('Order not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    data: order,
  };

  res.json(response);
});

export const createOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = (req.user!._id as any).toString();
  const { shippingAddressId, billingAddressId } = req.body;

  // Get user's cart
  const cart = await Cart.findOne({ userId });
  if (!cart || cart.items.length === 0) {
    throw new AppError('Cart is empty', 400);
  }

  // Get addresses
  const shippingAddress = await Address.findOne({ _id: shippingAddressId, userId });
  const billingAddress = await Address.findOne({ _id: billingAddressId, userId });

  if (!shippingAddress) {
    throw new AppError('Shipping address not found', 404);
  }

  if (!billingAddress) {
    throw new AppError('Billing address not found', 404);
  }

  // Calculate totals
  const subtotal = cart.totalPrice;
  const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  // Create order
  const order = new Order({
    userId,
    items: cart.items,
    shippingAddress: shippingAddress.toObject(),
    billingAddress: billingAddress.toObject(),
    subtotal,
    shipping,
    tax,
    total,
    status: 'pending',
    paymentStatus: 'pending',
  });

  await order.save();

  // Clear cart after successful order
  (cart as any).clearCart();
  await cart.save();

  // Populate order items
  await order.populate('items.productId');

  const response: ApiResponse = {
    success: true,
    data: order,
    message: 'Order created successfully',
  };

  res.status(201).json(response);
});
