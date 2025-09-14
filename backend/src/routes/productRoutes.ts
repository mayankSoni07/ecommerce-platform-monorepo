import { Router } from 'express';
import {
  getProducts,
  getProduct,
  getProductBySlug,
  getRelatedProducts,
  searchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
} from '@/controllers/productController';
import { authenticate, authorize } from '@/middlewares/auth';
import { validateRequest, schemas } from '@/middlewares/validation';

const router = Router();

// Public routes
router.get('/', validateRequest({ query: schemas.productQuery }), getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/search', validateRequest({ query: schemas.productQuery }), searchProducts);
router.get('/slug/:slug', validateRequest({ params: schemas.slug }), getProductBySlug);
router.get('/:id', validateRequest({ params: schemas.mongoId }), getProduct);
router.get('/:id/related', validateRequest({ params: schemas.mongoId }), getRelatedProducts);

// Admin only routes
router.post('/', authenticate, authorize('admin'), validateRequest({ body: schemas.createProduct }), createProduct);
router.put('/:id', authenticate, authorize('admin'), validateRequest({ params: schemas.mongoId, body: schemas.updateProduct }), updateProduct);
router.delete('/:id', authenticate, authorize('admin'), validateRequest({ params: schemas.mongoId }), deleteProduct);

export default router;
