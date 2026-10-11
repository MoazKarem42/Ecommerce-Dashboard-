const ROOTS = {
  AUTH: '/auth',
  DASHBOARD: '/',
};

// ----------------------------------------------------------------------

export const paths = {
  page403: '/403',
  page404: '/404',
  page500: '/500',

  // AUTH
  auth: {
    jwt: {
      login: `${ROOTS.AUTH}/jwt/login`,
      register: `${ROOTS.AUTH}/jwt/register`,
      forgotPassword: `${ROOTS.AUTH}/jwt/forgot-password`,
      otp: `${ROOTS.AUTH}/jwt/otp`,
      resetPassword: `${ROOTS.AUTH}/jwt/reset-password`,
      changePassword: `${ROOTS.AUTH}/jwt/reset-password`,
    },
  },

  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    users: {
      root: '/users',
      details: (id) => `/users/${id}`,
    },
    user: {
      root: '/users',
      profile: '/profile',
      details: (id) => `/users/${id}`,
    },
    brands: {
      root: '/brands',
    },
    brand: {
      root: '/brands',
    },
    categories: {
      root: '/categories',
    },
    category: {
      root: '/categories',
    },
    products: {
      root: '/products',
    },
    product: {
      root: '/products',
    },
    orders: {
      root: '/orders',
    },
    order: {
      root: '/orders',
    },
    coupons: {
      root: '/coupons',
      details: (id) => `/coupons/${id}`,
    },
    coupon: {
      root: '/coupons',
      details: (id) => `/coupons/${id}`,
    },
    about: {
      root: '/about',
    },
    contacts: {
      root: '/contact',
    },
    contact: {
      root: '/contact',
    },
    settings: {
      root: '/settings',
    },
    setting: {
      root: '/settings',
    },
    profile: '/profile',
  },
};
