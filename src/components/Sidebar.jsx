import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="logo-icon">⚡</div>
                    <span>Admin</span>
                </div>
            </div>

            <ul className="sidebar-menu">
                <li className="menu-item">
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <span className="menu-icon">📊</span>
                        <span className="menu-text">Dashboard</span>
                    </NavLink>
                </li>
                <li className="menu-item">
                    <NavLink to="/users" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <span className="menu-icon">👥</span>
                        <span className="menu-text">Users</span>
                    </NavLink>
                </li>
                <li className="menu-item">
                    <NavLink to="/products" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <span className="menu-icon">📦</span>
                        <span className="menu-text">Products</span>
                    </NavLink>
                </li>
                <li className="menu-item">
                    <NavLink to="/settings" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <span className="menu-icon">⚙️</span>
                        <span className="menu-text">Settings</span>
                    </NavLink>
                </li>
            </ul>

            <button className="logout-btn" onClick={handleLogout}>
                <span className="menu-icon">🚪</span>
                <span className="menu-text">Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
