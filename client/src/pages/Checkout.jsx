import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header'; // <-- Header import qilindi
import '../styles/main.css';


const Checkout = () => {
    const { cartItems, totalAmount } = useContext(CartContext);
    const navigate = useNavigate();

    const handleCheckout = () => {
        // Logic for processing the order
        // Bu yerda API chaqiruv bo‘lishi mumkin
        // Checkout tugagach, confirmation sahifaga yoki home ga yo‘naltirish
        navigate('/confirmation');
    };

    return (
        <div>
            {/* Header qo‘shildi */}
            <Header />

            <div className="checkout" style={{ padding: '20px' }}>
                <h1>Checkout</h1>
                {cartItems.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div>
                        <h2>Your Items:</h2>
                        <ul>
                            {cartItems.map((item) => (
                                <li key={item.id}>
                                    {item.name} - ${item.price}
                                </li>
                            ))}
                        </ul>
                        <h3>Total Amount: ${totalAmount}</h3>
                        <button onClick={handleCheckout}>Proceed to Checkout</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;
