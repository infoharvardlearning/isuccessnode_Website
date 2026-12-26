import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCourseImage } from '../data/coursesData';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleBrowseCourses = () => {
    setIsCartOpen(false);
    navigate('/courses');
  };

  return (
    <div className="cart-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
      <aside
        className="cart-drawer-panel"
        onClick={(e) => e.stopPropagation()}
        aria-label="Course Cart"
      >
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="cart-drawer-title-wrap">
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
            <h3>Course Cart</h3>
            <span className="cart-badge-count">{cart.length}</span>
          </div>
          <button
            type="button"
            className="cart-drawer-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Drawer Body */}
        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty-state">
              <div className="cart-empty-icon">🛒</div>
              <h4>Your cart is empty</h4>
              <p>Explore our vocational masterclasses and professional certification programs.</p>
              <button
                type="button"
                className="cart-browse-btn"
                onClick={handleBrowseCourses}
              >
                Browse Courses →
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => {
                const imgUrl = getCourseImage(item.image);
                return (
                  <div key={item.id} className="cart-item-card">
                    <img
                      src={imgUrl}
                      alt={item.title}
                      className="cart-item-img"
                    />
                    <div className="cart-item-details">
                      <Link
                        to={`/course/${item.id}`}
                        className="cart-item-title"
                        onClick={() => setIsCartOpen(false)}
                      >
                        {item.title}
                      </Link>
                      <div className="cart-item-meta">
                        <span className="cart-item-duration">{item.duration || '20 Days'}</span>
                        <span className="cart-item-price">{item.price}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-item-remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove course from cart"
                      aria-label={`Remove ${item.title}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span className="cart-subtotal-label">Fixed Total Amount:</span>
              <span className="cart-subtotal-amount">₹ {cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <p className="cart-footer-note">
              Inclusive of all vocational course materials, video lectures &amp; evaluation.
            </p>
            <button
              type="button"
              className="cart-checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout →
            </button>
            <div className="cart-drawer-actions-row">
              <button
                type="button"
                className="cart-continue-btn"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Browsing
              </button>
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
