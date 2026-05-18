import React, { createContext, useContext, useState, useCallback } from 'react';
import { userAPI } from './api';

// Create Auth Context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('access_token'));
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Register user
    const register = useCallback(async (userData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.register(userData);
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Login user
    const login = useCallback(async (email, password) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.login(email, password);
            const { data } = response.data;
            
            localStorage.setItem('access_token', data.access_token);
            setToken(data.access_token);
            setUser(data.user);
            setIsAuthenticated(true);
            
            return data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Logout user
    const logout = useCallback(async () => {
        try {
            setLoading(true);
            await userAPI.logout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('access_token');
            setToken(null);
            setUser(null);
            setIsAuthenticated(false);
            setLoading(false);
        }
    }, []);

    // Get current user
    const getCurrentUser = useCallback(async () => {
        try {
            setLoading(true);
            const response = await userAPI.getCurrentUser();
            setUser(response.data.data);
            return response.data.data;
        } catch (err) {
            console.error('Error fetching current user:', err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const value = {
        user,
        token,
        isAuthenticated,
        loading,
        error,
        register,
        login,
        logout,
        getCurrentUser,
        setError,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
