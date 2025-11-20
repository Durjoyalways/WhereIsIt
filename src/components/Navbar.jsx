import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // optional CSS for styling

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">WhereIsIt</Link>
        </div>

        {/* Hamburger for mobile */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/allItems" onClick={() => setMenuOpen(false)}>Lost & Found</Link>
          </li>
          <li>
            <Link to="/addItems" onClick={() => setMenuOpen(false)}>Add Item</Link>
          </li>
          <li>
            <Link to="/myItems" onClick={() => setMenuOpen(false)}>My Items</Link>
          </li>
          <li>
            <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
