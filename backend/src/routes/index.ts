import { Router } from 'express';
import authRoutes from './authRoutes';
import productRoutes from './productRoutes';
import cartRoutes from './cartRoutes';
import userRoutes from './userRoutes';
import orderRoutes from './orderRoutes';
import { apiLimiter } from '@/middlewares/rateLimiter';

const router = Router();

// Apply rate limiting to all API routes
router.use(apiLimiter);

// Health check endpoint
router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/cart', cartRoutes);
router.use('/users', userRoutes);
router.use('/orders', orderRoutes);

export default router;
