import React from "react";
import { Link } from "react-router-dom";
import '../styles/main.css';


const AdminHeader = () => {
  const adminName = localStorage.getItem("username") || "Admin";

  return (
    <header
      style={{
        width: "97.1%",
        padding: "15px 20px",
        backgroundColor: "#222",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "18px",
        fontWeight: "bold",
      }}
    >
      {/* Chap tomon — Admin ismi */}
      <div className="AdminText">{adminName}</div>

      {/* O‘rta — AdminPage linki */}
      <Link
        to="/adminPage"
        style={{ fontSize: "20px", color: "white", textDecoration: "none" }}
      >
        <h3 className="textAdminPage">Admin Page</h3>
      </Link>

      {/* O‘ng tomon — Yangi admin qo‘shish sahifasi */}
      <Link
        to="/make-admin"
        style={{
          color: "white",
          padding: "8px 30px",
          fontSize: "13px",
          textDecoration: "underline"
        }}
      >
        Add Admin
      </Link>
    </header>
  );
};

export default AdminHeader;
