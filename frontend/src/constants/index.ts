export const APP_CONFIG = {
  NAME: 'ECommerce Platform',
  DESCRIPTION: 'Modern ecommerce platform with Next.js and Express',
  VERSION: '1.0.0',
  AUTHOR: 'ECommerce Team',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
} as const;

export const CURRENCY = {
  SYMBOL: '$',
  CODE: 'USD',
  LOCALE: 'en-US',
} as const;

export const PRODUCT_CATEGORIES = [
  'electronics',
  'clothing',
  'books',
  'home',
  'sports',
  'beauty',
  'toys',
  'automotive',
] as const;

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const;

export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Successfully logged in!',
    SIGNUP: 'Account created successfully!',
    LOGOUT: 'Successfully logged out!',
    CART_ADD: 'Product added to cart!',
    CART_UPDATE: 'Cart updated!',
    CART_REMOVE: 'Product removed from cart!',
    ORDER_PLACED: 'Order placed successfully!',
    PROFILE_UPDATE: 'Profile updated successfully!',
  },
  ERROR: {
    LOGIN: 'Login failed. Please check your credentials.',
    SIGNUP: 'Signup failed. Please try again.',
    NETWORK: 'Network error. Please try again.',
    GENERIC: 'Something went wrong. Please try again.',
    CART_ADD: 'Failed to add product to cart.',
    CART_UPDATE: 'Failed to update cart.',
    ORDER_PLACE: 'Failed to place order.',
    PROFILE_UPDATE: 'Failed to update profile.',
  },
} as const;

export const SEO_DEFAULTS = {
  TITLE: 'ECommerce Platform - Modern Online Shopping',
  DESCRIPTION: 'Discover amazing products at great prices. Fast shipping, secure checkout, and excellent customer service.',
  KEYWORDS: 'ecommerce, online shopping, products, deals, fast shipping',
  OG_IMAGE: '/images/og-default.jpg',
  TWITTER_HANDLE: '@ecommerce',
} as const;
