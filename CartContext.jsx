import { createContext, useContext, useState, useEffect } from 'react';

// Create the cart context
const CartContext = createContext();

// Custom hook
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

// Provider
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    // Load from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('aether_cart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error('Error loading cart:', e);
            }
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem('aether_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // Add item
    const addToCart = (item) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (i) =>
                    i.id === item.id &&
                    i.type === item.type &&
                    i.selectedPrice === item.selectedPrice
            );

            if (existingItem) {
                return prevItems.map((i) =>
                    i.id === item.id &&
                        i.type === item.type &&
                        i.selectedPrice === item.selectedPrice
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            } else {
                return [...prevItems, { ...item, quantity: 1 }];
            }
        });
    };

    // Remove item
    const removeFromCart = (itemId, type, selectedPrice) => {
        setCartItems((prevItems) =>
            prevItems.filter(
                (item) =>
                    !(
                        item.id === itemId &&
                        item.type === type &&
                        item.selectedPrice === selectedPrice
                    )
            )
        );
    };

    // Update quantity
    const updateQuantity = (itemId, type, selectedPrice, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(itemId, type, selectedPrice);
            return;
        }

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === itemId &&
                    item.type === type &&
                    item.selectedPrice === selectedPrice
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    // Clear cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Get total price
    const getTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = parseFloat(
                item.selectedPrice?.replace(/[^\d.]/g, '') || 0
            );
            return total + price * item.quantity;
        }, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}