import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AdminHeader from "../components/AdminHeader";
import '../styles/main.css';

import MakeAdminBox from "../components/MakeAdminBox"; // <-- yangi component

const AdminPage = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "",
    stock: "",
    barcode: "",
  });

  const [allUsers, setAllUsers] = useState([]);

  // ===== Admin tekshiruv =====
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      alert("Sizda admin huquqi yo‘q!");
      navigate("/home");
      return;
    }

    fetchProducts();
    fetchUsers();
  }, [navigate]);

  // ===== Products fetch =====
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      setErrorProducts(err.message);
    } finally {
      setLoadingProducts(false);
    }
  };

  // ===== Users fetch =====
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setAllUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ===== Product form change =====
  const handleProductChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  // ===== Add product =====
  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/products",
        {
          ...newProduct,
          price: Number(newProduct.price),
          stock: Number(newProduct.stock),
          barcode: Number(newProduct.barcode),
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      alert("Product added successfully!");
      setNewProduct({
        name: "",
        description: "",
        price: "",
        imageUrl: "",
        category: "",
        stock: "",
        barcode: "",
      });

      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi!");
    }
  };

  // ===== Delete product =====
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      alert("Product deleted!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi!");
    }
  };

  return (
    <div>
      <AdminHeader />

      {/* ========== Add Product Form ========== */}
      <div className="addProduct">
        <div className="addProductBox">
        <div className="addProductDiv">
      <h2>Add New Product</h2>
      <form
        onSubmit={handleAddProduct}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "30px",
          alignItems: "center"
        }}
      >
        <input className="addProductInput" name="name" placeholder="Name" value={newProduct.name} onChange={handleProductChange} required />
        <input className="addProductInput" name="description" placeholder="Description" value={newProduct.description} onChange={handleProductChange} required />
        <input className="addProductInput" name="price" type="number" placeholder="Price" value={newProduct.price} onChange={handleProductChange} required />
        <input className="addProductInput" name="imageUrl" placeholder="Image URL" value={newProduct.imageUrl} onChange={handleProductChange} required />
        <input className="addProductInput" name="category" placeholder="Category" value={newProduct.category} onChange={handleProductChange} required />
        <input className="addProductInput" name="stock" type="number" placeholder="Stock" value={newProduct.stock} onChange={handleProductChange} required />
        <input className="addProductInput" name="barcode" type="number" placeholder="Barcode" value={newProduct.barcode} onChange={handleProductChange} required />
        <br />
        <button className="addProductBtn" type="submit">Add Product</button>
      </form>
</div>
      </div>
      <div className="existingProduct">
        <div className="existingProductBox">
      <h2>Existing Products</h2>
      <div className="existingProductScroll">
      {loadingProducts ? (
        <p>Loading...</p>
      ) : errorProducts ? (
        <p>Error: {errorProducts}</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li key={p._id}>
              {p.name} - ${p.price} - Stock: {p.stock}{" "}
              <button className="deleteProductBtn" onClick={() => handleDeleteProduct(p._id)} style={{ marginLeft: 10 }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* ========== Make Admin Component ========== */}

    </div>
    </div>
    </div>
    </div>
    </div>
    
  );
};

export default AdminPage;
