import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlySales, categoryData } from '../data/chartData';
import './Dashboard.css';

const Dashboard = () => {
    const COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    const navigate = useNavigate();

    return (
        <div className="dashboard-container fade-in">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Dashboard</h1>
                <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card users" onClick={() => navigate('/users')} style={{ cursor: 'pointer' }}>
                    <div className="stat-header">
                        <div className="stat-icon">👥</div>
                        <div className="stat-trend up">
                            <span>↑</span>
                            <span>12%</span>
                        </div>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Total Users</span>
                        <span className="stat-value">1,234</span>
                    </div>
                </div>

                <div className="stat-card products" onClick={() => navigate('/products')} style={{ cursor: 'pointer' }}>
                    <div className="stat-header">
                        <div className="stat-icon">📦</div>
                        <div className="stat-trend up">
                            <span>↑</span>
                            <span>8%</span>
                        </div>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Total Products</span>
                        <span className="stat-value">567</span>
                    </div>
                </div>

                <div className="stat-card revenue" onClick={() => alert('Revenue Details Coming Soon')} style={{ cursor: 'pointer' }}>
                    <div className="stat-header">
                        <div className="stat-icon">💰</div>
                        <div className="stat-trend up">
                            <span>↑</span>
                            <span>23%</span>
                        </div>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Revenue</span>
                        <span className="stat-value">$89,432</span>
                    </div>
                </div>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Monthly Sales</h2>
                        <p className="chart-subtitle">Sales performance over the year</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlySales}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="month" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="sales"
                                stroke="#6366f1"
                                strokeWidth={3}
                                dot={{ fill: '#6366f1', r: 5 }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <div className="chart-header">
                        <h2 className="chart-title">Category Distribution</h2>
                        <p className="chart-subtitle">Products by category</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
