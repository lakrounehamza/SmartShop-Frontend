export const API_BASE_URL = 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
  },
  CLIENTS: {
    BASE: '/clients',
    BY_ID: (id: number) => `/clients/${id}`,
    ORDERS: (id: number) => `/clients/${id}/commandes`,
    STATISTICS: (id: number) => `/clients/${id}/statistic`,
  },
  PRODUCTS: {
    BASE: '/products',
    BY_ID: (id: number) => `/products/${id}`,
  },
  ORDERS: {
    BASE: '/commandes',
    BY_ID: (id: number) => `/commandes/${id}`,
    BY_CLIENT: (clientId: number) => `/commandes/client/${clientId}`,
    UPDATE_STATUS: (id: number) => `/commandes/${id}/status`,
  },
  PAYMENTS: {
    CHEQUE: '/paiement/cheque',
    VIREMENT: '/paiement/virement',
    ESPECES: '/paiement/especes',
  },
  PROMO_CODES: {
    BASE: '/codepromo',
    BY_ID: (id: number) => `/codepromo/${id}`,
  },
};
