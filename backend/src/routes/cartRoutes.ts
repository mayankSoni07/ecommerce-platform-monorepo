import { Router } from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '@/controllers/cartController';
import { authenticate } from '@/middlewares/auth';
import { validateRequest, schemas } from '@/middlewares/validation';

const router = Router();

// All cart routes require authentication
router.use(authenticate);

router.get('/', getCart);
router.post('/', validateRequest({ body: schemas.addToCart }), addToCart);
router.put('/', validateRequest({ body: schemas.updateCart }), updateCartItem);
router.delete('/clear', clearCart);
router.delete('/:productId', validateRequest({ params: schemas.mongoId }), removeFromCart);

export default router;
