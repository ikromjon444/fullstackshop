import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductPage from "./pages/ProductPage";
import AuthPage from "./pages/AuthPage";

import AdminPage from "./pages/AdminPage"; 
import MakeAdminBox from "./components/MakeAdminBox";

import { CartProvider } from "./context/CartContext";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [userId, setUserId] = useState(null); // ✅ yangi state

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    axios
      .get("http://localhost:5000/api/auth/verifyToken", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setIsAuthenticated(true);
        setRole(res.data.role || localStorage.getItem("role"));
        setUserId(res.data.userId || "guest"); // ✅ token dan userId olish
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setIsAuthenticated(false);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  if (checkingAuth) return <div style={{ padding: 20 }}>Loading...</div>;

  // ✅ CartProvider ga userId yuborildi
  return (
    <CartProvider userId={userId}>
      <Router>
        <Routes>
          {!isAuthenticated ? (
            <>
              <Route
                path="/"
                element={<AuthPage onAuthSuccess={() => setIsAuthenticated(true)} />}
              />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          ) : role === "admin" ? (
            <>
              <Route path="/adminPage" element={<AdminPage />} />
              <Route path="/make-admin" element={<MakeAdminBox />} />
              <Route path="*" element={<Navigate to="/adminPage" />} />
            </>
          ) : (
            <>
              <Route path="/home" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="*" element={<Navigate to="/home" />} />
            </>
          )}
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
