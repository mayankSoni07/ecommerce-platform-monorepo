import { Request, Response } from 'express';
import { User } from '@/models/User';
import { generateTokenPair, verifyRefreshToken } from '@/utils/jwt';
import { asyncHandler } from '@/utils/asyncHandler';
import { AppError } from '@/middlewares/errorHandler';
import { ApiResponse, AuthenticatedRequest, JwtPayload } from '@/types';
import { config } from '@/config';

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const { email, password, firstName, lastName } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new AppError('User already exists with this email', 400);
  }

  // Create new user
  const user = new User({
    email,
    password,
    firstName,
    lastName,
  });

  await user.save();

  // Generate tokens
  const payload: JwtPayload = {
    userId: (user._id as any).toString(),
    email: user.email,
    role: user.role,
  };

  const { accessToken, refreshToken } = generateTokenPair(payload);

  // Store refresh token
  user.addRefreshToken(refreshToken);
  await user.save();

  // Set cookies
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  const response: ApiResponse = {
    success: true,
    data: {
      user,
      accessToken,
      refreshToken,
    },
    message: 'User created successfully',
  };

  res.status(201).json(response);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Check if user exists
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  // Generate tokens
  const payload: JwtPayload = {
    userId: (user._id as any).toString(),
    email: user.email,
    role: user.role,
  };

  const { accessToken, refreshToken } = generateTokenPair(payload);

  // Store refresh token
  user.addRefreshToken(refreshToken);
  await user.save();

  // Set cookies
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  // Remove password from response
  user.password = undefined as any;

  const response: ApiResponse = {
    success: true,
    data: {
      user,
      accessToken,
      refreshToken,
    },
    message: 'Login successful',
  };

  res.json(response);
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken: token } = req.body;

  if (!token) {
    throw new AppError('Refresh token is required', 400);
  }

  try {
    // Verify refresh token
    const decoded = verifyRefreshToken(token);
    
    // Find user and check if refresh token exists
    const user = await User.findById(decoded.userId);
    if (!user || !user.refreshTokens.includes(token)) {
      throw new AppError('Invalid refresh token', 401);
    }

    // Generate new tokens
    const payload: JwtPayload = {
      userId: (user._id as any).toString(),
      email: user.email,
      role: user.role,
    };

    const { accessToken, refreshToken: newRefreshToken } = generateTokenPair(payload);

    // Replace old refresh token with new one
    user.removeRefreshToken(token);
    user.addRefreshToken(newRefreshToken);
    await user.save();

    // Set new cookies
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: config.env === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: config.env === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    const response: ApiResponse = {
      success: true,
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
      message: 'Token refreshed successfully',
    };

    res.json(response);
  } catch (error) {
    throw new AppError('Invalid refresh token', 401);
  }
});

export const logout = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { refreshToken: token } = req.body;

  if (req.user && token) {
    // Remove refresh token from user
    req.user.removeRefreshToken(token);
    await req.user.save();
  }

  // Clear cookies
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');

  const response: ApiResponse = {
    success: true,
    message: 'Logout successful',
  };

  res.json(response);
});

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const response: ApiResponse = {
    success: true,
    data: req.user,
  };

  res.json(response);
});
