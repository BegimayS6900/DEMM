// src/api/authService.js

import axios from 'axios';

const API_URL = 'https://api.escuelajs.co/api/v1';

// 1. Управление токенами
const TokenService = {
  getAccessToken: () => localStorage.getItem('accessToken'),
  getRefreshToken: () => localStorage.getItem('refreshToken'),
  setTokens: (access, refresh) => {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  },
  removeTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

// 2. Создание экземпляра Axios с перехватчиками
const apiInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик запросов: добавляет Access Token
apiInstance.interceptors.request.use(
  (config) => {
    const token = TokenService.getAccessToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Перехватчик ответов: обрабатывает ошибку 401 и обновляет токен
apiInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Если ошибка 401 и это не повторный запрос и не запрос на логин/регистрацию/рефреш
    if (
      error.response.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== '/auth/login' &&
      originalRequest.url !== '/users/' && 
      originalRequest.url !== '/auth/refresh-token'
    ) {
      originalRequest._retry = true;
      try {
        const refreshToken = TokenService.getRefreshToken();
        if (refreshToken) {
          // Запрос нового токена
          const rs = await apiInstance.post('/auth/refresh-token', {
            refreshToken,
          });

          const { access_token: newAccessToken, refresh_token: newRefreshToken } = rs.data;

          TokenService.setTokens(newAccessToken, newRefreshToken);

          // Повторяем исходный запрос с новым токеном
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
          return apiInstance(originalRequest);
        }
      } catch (_error) {
        // Если обновление токена не удалось, выходим из системы
        TokenService.removeTokens();
        window.location.href = '/login'; 
        return Promise.reject(_error);
      }
    }

    return Promise.reject(error);
  }
);

// 3. Функции API
const AuthService = {
  login: async (email, password) => {
    try {
      const response = await apiInstance.post('/auth/login', { email, password });
      const { access_token, refresh_token } = response.data;
      TokenService.setTokens(access_token, refresh_token);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Используем POST /api/v1/users для создания пользователя (регистрации)
  register: async (name, email, password) => {
    const avatar = 'https://picsum.photos/800'; // Требуется URL аватара
    try {
      const response = await apiInstance.post('/users/', { name, email, password, avatar });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await apiInstance.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    TokenService.removeTokens();
  },
};

export default AuthService;