import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';

const UserList = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const { users, loading, error, fetchUsers, deleteUser, pagination, searchUsers } = useUser();
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    useEffect(() => {
        fetchUsers(currentPage, 15);
    }, [currentPage, fetchUsers]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            await searchUsers(searchQuery, 1);
            setCurrentPage(1);
        } else {
            await fetchUsers(1, 15);
            setCurrentPage(1);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteUser(id);
            setDeleteConfirm(null);
        } catch (err) {
            // Error is handled by context
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleNextPage = () => {
        if (currentPage < pagination.last_page) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    return (
        <div style={styles.container}>
            {/* Navigation Bar */}
            <nav style={styles.navbar}>
                <div style={styles.navContent}>
                    <h1 style={styles.navTitle}>User Management System</h1>
                    <button onClick={handleLogout} style={styles.logoutButton}>
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <div style={styles.mainContent}>
                {error && <div style={styles.errorAlert}>{error}</div>}

                {/* Search and Create Section */}
                <div style={styles.actionBar}>
                    <form onSubmit={handleSearch} style={styles.searchForm}>
                        <input
                            type="text"
                            placeholder="Search users by name, email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={styles.searchInput}
                        />
                        <button type="submit" style={styles.searchButton}>
                            Search
                        </button>
                    </form>
                    <Link to="/users/create" style={styles.createButton}>
                        + Create User
                    </Link>
                </div>

                {/* Users Table */}
                {loading ? (
                    <div style={styles.loadingContainer}>Loading users...</div>
                ) : users.length === 0 ? (
                    <div style={styles.emptyState}>
                        <p>No users found</p>
                        <Link to="/users/create" style={styles.createLink}>
                            Create the first user
                        </Link>
                    </div>
                ) : (
                    <>
                        <div style={styles.tableWrapper}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.tableHeader}>ID</th>
                                        <th style={styles.tableHeader}>Name</th>
                                        <th style={styles.tableHeader}>Email</th>
                                        <th style={styles.tableHeader}>Phone</th>
                                        <th style={styles.tableHeader}>Status</th>
                                        <th style={styles.tableHeader}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id} style={styles.tableRow}>
                                            <td style={styles.tableCell}>{user.id}</td>
                                            <td style={styles.tableCell}>{user.name}</td>
                                            <td style={styles.tableCell}>{user.email}</td>
                                            <td style={styles.tableCell}>{user.phone || '-'}</td>
                                            <td style={styles.tableCell}>
                                                <span
                                                    style={{
                                                        ...styles.statusBadge,
                                                        backgroundColor:
                                                            user.status === 'active'
                                                                ? '#d4edda'
                                                                : '#f8d7da',
                                                        color:
                                                            user.status === 'active'
                                                                ? '#155724'
                                                                : '#721c24',
                                                    }}
                                                >
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td style={styles.tableCell}>
                                                <div style={styles.actionButtons}>
                                                    <Link
                                                        to={`/users/${user.id}`}
                                                        style={styles.editButton}
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => setDeleteConfirm(user.id)}
                                                        style={styles.deleteButton}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div style={styles.pagination}>
                            <button
                                onClick={handlePrevPage}
                                disabled={currentPage === 1}
                                style={{
                                    ...styles.paginationButton,
                                    opacity: currentPage === 1 ? 0.5 : 1,
                                }}
                            >
                                ← Previous
                            </button>
                            <span style={styles.pageInfo}>
                                Page {pagination.current_page} of {pagination.last_page}
                                (Total: {pagination.total} users)
                            </span>
                            <button
                                onClick={handleNextPage}
                                disabled={currentPage >= pagination.last_page}
                                style={{
                                    ...styles.paginationButton,
                                    opacity: currentPage >= pagination.last_page ? 0.5 : 1,
                                }}
                            >
                                Next →
                            </button>
                        </div>
                    </>
                )}

                {/* Delete Confirmation Modal */}
                {deleteConfirm && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Confirm Deletion</h3>
                            <p style={styles.modalMessage}>
                                Are you sure you want to delete this user? This action cannot be undone.
                            </p>
                            <div style={styles.modalButtons}>
                                <button
                                    onClick={() => setDeleteConfirm(null)}
                                    style={styles.modalCancelButton}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleDelete(deleteConfirm)}
                                    style={styles.modalDeleteButton}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
    },
    navbar: {
        backgroundColor: '#333',
        color: 'white',
        padding: '0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    navContent: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    navTitle: {
        fontSize: '24px',
        margin: 0,
    },
    logoutButton: {
        padding: '10px 20px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    mainContent: {
        maxWidth: '1400px',
        margin: '20px auto',
        padding: '0 20px',
    },
    errorAlert: {
        backgroundColor: '#f8d7da',
        color: '#721c24',
        padding: '12px',
        borderRadius: '4px',
        marginBottom: '20px',
        border: '1px solid #f5c6cb',
    },
    actionBar: {
        display: 'flex',
        gap: '15px',
        marginBottom: '30px',
        flexWrap: 'wrap',
    },
    searchForm: {
        display: 'flex',
        gap: '10px',
        flex: 1,
        minWidth: '300px',
    },
    searchInput: {
        flex: 1,
        padding: '12px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
    },
    searchButton: {
        padding: '12px 24px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
    },
    createButton: {
        padding: '12px 24px',
        backgroundColor: '#28a745',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
    },
    loadingContainer: {
        textAlign: 'center',
        padding: '60px 20px',
        fontSize: '18px',
        color: '#666',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px 20px',
        backgroundColor: 'white',
        borderRadius: '8px',
    },
    createLink: {
        marginTop: '20px',
        display: 'inline-block',
        padding: '12px 24px',
        backgroundColor: '#28a745',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px',
    },
    tableWrapper: {
        backgroundColor: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableHeaderRow: {
        backgroundColor: '#f8f9fa',
        borderBottom: '2px solid #dee2e6',
    },
    tableHeader: {
        padding: '16px',
        fontSize: '14px',
        fontWeight: '600',
        textAlign: 'left',
        color: '#333',
    },
    tableRow: {
        borderBottom: '1px solid #dee2e6',
        transition: 'background-color 0.2s',
    },
    tableCell: {
        padding: '16px',
        fontSize: '14px',
        color: '#666',
    },
    statusBadge: {
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
    },
    actionButtons: {
        display: 'flex',
        gap: '10px',
    },
    editButton: {
        padding: '6px 12px',
        backgroundColor: '#007bff',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    deleteButton: {
        padding: '6px 12px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    pagination: {
        marginTop: '30px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
    },
    paginationButton: {
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    pageInfo: {
        fontSize: '14px',
        color: '#666',
        minWidth: '250px',
        textAlign: 'center',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modal: {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '90%',
    },
    modalTitle: {
        fontSize: '20px',
        marginBottom: '15px',
        color: '#333',
    },
    modalMessage: {
        fontSize: '14px',
        color: '#666',
        marginBottom: '20px',
        lineHeight: '1.5',
    },
    modalButtons: {
        display: 'flex',
        gap: '10px',
    },
    modalCancelButton: {
        flex: 1,
        padding: '10px',
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    modalDeleteButton: {
        flex: 1,
        padding: '10px',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: 'px',
        cursor: 'pointer',
    },
};

export default UserList;
