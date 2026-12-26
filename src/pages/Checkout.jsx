import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCourseImage } from '../data/coursesData';
import { initiatePayUPayment, generateTransactionId, PAYU_CONFIG } from '../utils/payuService';
import { initiateEasebuzzPayment, generateEasebuzzTxnId, EASEBUZZ_CONFIG } from '../utils/easebuzzService';

export default function Checkout() {
  const { cart, cartTotal, removeFromCart } = useCart();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    agreeTerms: true
  });

  const [selectedGateway, setSelectedGateway] = useState('easebuzz');
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [newTabOpened, setNewTabOpened] = useState(false);
  const [lastGatewayUsed, setLastGatewayUsed] = useState('easebuzz');
  const [payError, setPayError] = useState('');
  const [clientIp, setClientIp] = useState('');

  useEffect(() => {
    document.title = 'Proceed to Checkout | ISUCCESSNODE';

    // Pre-fetch client IP address for Web3Forms notification
    let isMounted = true;
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data && data.ip) {
          setClientIp(data.ip);
        }
      })
      .catch((err) => {
        console.warn('Could not auto-fetch client IP on mount:', err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Dispatches Web3Forms email notification to project support email
   * with exact template fields requested by client.
   */
  const sendCheckoutNotification = async ({
    studentFirst,
    studentLast,
    studentEmail,
    courseNames,
    totalAmount
  }) => {
    try {
      let ipToUse = clientIp;
      if (!ipToUse) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 1200);
          const ipRes = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
          clearTimeout(timer);
          if (ipRes.ok) {
            const ipData = await ipRes.json();
            ipToUse = ipData.ip || 'Auto-detected';
          }
        } catch {
          ipToUse = 'Auto-detected';
        }
      }

      const payload = {
        access_key: import.meta.env.VITE_WEB3FORMS_CHECKOUT_KEY || '1c05310c-d9e8-4686-95a2-8bde58311e7d',
        subject: `New Course Enrollment: ${courseNames}`,
        from_name: 'ISUCCESSNODE Checkout',
        replyto: studentEmail,
        To: import.meta.env.VITE_PROJECT_SUPPORT_EMAIL || 'support@isuccessnode.com',
        'First name': studentFirst,
        'Last name': studentLast,
        Email: studentEmail,
        'Course name': courseNames,
        'Original amount': totalAmount,
        'Coupon applied': 'None',
        'Discount amount': '',
        'Amount to pay': totalAmount,
        'Ip address': ipToUse || 'Auto-detected'
      };

      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        keepalive: true
      });
    } catch (err) {
      console.warn('Web3Forms checkout notification error:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (payError) {
      setPayError('');
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First Name is required.';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last Name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must accept the Terms & Conditions and Service Governance to proceed.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async (e) => {
    if (e) e.preventDefault();
    if (!validate()) return;

    if (cart.length === 0) {
      alert('Your cart is empty. Please select a course before checking out.');
      return;
    }

    if (cartTotal <= 0) {
      alert('Invalid cart total. Please select a valid course.');
      return;
    }

    setIsProcessing(true);
    setPayError('');
    setLastGatewayUsed(selectedGateway);

    const fullCourseNames = cart.map((c) => c.title).join(', ') || 'ISUCCESSNODE Certification Course';
    const productSummary = fullCourseNames.slice(0, 80);

    // Fire Web3Forms notification immediately on click to send alert email
    sendCheckoutNotification({
      studentFirst: formData.firstName.trim(),
      studentLast: formData.lastName.trim(),
      studentEmail: formData.email.trim(),
      courseNames: fullCourseNames,
      totalAmount: cartTotal
    });

    if (selectedGateway === 'easebuzz') {
      try {
        const txnid = generateEasebuzzTxnId('ISN_EB');

        const pendingOrder = {
          txnid,
          gateway: 'Easebuzz',
          total: cartTotal,
          items: cart,
          student: {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim()
          },
          mode: 'Easebuzz Live Checkout',
          createdAt: new Date().toISOString()
        };
        sessionStorage.setItem('isn_pending_order', JSON.stringify(pendingOrder));

        await initiateEasebuzzPayment({
          txnid,
          amount: cartTotal,
          productinfo: productSummary,
          firstname: formData.firstName.trim(),
          lastname: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: '9999999999',
          openInNewTab: true
        });

        setNewTabOpened(true);
        setTimeout(() => {
          setIsProcessing(false);
        }, 1200);
      } catch (err) {
        console.error('Failed to initiate Easebuzz payment:', err);
        setIsProcessing(false);
        setPayError(err.message || 'Unable to connect to Easebuzz payment gateway. Please try again.');
      }
    } else {
      // PayU Gateway
      try {
        const txnid = generateTransactionId('ISN_PU');

        const pendingOrder = {
          txnid,
          gateway: 'PayU',
          total: cartTotal,
          items: cart,
          student: {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim()
          },
          mode: PAYU_CONFIG.mode,
          createdAt: new Date().toISOString()
        };
        sessionStorage.setItem('isn_pending_order', JSON.stringify(pendingOrder));

        initiatePayUPayment({
          txnid,
          amount: cartTotal,
          productinfo: productSummary,
          firstname: formData.firstName.trim(),
          lastname: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: '9999999999',
          openInNewTab: true
        });

        setNewTabOpened(true);
        setTimeout(() => {
          setIsProcessing(false);
        }, 1200);
      } catch (err) {
        console.error('Failed to initiate PayU payment:', err);
        setIsProcessing(false);
        setPayError('Unable to connect to PayU gateway. Please try again.');
      }
    }
  };

  return (
    <div className="checkout-page-container">
      <div className="checkout-hero-header">
        <span className="checkout-eyebrow">SECURE ENROLLMENT PORTAL</span>
        <h1>Proceed to Checkout</h1>
        <p>Complete your registration details below. Course fees and pricing are strictly fixed.</p>
      </div>

      {cart.length === 0 ? (
        <div className="checkout-empty-card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>You haven't added any certification courses to your cart yet.</p>
          <Link to="/courses" className="cart-browse-btn" style={{ display: 'inline-block', marginTop: '1.5rem' }}>
            Browse Course Catalog →
          </Link>
        </div>
      ) : (
        <div className="checkout-main-grid">
          {/* Left Column: Student Details Form & Gateway Selection */}
          <div className="checkout-form-column">
            <div className="checkout-card">
              <div className="checkout-card-header">
                <span className="section-step-badge">1</span>
                <h3>Student Information</h3>
              </div>

              {payError && (
                <div className="checkout-alert-box error" style={{ marginBottom: '1.25rem' }}>
                  <span>⚠️ {payError}</span>
                </div>
              )}

              {newTabOpened && (
                <div className="checkout-alert-box info" style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>↗️</span>
                    <strong style={{ color: 'var(--black)' }}>
                      {lastGatewayUsed === 'easebuzz' ? 'Easebuzz' : 'PayU'} Payment Opened in New Tab
                    </strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray)' }}>
                    Complete your payment on the secure {lastGatewayUsed === 'easebuzz' ? 'Easebuzz' : 'PayU'} tab. If the tab did not open, click the button below.
                  </p>
                  <button
                    type="button"
                    onClick={handlePayment}
                    className="reopen-tab-btn"
                  >
                    Re-open Payment Tab ↗
                  </button>
                </div>
              )}

              <form onSubmit={handlePayment} noValidate>
                <div className="form-row-2col">
                  {/* First Name */}
                  <div className="form-group">
                    <label htmlFor="firstName">
                      First Name <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="e.g. John"
                      className={errors.firstName ? 'input-error' : ''}
                      disabled={isProcessing}
                      required
                    />
                    {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
                  </div>

                  {/* Last Name */}
                  <div className="form-group">
                    <label htmlFor="lastName">
                      Last Name <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="e.g. Doe"
                      className={errors.lastName ? 'input-error' : ''}
                      disabled={isProcessing}
                      required
                    />
                    {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
                  </div>
                </div>

                {/* Email Address */}
                <div className="form-group">
                  <label htmlFor="email">
                    Email Address <span className="req-star">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john.doe@example.com"
                    className={errors.email ? 'input-error' : ''}
                    disabled={isProcessing}
                    required
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                  <span className="field-hint">
                    Course access credentials and study materials will be delivered to this email.
                  </span>
                </div>

                {/* Payment Gateway Selector */}
                <div className="gateway-selection-group">
                  <div className="gateway-group-header">
                    <label>
                      <span>Select Payment Gateway</span>
                      <span className="req-star">*</span>
                    </label>
                    <span className="gateway-security-pill">🔒 256-Bit SSL Encrypted</span>
                  </div>

                  <div className="gateway-selector-cards">
                    {/* Option 1: Easebuzz (Default & Recommended) */}
                    <div
                      className={`gateway-option-card ${selectedGateway === 'easebuzz' ? 'selected' : ''}`}
                      onClick={() => setSelectedGateway('easebuzz')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedGateway('easebuzz');
                      }}
                    >
                      <div className="gateway-radio-wrap">
                        <div className="gateway-radio-custom">
                          <div className="gateway-radio-dot" />
                        </div>
                      </div>
                      <div className="gateway-card-body">
                        <div className="gateway-title-row">
                          <div className="gateway-name-box">
                            <span className="gateway-title-text">Easebuzz Payment Gateway</span>
                            <span className="gateway-badge recommended">RECOMMENDED</span>
                          </div>
                          <span className="gateway-badge fast">⚡ INSTANT ACTIVATION</span>
                        </div>
                        <p className="gateway-subtext">
                          Direct fast checkout via UPI (GPay, PhonePe, Paytm), Debit/Credit Cards &amp; NetBanking.
                        </p>
                        <div className="gateway-channels-row">
                          <span className="gateway-chip">⚡ Instant UPI / QR</span>
                          <span className="gateway-chip">📱 GPay / PhonePe / Paytm</span>
                          <span className="gateway-chip">💳 Visa / RuPay / Mastercard</span>
                          <span className="gateway-chip">🏦 50+ NetBanking</span>
                        </div>
                      </div>
                    </div>

                    {/* Option 2: PayU */}
                    <div
                      className={`gateway-option-card ${selectedGateway === 'payu' ? 'selected' : ''}`}
                      onClick={() => setSelectedGateway('payu')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedGateway('payu');
                      }}
                    >
                      <div className="gateway-radio-wrap">
                        <div className="gateway-radio-custom">
                          <div className="gateway-radio-dot" />
                        </div>
                      </div>
                      <div className="gateway-card-body">
                        <div className="gateway-title-row">
                          <div className="gateway-name-box">
                            <span className="gateway-title-text">PayU Payment Gateway</span>
                            <span className="gateway-badge trusted">TRUSTED PARTNER</span>
                          </div>
                          <span className="gateway-badge fast">🔒 PCI-DSS Certified</span>
                        </div>
                        <p className="gateway-subtext">
                          Secure payment processing across all Indian debit/credit cards, NetBanking &amp; Wallets.
                        </p>
                        <div className="gateway-channels-row">
                          <span className="gateway-chip">💳 Credit &amp; Debit Cards</span>
                          <span className="gateway-chip">🏦 NetBanking</span>
                          <span className="gateway-chip">⚡ UPI</span>
                          <span className="gateway-chip">👛 Wallets</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="gateway-note-strip">
                    <span>↗️</span>
                    <span>When you click pay below, your chosen payment gateway will open securely in a new tab.</span>
                  </div>
                </div>

                {/* Terms Agreement Checkbox */}
                <div className="form-checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      disabled={isProcessing}
                    />
                    <span>
                      I agree to the{' '}
                      <Link to="/terms-conditions" target="_blank">
                        Terms &amp; Conditions
                      </Link>
                      ,{' '}
                      <Link to="/refund-policy" target="_blank">
                        Refund Policy
                      </Link>
                      , and{' '}
                      <Link to="/privacy-policy" target="_blank">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.agreeTerms && <span className="error-msg">{errors.agreeTerms}</span>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="checkout-submit-btn"
                  disabled={isProcessing}
                >
                  {isProcessing
                    ? `Opening ${selectedGateway === 'easebuzz' ? 'Easebuzz' : 'PayU'} Gateway...`
                    : `Pay via ${selectedGateway === 'easebuzz' ? 'Easebuzz' : 'PayU'} (₹ ${cartTotal.toLocaleString('en-IN')}) ↗`}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Order & Fixed Amount Summary */}
          <div className="checkout-summary-column">
            <div className="checkout-card order-summary-card">
              <div className="checkout-card-header">
                <span className="section-step-badge">2</span>
                <h3>Order Summary</h3>
              </div>

              {/* Course Items List */}
              <div className="summary-items-list">
                {cart.map((item) => (
                  <div key={item.id} className="summary-item-row">
                    <img
                      src={getCourseImage(item.image)}
                      alt={item.title}
                      className="summary-item-thumb"
                    />
                    <div className="summary-item-info">
                      <h4 className="summary-item-title">{item.title}</h4>
                      <span className="summary-item-dur">{item.duration || '20 Days'}</span>
                      <span className="summary-item-price">{item.price}</span>
                    </div>
                    <button
                      type="button"
                      className="summary-item-del"
                      onClick={() => removeFromCart(item.id)}
                      disabled={isProcessing}
                      title="Remove course"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Price Calculation */}
              <div className="summary-pricing-stack">
                <div className="pricing-line">
                  <span>Subtotal</span>
                  <span className="receipt-mono">₹ {cartTotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="pricing-line">
                  <span>Processing &amp; Gateway Fee</span>
                  <span className="badge-included">FREE</span>
                </div>

                <div className="pricing-total-line">
                  <div>
                    <strong>Total Payable Amount</strong>
                    <span className="fixed-pill">FIXED AMOUNT</span>
                  </div>
                  <strong className="total-amount-display">
                    ₹ {cartTotal.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="checkout-trust-badges">
                <div className="trust-badge-item">
                  <span className="trust-icon">🔒</span>
                  <div>
                    <strong>256-Bit SSL Encrypted</strong>
                    <p>Protected commercial checkout</p>
                  </div>
                </div>
                <div className="trust-badge-item">
                  <span className="trust-icon">⚡</span>
                  <div>
                    <strong>Instant Digital Enrollment</strong>
                    <p>Access credentials emailed immediately</p>
                  </div>
                </div>
                <div className="trust-badge-item">
                  <span className="trust-icon">📄</span>
                  <div>
                    <strong>GST-Compliant Tax Invoice</strong>
                    <p>Generated &amp; emailed automatically</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
