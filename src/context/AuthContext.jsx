import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { message } from 'antd';

export const AuthContext = createContext();

const API_URL = "https://api.escuelajs.co/api/v1/auth";
const USER_API_URL = "https://api.escuelajs.co/api/v1/users/";
const REFRESH_INTERVAL = 1000 * 60 * 15;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(() => localStorage.getItem('accessToken'));
    const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem('refreshToken'));
    const [loading, setLoading] = useState(true);


    const fetchProfile = async (token) => {
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(`${API_URL}/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data);
        } catch (error) {
            console.error("Ошибка загрузки профиля:", error);
            if (accessToken) logout(); 
        } finally {
            setLoading(false);
        }
    };


    const refreshAuthToken = async () => {
        if (!refreshToken) return false;

        try {
            const response = await axios.post(`${API_URL}/refresh-token`, {
                refreshToken
            });

            const { access_token } = response.data;
            setAccessToken(access_token);
            await fetchProfile(access_token);
            return true;
        } catch (error) {
            console.error("Ошибка обновления токена:", error);
            logout();
            return false;
        }
    };


    useEffect(() => {
        if (accessToken) {
            fetchProfile(accessToken);
        } else {
            setLoading(false);
        }
    }, []);


    useEffect(() => {
        if (accessToken) {
            localStorage.setItem('accessToken', accessToken);
        } else {
            localStorage.removeItem('accessToken');
        }
        if (refreshToken) {
            localStorage.setItem('refreshToken', refreshToken);
        } else {
            localStorage.removeItem('refreshToken');
        }
    }, [accessToken, refreshToken]);

    useEffect(() => {
        let intervalId;
        if (accessToken && refreshToken) {
            intervalId = setInterval(() => {
                refreshAuthToken();
            }, REFRESH_INTERVAL);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [accessToken, refreshToken]);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/login`, {
                email,
                password
            });

            const { access_token, refresh_token } = response.data;

            setAccessToken(access_token);
            setRefreshToken(refresh_token);

            await fetchProfile(access_token);

            message.success('Вход выполнен успешно!');
            return true;

        } catch (error) {
            console.error("Ошибка входа:", error);
            const errorMessage = error.response?.data?.message || "Неверный логин или пароль";
            message.error(errorMessage);
            setLoading(false);
            return false;
        }
    };


    const logout = () => {
        setAccessToken(null);
        setRefreshToken(null);
        setUser(null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        message.info('Вы вышли из системы.');
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('userProfileExtraData_')) {
                localStorage.removeItem(key);
            }
        });
    };


    const register = async (email, password, name) => {
        try {
            await axios.post(USER_API_URL, {
                email,
                password,
                name,
                role: 'customer',
                avatar: 'https://api.lorem.space/image/face?w=120&h=120',
            });

            const loginSuccess = await login(email, password);

            if (loginSuccess) {
                message.success('🎉 Регистрация завершена! Вы вошли в систему.');
                return true;
            } else {
                message.error('Регистрация прошла, но автоматический вход не удался. Попробуйте войти вручную.');
                return false;
            }

        } catch (error) {
            console.error("Ошибка регистрации:", error);
            const defaultMessage = "Ошибка при регистрации. Возможно, Email уже занят или не соответствует требованиям.";
            const errorMessage = error.response?.data?.message || defaultMessage;
            message.error(errorMessage);
            return false;
        }
    };


    const authContextValue = {
        user,
        accessToken,
        loading,
        login,
        logout,
        register,
        isAuthenticated: !!user,
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
};