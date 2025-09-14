export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PROFILE: '/profile',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/[slug]',
  CART: '/cart',
  CHECKOUT_ADDRESS: '/checkout/address',
  CHECKOUT_PAYMENT: '/checkout/payment',
  ORDERS: '/orders',
  ADMIN: '/admin',
} as const;

export const API_ROUTES = {
  AUTH: {
    SIGNUP: '/auth/signup',
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    ME: '/users/me',
    UPDATE: '/users/me',
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: '/products',
    SEARCH: '/products/search',
  },
  CART: {
    GET: '/cart',
    UPDATE: '/cart',
    CLEAR: '/cart/clear',
  },
  CHECKOUT: {
    ADDRESS: '/checkout/address',
    PAYMENT: '/checkout/payment',
  },
  ORDERS: {
    LIST: '/orders',
    DETAIL: '/orders',
  },
} as const;

export const PROTECTED_ROUTES = [
  ROUTES.PROFILE,
  ROUTES.CART,
  ROUTES.CHECKOUT_ADDRESS,
  ROUTES.CHECKOUT_PAYMENT,
  ROUTES.ORDERS,
  ROUTES.ADMIN,
];

export const AUTH_ROUTES = [ROUTES.LOGIN, ROUTES.SIGNUP];
