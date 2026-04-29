import { useCart } from './CartContext';
import './Cart.css';

function CartPage() {
    const { cartItems, removeFromCart, updateQuantity, getTotal } = useCart();

    const handleCheckout = () => {
        window.location.hash = '#checkout';
    };

    const handleContinueShopping = () => {
        window.location.hash = '#shop';
    };

    const getCartCount = () => {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-page-empty">
                <div className="empty-cart-content">
                    <div className="empty-cart-icon">🛒</div>
                    <h2>Your Cart is Empty</h2>
                    <p>Add some spiritual tools and services to your journey</p>
                    <button onClick={handleContinueShopping} className="continue-shopping-btn">
                        ✦ Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="cart-page-inner">
                <div className="cart-header">
                    <h1>Your Sacred Cart</h1>
                    <p>
                        {getCartCount()} {getCartCount() === 1 ? 'item' : 'items'} in your cart
                    </p>
                </div>

                <div className="cart-layout">
                    {/* ITEMS */}
                    <div className="cart-items-section">
                        {cartItems.map((item, index) => {
                            const rawPrice =
                                item.selectedPrice || item.price || '0';

                            const price = parseFloat(
                                rawPrice.replace(/[^0-9.]/g, '')
                            ) || 0;

                            const itemTotal = price * item.quantity;

                            return (
                                <div
                                    key={`${item.id}-${item.type}-${index}`}
                                    className="cart-item-card"
                                >
                                    <div className="cart-item-avatar">
                                        {item.avatar || item.icon || '✨'}
                                    </div>

                                    <div className="cart-item-info">
                                        <h3>{item.name || item.role}</h3>
                                        <p className="cart-item-type">
                                            {item.type || 'Session'}
                                        </p>

                                        {item.selectedPrice && (
                                            <p className="cart-item-variant">
                                                Option: {item.selectedPrice}
                                            </p>
                                        )}

                                        <p className="cart-item-price">
                                            ₹{price.toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="cart-item-controls">
                                        <div className="quantity-controls">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.type,
                                                        item.selectedPrice,
                                                        item.quantity - 1
                                                    )
                                                }
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.type,
                                                        item.selectedPrice,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>
                                        </div>

                                        <p className="item-total">
                                            ₹{itemTotal.toLocaleString()}
                                        </p>

                                        <button
                                            className="remove-btn"
                                            onClick={() =>
                                                removeFromCart(
                                                    item.id,
                                                    item.type,
                                                    item.selectedPrice
                                                )
                                            }
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* SUMMARY */}
                    <div className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Total</span>
                            <span>₹{getTotal().toLocaleString()}</span>
                        </div>

                        <button className="checkout-btn" onClick={handleCheckout}>
                            Proceed to Checkout ✦
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartPage;