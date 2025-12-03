import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminHeader from "../components/AdminHeader";
import '../styles/main.css';


const MakeAdminBox = ({ refreshUsers }) => {
  const [username, setUsername] = useState("");

  const handleMakeAdmin = async () => {
    if (!username) return alert("Enter a username first");

    try {
      await axios.put(
        "http://localhost:5000/api/admin/make-admin-by-username",
        { username },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      alert("User is now admin!");
      refreshUsers(); // AdminPage dan kelgan function
      setUsername("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Xatolik yuz berdi!");
    }
  };

  return (
    <div className="addNewAdmin">
      <h2>Add new Admin</h2>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={handleMakeAdmin}>Make Admin</button>
      </div>
    </div>
  );
};

function AdminPage() {
  const [admins, setAdmins] = useState([]);

  const fetchAdmins = () => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/admin/admins", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAdmins(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div>
      <AdminHeader />
      <div className="addAdminContainer">
<div className="adminList">
      <h2>Admin of List</h2>
 <div className="adminsScrol">
      <ul>
        {admins.map((a) => (
          <li key={a._id}>
            {a.username} — {a.email}
          </li>
        ))}
      </ul>
</div>
    </div>
          <MakeAdminBox refreshUsers={fetchAdmins} />

    </div>
    </div>
  );
}

export default AdminPage;
