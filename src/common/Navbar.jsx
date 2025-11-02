import React from 'react';
import { Link } from 'react-router-dom';
import "../assets/style/Navbar.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <div className="navbar">
      <div className="part1">
        <Link to="/home" className="title-link no-link">Product</Link>
      </div>

      <div className="part2">
        <ul>
          <li><Link to="/cart">Cart </Link></li>
          <li><Link to="/product">Product </Link></li>
          <li><Link to="/addproduct">Add Product </Link></li>
        </ul>
      </div>

 
      <button 
        className="theme-toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? ' Light' : ' Dark'}
      </button>
    </div>
  );
};

export default Navbar;
