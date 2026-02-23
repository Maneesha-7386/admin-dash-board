import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import './Topbar.css';

const Topbar = () => {
    const { user } = useAuth();
    const { searchTerm, setSearchTerm } = useSearch();

    const handleNotificationClick = () => {
        alert('You have 3 new notifications');
    };

    const handleProfileClick = () => {
        alert('Admin Profile Settings');
    };

    const inputRef = useRef(null);

    const handleSearchIconClick = () => {
        inputRef.current?.focus();
    };

    return (
        <div className="topbar">
            <div className="topbar-left">
                <div className="search-container">
                    <span className="search-icon" onClick={handleSearchIconClick} style={{ cursor: 'pointer' }}>🔍</span>
                    <input
                        ref={inputRef}
                        type="text"
                        className="search-input"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="topbar-right">
                <div className="notification-icon" onClick={handleNotificationClick}>
                    <span>🔔</span>
                    <span className="notification-badge">3</span>
                </div>

                <div className="admin-profile" onClick={handleProfileClick}>
                    <div className="profile-icon">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <div className="profile-info">
                        <span className="profile-name">{user?.name || 'Admin User'}</span>
                        <span className="profile-role">Administrator</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;
