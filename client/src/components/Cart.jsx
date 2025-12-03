import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token"); // tokenni frontendda saqlagan bo‘lsangiz

    // Savatchani yuklash
    const loadCart = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/cart", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setCart(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    // Mahsulotni savatchadan o‘chirish
    const removeItem = async (productId) => {
        try {
            await axios.delete(`http://localhost:5000/api/cart/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            loadCart(); // qaytadan yuklash
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        loadCart();
    }, []);

    if (loading) return <p>Yuklanmoqda...</p>;

    if (!cart || cart.items.length === 0)
        return <h2>Savatcha bo‘sh</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>Sizning Savatchangiz</h1>

            <div style={{ marginTop: "20px" }}>
                {cart.items.map((item) => (
                    <div
                        key={item.product._id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            marginBottom: "15px",
                            border: "1px solid #ddd",
                            padding: "10px",
                            borderRadius: "5px"
                        }}
                    >
                        <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            style={{ width: "100px", height: "100px", objectFit: "cover", marginRight: "15px" }}
                        />

                        <div style={{ flex: 1 }}>
                            <h3>{item.product.name}</h3>
                            <p>Narx: {item.product.price} so‘m</p>
                            <p>Miqdor: {item.quantity}</p>
                        </div>

                        <button
                            onClick={() => removeItem(item.product._id)}
                            style={{
                                background: "red",
                                color: "white",
                                border: "none",
                                padding: "10px 15px",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            O‘chirish
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Cart;
