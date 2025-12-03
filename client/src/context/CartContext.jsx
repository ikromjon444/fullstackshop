import React, { createContext, useState, useContext, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children, userId }) => {
    // Foydalanuvchi bo'yicha unique key yaratamiz
    const localStorageKey = `cart_${userId}`;

    // Dastlab localStorage'dan o'qib olish
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem(localStorageKey);
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Har safar cart o'zgarganda localStorage yangilanadi
    useEffect(() => {
        localStorage.setItem(localStorageKey, JSON.stringify(cartItems));
    }, [cartItems, localStorageKey]);

    const addToCart = (product) => {
        setCartItems((prevItems) => [...prevItems, product]);
        alert(`${product.name} has been added to your cart!`);
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
