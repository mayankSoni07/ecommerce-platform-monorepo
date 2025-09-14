import { Router } from 'express';
import {
  getOrders,
  getOrder,
  createOrder,
} from '@/controllers/orderController';
import { authenticate } from '@/middlewares/auth';
import { validateRequest, schemas } from '@/middlewares/validation';

const router = Router();

// All order routes require authentication
router.use(authenticate);

router.get('/', getOrders);
router.get('/:id', validateRequest({ params: schemas.mongoId }), getOrder);
router.post('/', validateRequest({ body: schemas.createOrder }), createOrder);

export default router;
