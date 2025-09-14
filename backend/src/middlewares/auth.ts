import { Response, NextFunction } from 'express';
import { AuthenticatedRequest, ApiResponse } from '@/types';
import { verifyAccessToken } from '@/utils/jwt';
import { User } from '@/models/User';
import { asyncHandler } from '@/utils/asyncHandler';
import { AppError } from '@/middlewares/errorHandler';

export const authenticate = asyncHandler(async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  const token = extractTokenFromRequest(req);

  if (!token) {
    throw new AppError('Access token required', 401);
  }

  try {
    const decoded = verifyAccessToken(token);
    const user = await User.findById(decoded.userId);

    if (!user) {
      throw new AppError('User not found', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    throw new AppError('Invalid token', 401);
  }
});

export const authorize = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
      } as ApiResponse);
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: 'Insufficient permissions',
      } as ApiResponse);
      return;
    }

    next();
  };
};

const extractTokenFromRequest = (req: AuthenticatedRequest): string | null => {
  // Check Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Check cookies
  const cookieToken = req.cookies?.accessToken;
  if (cookieToken) {
    return cookieToken;
  }

  return null;
};
