import React from 'react';
import useCart from '../hooks/useCart'; // useCart hook ishlatiladi
import CartItem from '../components/CartItem';
import Header from '../components/Header'; 

const Cart = () => {
    const { cartItems, removeFromCart, clearCart, totalItems, totalPrice } = useCart();

    const handleRemove = (itemId) => {
        removeFromCart(itemId);
    };

    const handleClear = () => {
        clearCart();
    };

    return (
        <div>
            <Header />

            <div className="cart" style={{ padding: '20px' }}>
                <h1>Your Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <>
                        <ul>
                            {cartItems.map(item => (
                                <CartItem 
                                    key={item.id} 
                                    item={item} 
                                    onRemove={handleRemove} 
                                />
                            ))}
                        </ul>
                        <p><strong>Total Items:</strong> {totalItems}</p>
                        <p><strong>Total Price:</strong> ${totalPrice.toFixed(2)}</p>
                        <button onClick={handleClear}>Clear Cart</button>
                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;
