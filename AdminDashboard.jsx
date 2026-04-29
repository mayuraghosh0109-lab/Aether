import React, { useState } from 'react';
import SessionManagement from './SessionManagement';
import ProductManagement from './ProductManagement';
import MediaManagement from './MediaManagement';
import RitualManagement from './RitualManagement';
import SubscriptionManagement from './SubscriptionManagement';
import BookingManagement from './BookingManagement';
import './AdminPanel.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('sessions');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleLogin = (e) => {
        e.preventDefault();
        if (
            credentials.username === 'admin' &&
            credentials.password === 'aether123'
        ) {
            setIsAuthenticated(true);
        } else {
            alert('Invalid credentials');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-login">
                <div className="login-container">
                    <div className="login-header">
                        <h2>Æther Admin</h2>
                        <p>✦ Sacred Dashboard ✦</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <input
                            type="text"
                            placeholder="Username"
                            value={credentials.username}
                            onChange={(e) =>
                                setCredentials({ ...credentials, username: e.target.value })
                            }
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={credentials.password}
                            onChange={(e) =>
                                setCredentials({ ...credentials, password: e.target.value })
                            }
                        />

                        <button type="submit">Enter Dashboard</button>
                        <p className="login-hint">Default: admin / aether123</p>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <header className="admin-header">
                <div>
                    <h1>
                        Æther <span>Admin Panel</span>
                    </h1>
                    <p className="admin-subtitle">
                        Manage your spiritual platform
                    </p>
                </div>

                <button
                    onClick={() => setIsAuthenticated(false)}
                    className="logout-btn"
                >
                    Logout ✦
                </button>
            </header>

            <div className="admin-nav">
                <button
                    className={activeTab === 'sessions' ? 'active' : ''}
                    onClick={() => setActiveTab('sessions')}
                >
                    🔮 Sessions
                </button>

                <button
                    className={activeTab === 'products' ? 'active' : ''}
                    onClick={() => setActiveTab('products')}
                >
                    🛍️ Shop
                </button>

                <button
                    className={activeTab === 'Orders' ? 'active' : ''}
                    onClick={() => setActiveTab('Orders')}
                >
                    📦 Orders
                </button>

                <button
                    className={activeTab === 'Bookings' ? 'active' : ''}
                    onClick={() => setActiveTab('Bookings')}
                >
                    📅 Bookings
                </button>

                <button
                    className={activeTab === 'media' ? 'active' : ''}
                    onClick={() => setActiveTab('media')}
                >
                    📚 Media Library
                </button>

                <button
                    className={activeTab === 'rituals' ? 'active' : ''}
                    onClick={() => setActiveTab('rituals')}
                >
                    🕯️ Rituals
                </button>

                <button
                    className={activeTab === 'subscriptions' ? 'active' : ''}
                    onClick={() => setActiveTab('subscriptions')}
                >
                    📦 Subscriptions
                </button>
            </div>

            <div className="admin-content">
                {activeTab === 'sessions' && <SessionManagement />}
                {activeTab === 'products' && <ProductManagement />}
                {activeTab === 'orders' && <ProductManagement />}
                {activeTab === 'bookings' && <ProductManagement />}
                {activeTab === 'media' && <MediaManagement />}
                {activeTab === 'rituals' && <RitualManagement />}
                {activeTab === 'subscriptions' && <SubscriptionManagement />}
            </div>
        </div>
    );
};

export default AdminDashboard;