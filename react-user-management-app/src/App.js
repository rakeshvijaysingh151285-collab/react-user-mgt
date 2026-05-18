import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import UserList from './components/Users/UserList';
import CreateUser from './components/Users/CreateUser';
import EditUser from './components/Users/EditUser';

function App() {
    return (
        <Router>
            <AuthProvider>
                <UserProvider>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Protected Routes */}
                        <Route
                            path="/users"
                            element={
                                <PrivateRoute>
                                    <UserList />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/users/create"
                            element={
                                <PrivateRoute>
                                    <CreateUser />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/users/:id"
                            element={
                                <PrivateRoute>
                                    <EditUser />
                                </PrivateRoute>
                            }
                        />

                        {/* Default Route */}
                        <Route path="/" element={<Navigate to="/login" replace />} />
                    </Routes>
                </UserProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
