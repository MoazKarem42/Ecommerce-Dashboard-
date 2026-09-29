import axios from 'axios';
import Cookies from 'js-cookie';

class HttpHelpers {
  constructor() {
    this.userData = {};
    const defaultUrl =
      import.meta.env.VITE_PRODUCTION_DOMAIN ||
      import.meta.env.VITE_API_URL ||
      'https://backend-e-commerce-tawny.vercel.app/api';
    this.setBaseUrl(defaultUrl);
  }

  setBaseUrl(apiBaseUrl) {
    if (!apiBaseUrl) return;
    // Strip trailing slash
    this.apiBaseUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl.slice(0, -1) : apiBaseUrl;
    this.authenticatedAxios = axios.create({ baseURL: this.apiBaseUrl });
    this.unAuthenticatedAxios = axios.create({ baseURL: this.apiBaseUrl });
    this.addAuthenticationInterceptor();
    this.addUnAuthenticationInterceptor();
  }

  getAccessToken() {
    return Cookies.get('access_token') || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);
  }

  getLocale() {
    return Cookies.get('lang') || 'en';
  }

  addExtraHeaders(headers) {
    if (this.authenticatedAxios) {
      this.authenticatedAxios.defaults.headers.common = {
        ...this.authenticatedAxios.defaults.headers.common,
        ...headers,
      };
    }
  }

  addAuthenticationInterceptor() {
    this.authenticatedAxios.interceptors.request.use(
      async (config) => {
        const locale = this.getLocale() || 'en';
        config.headers['Accept-Language'] = locale;

        const accessToken = this.getAccessToken();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    this.authenticatedAxios.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error.response?.status;
        const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

        // If unauthorized and not already on auth page, redirect to login
        if (status === 401 && !currentPath.includes('/auth/')) {
          Cookies.remove('access_token');
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/auth/jwt/login';
          }
        }

        return Promise.reject(error);
      }
    );
  }

  addUnAuthenticationInterceptor() {
    this.unAuthenticatedAxios.interceptors.request.use(
      async (config) => {
        const locale = this.getLocale() || 'en';
        config.headers['Accept-Language'] = locale;
        return config;
      },
      (error) => Promise.reject(error)
    );
  }
}

export default new HttpHelpers();
