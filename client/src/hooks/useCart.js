import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const useCart = () => {
    const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);

    const totalItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
    const totalPrice = cartItems.reduce((total, item) => total + (item.price || 0) * (item.quantity || 1), 0);

    return {
        cartItems,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        clearCart,
    };
};

export default useCart;
