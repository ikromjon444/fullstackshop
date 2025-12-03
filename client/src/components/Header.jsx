import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import '../styles/main.css';

const Header = ({ setProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Agar URL da ?q= bo‘lsa, inputga yozib qo‘yish
  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setSearchTerm(q);
  }, [location.search]);

  const handleSearch = async (e) => {
    e.preventDefault();

    // Agar input bo‘sh bo‘lsa, home ga yo‘naltiramiz
    if (!searchTerm) {
      navigate('/home');
      return;
    }

    try {
      // Backend search endpoint
      const res = await axios.get(
        `http://localhost:5000/api/products/search?query=${encodeURIComponent(searchTerm)}`
      );
      const products = res.data;

      if (setProducts) setProducts(products);

      // URL ga query param qo‘shamiz
      navigate(`/home?q=${encodeURIComponent(searchTerm)}`);
    } catch (err) {
      console.error("Search error:", err);
      alert('Search failed!');
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/home">MyShop</Link>
        </div>

        <div className="search-bar">
          <form className='dfinput' onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </div>

        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            <li>
              <Link to="/checkout">Checkout</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
