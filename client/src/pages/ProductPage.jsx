import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/api';
import { useCart } from '../context/CartContext';
import Header from '../components/Header'; // <-- Header import qilamiz
import '../styles/main.css';


const ProductPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            {/* Header qo‘shildi */}
            <Header />

            <div className="product-page" style={{ padding: "20px" }}>
                {product && (
                    <>
                        <div className="rig">
                            <h1 className='title'>{product.name}</h1>
                            <img src={product.imageUrl} alt={product.name} />
                        </div>
                        <div className="lef">
                            <p>{product.description}</p>
                            <p>Price: ${product.price}</p>
                            <button onClick={() => addToCart(product)}>Add to Cart</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ProductPage;
