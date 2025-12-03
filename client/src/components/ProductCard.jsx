import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    // Agar product.id bo'lmasa, _id ishlatamiz
    const productId = product.id || product._id;

    return (
        <div className="product-card">
            <Link to={`/product/${productId}`}>
                <img src={product.imageUrl} alt={product.name} />
                <h3>{product.name}</h3>
                <p>
                    {product.description.length > 80
                        ? product.description.slice(0, 40) + "..."
                        : product.description}
                </p>

                <p>${product.price?.toFixed(2)}</p>
            </Link>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
    );
};

export default ProductCard;
