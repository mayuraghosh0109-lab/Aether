import { useState } from 'react';
import { useCart } from './CartContext';
import './Cart.css';

function CheckoutPage() {
    const { cartItems, getTotal, clearCart } = useCart();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePaymentSuccess = (response) => {
        alert('Payment successful! ✨');
        console.log('Payment Response:', response);

        clearCart();
        window.location.hash = '#success';
    };

    const handlePayment = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.phone) {
            alert('Please fill in all required fields');
            return;
        }

        setIsProcessing(true);

        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
            alert('Failed to load payment gateway.');
            setIsProcessing(false);
            return;
        }

        const totalAmount = getTotal();

        const options = {
            key: 'YOUR_RAZORPAY_KEY_ID', // 🔴 replace this
            amount: totalAmount * 100,
            currency: 'INR',
            name: 'Æther Spiritual Services',
            description: 'Spiritual services & products',
            handler: function (response) {
                handlePaymentSuccess(response);
            },
            prefill: {
                name: formData.name,
                email: formData.email,
                contact: formData.phone
            },
            notes: {
                address: formData.address,
                city: formData.city
            },
            theme: {
                color: '#C9A96E'
            }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.open();

        setIsProcessing(false);
    };

    return (
        <div className="checkout-page">
            <h2>Checkout</h2>

            <form onSubmit={handlePayment} className="checkout-form">
                <input name="name" placeholder="Full Name" onChange={handleInputChange} required />
                <input name="email" placeholder="Email" onChange={handleInputChange} required />
                <input name="phone" placeholder="Phone" onChange={handleInputChange} required />
                <input name="address" placeholder="Address" onChange={handleInputChange} />
                <input name="city" placeholder="City" onChange={handleInputChange} />
                <input name="state" placeholder="State" onChange={handleInputChange} />
                <input name="pincode" placeholder="Pincode" onChange={handleInputChange} />

                <h3>Total: ₹{getTotal().toLocaleString()}</h3>

                <button type="submit" disabled={isProcessing}>
                    {isProcessing ? 'Processing...' : 'Pay Now ✦'}
                </button>
            </form>
        </div>
    );
}

export default CheckoutPage;