import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Settings.css';

const Settings = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || 'Admin User',
        email: user?.email || 'admin@example.com',
        role: 'Administrator',
        bio: 'Experienced dashboard administrator with a focus on data analysis and system optimization.'
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Profile updated successfully!');
    };

    return (
        <div className="settings-container fade-in">
            <div className="page-header">
                <h1 className="page-title">Settings</h1>
                <p className="page-subtitle">Personalize your admin profile and preferences</p>
            </div>

            <div className="settings-card">
                <div className="profile-section">
                    <div className="settings-profile-img">
                        {formData.name.charAt(0)}
                    </div>
                    <div className="profile-upload-info">
                        <h2 className="chart-title">{formData.name}</h2>
                        <p className="chart-subtitle">{formData.role}</p>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                            <button
                                className="btn btn-secondary"
                                style={{ padding: '8px 16px' }}
                                onClick={() => alert('Feature coming soon: Avatar Upload')}
                            >
                                Change Avatar
                            </button>
                            <button
                                className="btn btn-danger"
                                style={{ padding: '8px 16px', background: 'none', color: 'var(--danger-color)', border: '1px solid var(--danger-color)' }}
                                onClick={() => alert('Profile picture removed')}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <form className="settings-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Role</label>
                    <input
                        type="text"
                        name="role"
                        className="form-input"
                        value={formData.role}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Language</label>
                    <select className="form-input">
                        <option>English (US)</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                    </select>
                </div>

                <div className="form-group full-width">
                    <label className="form-label">Bio (Experimental)</label>
                    <textarea
                        name="bio"
                        className="form-input"
                        style={{ minHeight: '120px' }}
                        value={formData.bio}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="form-actions full-width">
                    <button type="submit" className="btn btn-primary">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;
