import { useState, useEffect } from 'react';

function OrderManagement() {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        try {
            const savedOrders = JSON.parse(localStorage.getItem('aether_orders') || '[]');

            const sortedOrders = savedOrders.sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            );

            setOrders(sortedOrders);
        } catch (e) {
            console.error('Error loading orders:', e);
            setOrders([]);
        }
    };

    const updateOrderStatus = (orderId, newStatus) => {
        const updatedOrders = orders.map((order) =>
            order.orderId === orderId
                ? { ...order, status: newStatus }
                : order
        );

        localStorage.setItem('aether_orders', JSON.stringify(updatedOrders));
        setOrders(updatedOrders);

        // Update selected order if open
        if (selectedOrder?.orderId === orderId) {
            setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        const colors = {
            paid: '#4CAF50',
            processing: '#FF9800',
            shipped: '#2196F3',
            delivered: '#8BC34A',
            cancelled: '#F44336'
        };
        return colors[status] || '#999';
    };

    return (
        <div className="admin-section">
            {/* Header */}
            <div className="admin-section-header">
                <div>
                    <h2>Order Management</h2>
                    <p>View and manage customer orders</p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ color: '#666', fontSize: '0.9rem' }}>
                        Total Orders: <strong>{orders.length}</strong>
                    </span>

                    <button onClick={loadOrders} className="admin-btn-secondary">
                        🔄 Refresh
                    </button>
                </div>
            </div>

            {/* Empty State */}
            {orders.length === 0 ? (
                <div className="admin-placeholder">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                    <h3>No Orders Yet</h3>
                    <p>Orders will appear here after customers complete checkout.</p>
                </div>
            ) : (
                <>
                    {/* Orders List */}
                    <div className="data-list">
                        <table>
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Date</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order.orderId}>
                                        <td>{order.orderId}</td>
                                        <td>{formatDate(order.date)}</td>
                                        <td>{order.customer?.name || '—'}</td>
                                        <td>₹{Number(order.total || 0)}</td>

                                        <td>
                                            <span
                                                style={{
                                                    color: getStatusColor(order.status),
                                                    fontWeight: '600'
                                                }}
                                            >
                                                {order.status || 'paid'}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="edit-btn"
                                            >
                                                View
                                            </button>

                                            <button
                                                onClick={() =>
                                                    updateOrderStatus(order.orderId, 'processing')
                                                }
                                                className="edit-btn"
                                            >
                                                Process
                                            </button>

                                            <button
                                                onClick={() =>
                                                    updateOrderStatus(order.orderId, 'shipped')
                                                }
                                                className="edit-btn"
                                            >
                                                Ship
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Order Details Modal */}
                    {selectedOrder && (
                        <div className="admin-modal">
                            <div className="admin-modal-content">
                                <h3>Order Details</h3>

                                <p><strong>Order ID:</strong> {selectedOrder.orderId}</p>
                                <p><strong>Date:</strong> {formatDate(selectedOrder.date)}</p>
                                <p><strong>Status:</strong> {selectedOrder.status}</p>

                                <h4>Items</h4>
                                {selectedOrder.items?.map((item, index) => (
                                    <div key={index}>
                                        {item.name || item.role} × {item.quantity}
                                    </div>
                                ))}

                                <h4>Total: ₹{Number(selectedOrder.total || 0)}</h4>

                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="admin-btn-secondary"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default OrderManagement;