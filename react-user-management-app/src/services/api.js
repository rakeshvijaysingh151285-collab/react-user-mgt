import axios from 'axios';
import { useCallback } from 'react';

const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// API Service Class
class UserManagementAPI {
    // Auth Endpoints
    register(userData) {
        const formData = new FormData();
        formData.append('name', userData.name);
        formData.append('email', userData.email);
        formData.append('phone', userData.phone || '');
        formData.append('password', userData.password);
        formData.append('password_confirmation', userData.password_confirmation);
        formData.append('bio', userData.bio || '');
        if (userData.avatar) {
            formData.append('avatar', userData.avatar);
        }

        return apiClient.post('/auth/register', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    }

    login(email, password) {
        return apiClient.post('/auth/login', { email, password });
    }

    logout() {
        return apiClient.post('/auth/logout');
    }

    getCurrentUser() {
        return apiClient.get('/auth/me');
    }

    // User CRUD Endpoints
    getAllUsers(page = 1, perPage = 15) {
        return apiClient.get('/users', {
            params: { page, per_page: perPage },
        });
    }

    getUserById(id) {
        return apiClient.get(`/users/${id}`);
    }

    createUser(userData) {
        const formData = new FormData();
        formData.append('name', userData.name);
        formData.append('email', userData.email);
        formData.append('phone', userData.phone || '');
        formData.append('password', userData.password);
        formData.append('password_confirmation', userData.password_confirmation);
        formData.append('bio', userData.bio || '');
        if (userData.avatar) {
            formData.append('avatar', userData.avatar);
        }

        return apiClient.post('/users', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    }

    updateUser(id, userData) {
        const formData = new FormData();
        formData.append('name', userData.name);
        formData.append('email', userData.email);
        formData.append('phone', userData.phone || '');
        if (userData.password) {
            formData.append('password', userData.password);
            formData.append('password_confirmation', userData.password_confirmation);
        }
        formData.append('bio', userData.bio || '');
        if (userData.avatar) {
            formData.append('avatar', userData.avatar);
        }
        formData.append('_method', 'PUT');

        return apiClient.post(`/users/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    }

    deleteUser(id) {
        return apiClient.delete(`/users/${id}`);
    }

    searchUsers(query, page = 1) {
        return apiClient.get('/users/search', {
            params: { q: query, page },
        });
    }
}

export const userAPI = new UserManagementAPI();

// Custom hook for API calls with loading and error states
export const useApi = (apiCall) => {
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);

    const execute = useCallback(async (...args) => {
        try {
            setLoading(true);
            setError(null);
            const response = await apiCall(...args);
            setData(response.data);
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [apiCall]);

    return { data, loading, error, execute };
};

export default apiClient;
