import { Router } from 'express';
import { getMe, updateProfile } from '@/controllers/userController';
import { authenticate } from '@/middlewares/auth';
import { validateRequest, schemas } from '@/middlewares/validation';

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/me', getMe);
router.put('/me', validateRequest({ body: schemas.updateProfile }), updateProfile);

export default router;
