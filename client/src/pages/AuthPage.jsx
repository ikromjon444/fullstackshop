import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../styles/main.css';


function AuthPage({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true); // default login
  const [form, setForm] = useState({ username: "", email: "", password: "", userId: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Form input o‘zgarishi
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // ===== LOGIN =====
        const res = await axios.post("http://localhost:5000/api/auth/login", {
          email: form.email,
          password: form.password,
        });

        const { token, user } = res.data;

        // Token va role saqlash
        localStorage.setItem("token", token);
        localStorage.setItem("role", user.role);

        alert("Login successful!");
        onAuthSuccess();

        // Role asosida redirect
        if (user.role === "admin") {
          navigate("/adminPage");
        } else {
          navigate("/home");
        }

      } else {
        // ===== REGISTER =====
        await axios.post("http://localhost:5000/api/auth/register", form);
        alert("Ro‘yxatdan muvaffaqiyatli o‘tdingiz!");
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>

      <form
        onSubmit={handleSubmit}
        style={{ width: 300, display: "flex", flexDirection: "column", gap: "10px" }}
      >
        {!isLogin && (
          <>
            <input
              name="userId"
              placeholder="User ID"
              value={form.userId}
              onChange={handleChange}
              required
            />
            <input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </>
        )}

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? (isLogin ? "Logging in..." : "Registering...") : (isLogin ? "Login" : "Register")}
        </button>
      </form>

      <p style={{ marginTop: 15 }}>
        {isLogin ? "Sizda hali akkaunt yo‘qmi?" : "Akkountingiz bormi?"}{" "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{
            color: "blue",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {isLogin ? "Ro‘yxatdan o‘tish" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default AuthPage;
