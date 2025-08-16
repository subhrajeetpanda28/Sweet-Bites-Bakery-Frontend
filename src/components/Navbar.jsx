// src/components/Navbar.jsx
import React, { useState, useEffect, useContext } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';
import '../styles/Navbar.css';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const { cart } = useContext(CartContext); // Get cart from context
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Sticky / change style on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sb-navbar ${scrolled ? 'sb-navbar-scrolled' : ''}`}>
      <div className="sb-container">
        <div
          className="sb-brand"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            <img
              src="/assets/Swiss-Bites.png"
              loading="lazy"
              alt="Sweet Bites Logo"
              className="sb-logo"
            />
            <span className="sb-title">Sweet Bites Bakery</span>
          </Link>
        </div>

        <button
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="sb-hamburger"
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`sb-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : undefined}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/category" className={({ isActive }) => isActive ? 'active' : undefined}>
                Category
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : undefined}>
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : undefined}>
                Login
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={({ isActive }) => isActive ? 'active cart-link' : 'cart-link'}>
                <FaShoppingCart />
                {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
              </NavLink>
            </li>
            <li>
              <NavLink to="/feedback" className={({ isActive }) => isActive ? 'active' : undefined}>
                Feedback
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
