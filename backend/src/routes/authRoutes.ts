import { Router } from 'express';
import { signup, login, refreshToken, logout, getMe } from '@/controllers/authController';
import { authenticate } from '@/middlewares/auth';
import { validateRequest, schemas } from '@/middlewares/validation';
import { authLimiter } from '@/middlewares/rateLimiter';

const router = Router();

// Apply auth rate limiting to all auth routes
router.use(authLimiter);

// Public routes
router.post('/signup', validateRequest({ body: schemas.signup }), signup);
router.post('/login', validateRequest({ body: schemas.login }), login);
router.post('/refresh', validateRequest({ body: schemas.refreshToken }), refreshToken);

// Protected routes
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, getMe);

export default router;
