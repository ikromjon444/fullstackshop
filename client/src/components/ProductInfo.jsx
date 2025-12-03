import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../api/api'; // siz yozgan helper
import '../styles/main.css'; // <-- shu qo‘shish kerak


const ProductInfo = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id); // helper funksiyani ishlatdik
                setProduct(data);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch product');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <div className="product-info-container">
            <div className="product-info-card">
                <img src={product.imageUrl} alt={product.name} />
                <div className="product-details">
                    <h1>{product.name}</h1>
                    
                    <p className="description">{product.description}</p>
                    <p className="price">${product.price?.toFixed(2)}</p>
                    <button onClick={() => addToCart(product)}>Add to Cart</button>
                
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
