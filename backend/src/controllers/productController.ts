import { Request, Response } from 'express';
import { Product } from '@/models/Product';
import { asyncHandler } from '@/utils/asyncHandler';
import { ApiResponse, AuthenticatedRequest, ProductFilters } from '@/types';
import { AppError } from '@/middlewares/errorHandler';
import { getPaginationOptions, createPaginatedResult } from '@/utils/pagination';

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const paginationOptions = getPaginationOptions(req.query);
  const { page, limit, sortBy, sortOrder } = paginationOptions;

  // Build filter object
  const filters: ProductFilters = {
    category: req.query.category as string,
    minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
    maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
    inStock: req.query.inStock === 'true' ? true : undefined,
    rating: req.query.rating ? Number(req.query.rating) : undefined,
    q: req.query.q as string,
  };

  // Remove undefined values
  Object.keys(filters).forEach(key => {
    if (filters[key as keyof ProductFilters] === undefined) {
      delete filters[key as keyof ProductFilters];
    }
  });

  let query = Product.find();

  // Apply filters
  if (filters.q) {
    query = Product.searchProducts(filters.q, filters);
  } else {
    if (filters.category) {
      query = query.where('category').equals(filters.category);
    }
    
    if (filters.minPrice || filters.maxPrice) {
      const priceFilter: any = {};
      if (filters.minPrice) priceFilter.$gte = filters.minPrice;
      if (filters.maxPrice) priceFilter.$lte = filters.maxPrice;
      query = query.where('price', priceFilter);
    }
    
    if (filters.inStock !== undefined) {
      query = query.where('inStock').equals(filters.inStock);
    }
    
    if (filters.rating) {
      query = query.where('rating').gte(filters.rating);
    }
  }

  // Get total count for pagination
  const total = await Product.countDocuments(query.getFilter());

  // Apply sorting and pagination
  const sortObj: any = {};
  if (sortBy) {
    sortObj[sortBy] = sortOrder === 'asc' ? 1 : -1;
  }
  
  const products = await query
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();

  const result = createPaginatedResult(products, total, paginationOptions);

  const response: ApiResponse = {
    success: true,
    data: result,
  };

  res.json(response);
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    data: product,
  };

  res.json(response);
});

export const getProductBySlug = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;

  const product = await Product.findBySlug(slug);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    data: product,
  };

  res.json(response);
});

export const getRelatedProducts = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const relatedProducts = await Product.getRelatedProducts(id, product.category);

  const response: ApiResponse = {
    success: true,
    data: relatedProducts,
  };

  res.json(response);
});

export const searchProducts = asyncHandler(async (req: Request, res: Response) => {
  const { q } = req.query;
  
  if (!q) {
    throw new AppError('Search query is required', 400);
  }

  const paginationOptions = getPaginationOptions(req.query);
  const { page, limit, sortBy, sortOrder } = paginationOptions;

  const filters: ProductFilters = {
    category: req.query.category as string,
    minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
    maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
    inStock: req.query.inStock === 'true' ? true : undefined,
    rating: req.query.rating ? Number(req.query.rating) : undefined,
  };

  // Remove undefined values
  Object.keys(filters).forEach(key => {
    if (filters[key as keyof ProductFilters] === undefined) {
      delete filters[key as keyof ProductFilters];
    }
  });

  let query = Product.searchProducts(q as string, filters);

  // Get total count
  const total = await Product.countDocuments(query.getFilter());

  // Apply sorting and pagination
  const sortObj: any = {};
  if (sortBy) {
    sortObj[sortBy] = sortOrder === 'asc' ? 1 : -1;
  }
  
  const products = await query
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(limit)
    .exec();

  const result = createPaginatedResult(products, total, paginationOptions);

  const response: ApiResponse = {
    success: true,
    data: result,
  };

  res.json(response);
});

// Admin only endpoints
export const createProduct = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const product = new Product(req.body);
  await product.save();

  const response: ApiResponse = {
    success: true,
    data: product,
    message: 'Product created successfully',
  };

  res.status(201).json(response);
});

export const updateProduct = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  const product = await Product.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    data: product,
    message: 'Product updated successfully',
  };

  res.json(response);
});

export const deleteProduct = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    message: 'Product deleted successfully',
  };

  res.json(response);
});

export const getFeaturedProducts = asyncHandler(async (_req: Request, res: Response) => {
  const products = await Product.find({ inStock: true })
    .sort({ rating: -1, numReviews: -1 })
    .limit(8);

  const response: ApiResponse = {
    success: true,
    data: products,
  };

  res.json(response);
});
