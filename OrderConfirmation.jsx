import { useEffect, useState } from 'react';
import './Cart.css';

function OrderConfirmation() {
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const hash = window.location.hash;
        const match = hash.match(/order=([^&]+)/);

        if (match) {
            const orderId = match[1];

            const orders = JSON.parse(localStorage.getItem('aether_orders') || '[]');
            const found = orders.find((o) => o.orderId === orderId);

            if (found) {
                setOrder(found);
            }
        }
    }, []);

    if (!order) {
        return (
            <div className="order-confirmation-page">
                <div className="confirmation-content">
                    <h2>Order not found</h2>
                    <button
                        onClick={() => (window.location.hash = '#shop')}
                        className="continue-shopping-btn"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="order-confirmation-page">
            <div className="confirmation-content">
                <div className="success-icon">✦</div>

                <h1>Order Confirmed!</h1>
                <p className="confirmation-message">
                    Thank you for your sacred purchase. Your order has been received and is being processed.
                </p>

                <div className="order-details-card">
                    <div className="order-detail-row">
                        <span className="detail-label">Order Number</span>
                        <span className="detail-value">{order.orderId}</span>
                    </div>

                    <div className="order-detail-row">
                        <span className="detail-label">Payment ID</span>
                        <span className="detail-value">{order.paymentId}</span>
                    </div>

                    <div className="order-detail-row">
                        <span className="detail-label">Total Amount</span>
                        <span className="detail-value">
                            ₹{Number(order.total || 0).toFixed(0)}
                        </span>
                    </div>
                </div>

                {/* Items */}
                <div className="order-items">
                    <h3>Items Ordered</h3>

                    {order.items?.map((item, index) => (
                        <div key={index} className="order-item">
                            <span>{item.name || item.role}</span>
                            <span>×{item.quantity}</span>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="confirmation-actions">
                    <button
                        onClick={() => (window.location.hash = '#shop')}
                        className="continue-shopping-btn"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderConfirmation;