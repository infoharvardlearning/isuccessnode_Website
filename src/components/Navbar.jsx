import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar({ navStyle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/index.html')) {
      return true;
    }
    return location.pathname === path || location.pathname.startsWith(path + '.html');
  };

  return (
    <nav
      id="navbar"
      style={{
        boxShadow: hasScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
        ...(navStyle || {})
      }}
    >
      <Link to="/" className="nav-logo">
        <img src="/images/logo.png" alt="ISUCCESSNODE Logo" style={{ height: '45px', width: 'auto' }} />
      </Link>
      <ul className={`nav-links ${isOpen ? 'open' : ''}`} id="navLinks">
        <li>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/courses" className={isActive('/courses') ? 'active' : ''}>
            Courses
          </Link>
        </li>
        <li>
          <Link to="/about" className={isActive('/about') ? 'active' : ''}>
            About Us
          </Link>
        </li>
        <li>
          <Link to="/persona" className={isActive('/persona') ? 'active' : ''}>
            Persona
          </Link>
        </li>
        <li>
          <Link to="/team" className={isActive('/team') ? 'active' : ''}>
            Our Team
          </Link>
        </li>
      </ul>

      <div className="nav-actions-wrap">
        <button
          type="button"
          className="nav-cart-btn"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Shopping cart with ${cartCount} items`}
          title="View your cart"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
        </button>

        <Link to="/contact" className="nav-enroll">
          ENROLL NOW <span className="arrow">→</span>
        </Link>
      </div>

      <div
        className="hamburger"
        id="hamburger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
