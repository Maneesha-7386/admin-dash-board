import React, { useState, useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import './Users.css';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { searchTerm } = useSearch();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) throw new Error('Failed to fetch users');
                const data = await response.json();
                setUsers(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user =>
        (user.name?.toLowerCase() || '').includes((searchTerm || '').toLowerCase()) ||
        (user.email?.toLowerCase() || '').includes((searchTerm || '').toLowerCase())
    );

    return (
        <div className="users-container fade-in">
            <div className="page-header">
                <h1 className="page-title">Users Management</h1>
                <p className="page-subtitle">View and manage system users</p>
            </div>

            <div className="table-container">
                {loading ? (
                    <div className="loading">Fetching users from API</div>
                ) : error ? (
                    <div className="error">Error: {error}</div>
                ) : (
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Company</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="user-name">{user.name}</div>
                                    </td>
                                    <td>
                                        <div className="user-email">{user.email}</div>
                                    </td>
                                    <td>
                                        <div className="user-phone">{user.phone}</div>
                                    </td>
                                    <td>
                                        <div className="user-company">{user.company.name}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Users;
