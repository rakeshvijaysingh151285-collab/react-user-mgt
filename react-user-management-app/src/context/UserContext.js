import React, { createContext, useContext, useState, useCallback } from 'react';
import { userAPI } from '../services/api';

// Create User Context
const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        total: 0,
        per_page: 15,
        current_page: 1,
        last_page: 1,
    });

    // Fetch all users
    const fetchUsers = useCallback(async (page = 1, perPage = 15) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.getAllUsers(page, perPage);
            setUsers(response.data.data);
            setPagination(response.data.pagination);
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch single user
    const fetchUserById = useCallback(async (id) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.getUserById(id);
            setSelectedUser(response.data.data);
            return response.data.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Create user
    const createUser = useCallback(async (userData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.createUser(userData);
            setUsers((prevUsers) => [response.data.data, ...prevUsers]);
            return response.data.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Update user
    const updateUser = useCallback(async (id, userData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.updateUser(id, userData);
            setUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user.id === id ? response.data.data : user
                )
            );
            setSelectedUser(response.data.data);
            return response.data.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Delete user
    const deleteUser = useCallback(async (id) => {
        try {
            setLoading(true);
            setError(null);
            await userAPI.deleteUser(id);
            setUsers((prevUsers) =>
                prevUsers.filter((user) => user.id !== id)
            );
            if (selectedUser?.id === id) {
                setSelectedUser(null);
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [selectedUser]);

    // Search users
    const searchUsers = useCallback(async (query, page = 1) => {
        try {
            setLoading(true);
            setError(null);
            const response = await userAPI.searchUsers(query, page);
            setUsers(response.data.data);
            setPagination(response.data.pagination);
            return response.data;
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message;
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const value = {
        users,
        selectedUser,
        loading,
        error,
        pagination,
        fetchUsers,
        fetchUserById,
        createUser,
        updateUser,
        deleteUser,
        searchUsers,
        setSelectedUser,
        setError,
    };

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Custom hook to use user context
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
