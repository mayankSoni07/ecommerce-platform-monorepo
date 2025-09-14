import { Response } from 'express';
import { User } from '@/models/User';
import { asyncHandler } from '@/utils/asyncHandler';
import { ApiResponse, AuthenticatedRequest } from '@/types';
import { AppError } from '@/middlewares/errorHandler';

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const response: ApiResponse = {
    success: true,
    data: req.user,
  };

  res.json(response);
});

export const updateProfile = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user!._id;
  const { firstName, lastName, avatar } = req.body;

  // Don't allow updating sensitive fields
  const allowedUpdates = { firstName, lastName, avatar };
  
  // Remove undefined values
  Object.keys(allowedUpdates).forEach(key => {
    if (allowedUpdates[key as keyof typeof allowedUpdates] === undefined) {
      delete allowedUpdates[key as keyof typeof allowedUpdates];
    }
  });

  const user = await User.findByIdAndUpdate(
    userId,
    allowedUpdates,
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new AppError('User not found', 404);
  }

  const response: ApiResponse = {
    success: true,
    data: user,
    message: 'Profile updated successfully',
  };

  res.json(response);
});
