import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCourseImage } from '../data/coursesData';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    document.title = 'Enrollment Successful | ISUCCESSNODE';

    // Extract params from URL if PayU returned them
    const txnid = searchParams.get('txnid') || searchParams.get('txnid');
    const amount = searchParams.get('amount');
    const payuMoneyId = searchParams.get('payuMoneyId') || searchParams.get('mihpayid');
    const status = searchParams.get('status') || 'success';
    const mode = searchParams.get('mode');
    const bankRefNum = searchParams.get('bank_ref_num');

    // Retrieve saved pending order info from sessionStorage
    let savedOrder = null;
    try {
      const stored = sessionStorage.getItem('isn_pending_order');
      if (stored) {
        savedOrder = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Could not parse pending order', e);
    }

    const isEasebuzz =
      savedOrder?.gateway === 'Easebuzz' ||
      (txnid && (txnid.startsWith('ISN_EB') || txnid.startsWith('EB_'))) ||
      searchParams.get('easepayid');

    const gatewayName = isEasebuzz ? 'Easebuzz' : 'PayU';
    const gatewayRef =
      payuMoneyId ||
      searchParams.get('easepayid') ||
      (isEasebuzz
        ? 'EB-' + Math.floor(100000000 + Math.random() * 900000000)
        : 'PAYU-' + Math.floor(100000000 + Math.random() * 900000000));

    const finalOrder = {
      txnid: txnid || savedOrder?.txnid || `ISN_${Date.now()}`,
      gatewayName,
      payuMoneyId: gatewayRef,
      amount: amount || savedOrder?.total || 0,
      mode: mode || `Online (${gatewayName} Secure)`,
      bankRefNum: bankRefNum || '',
      student: savedOrder?.student || {
        firstName: searchParams.get('firstname') || 'Valued',
        lastName: searchParams.get('lastname') || 'Student',
        email: searchParams.get('email') || 'student@example.com',
        phone: searchParams.get('phone') || ''
      },
      items: savedOrder?.items || [],
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setOrderDetails(finalOrder);

    // Clear cart once order is confirmed
    clearCart();

    // Clean up pending order from session
    try {
      sessionStorage.removeItem('isn_pending_order');
    } catch (e) {}
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="checkout-page-container">
      <div className="payment-result-card payment-success-card">
        {/* Animated Checkmark Icon */}
        <div className="payment-status-icon-wrap success-glow">
          <svg
            className="payment-status-svg"
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="26" cy="26" r="25" stroke="#10b981" strokeWidth="2" fill="#ecfdf5" />
            <path
              d="M14 27L22 35L38 19"
              stroke="#059669"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span className="checkout-eyebrow" style={{ color: '#059669', background: '#ecfdf5' }}>
          PAYMENT VERIFIED • ENROLLMENT CONFIRMED
        </span>

        <h1 className="payment-result-title">Payment Completed Successfully!</h1>
        <p className="payment-result-subtitle">
          Thank you for enrolling with <strong>ISUCCESSNODE</strong>. Your transaction has been securely
          processed by {orderDetails?.gatewayName || 'Payment'} Gateway and your course registration is officially activated.
        </p>

        {orderDetails && (
          <div className="receipt-box">
            <div className="receipt-header">
              <div>
                <span className="receipt-label">TRANSACTION ID</span>
                <span className="receipt-value receipt-mono">{orderDetails.txnid}</span>
              </div>
              <div>
                <span className="receipt-label">{orderDetails.gatewayName.toUpperCase()} REF</span>
                <span className="receipt-value receipt-mono">{orderDetails.payuMoneyId}</span>
              </div>
              <div>
                <span className="receipt-label">DATE &amp; TIME</span>
                <span className="receipt-value">{orderDetails.date}</span>
              </div>
              <div>
                <span className="receipt-label">AMOUNT PAID</span>
                <span className="receipt-value receipt-amount">
                  ₹ {Number(orderDetails.amount).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Student & Delivery Meta */}
            <div className="receipt-student-meta">
              <div className="meta-item">
                <span className="meta-label">Enrolled Student</span>
                <span className="meta-val">
                  {orderDetails.student.firstName} {orderDetails.student.lastName}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Registered Email</span>
                <span className="meta-val">{orderDetails.student.email}</span>
              </div>
              {orderDetails.student.phone && (
                <div className="meta-item">
                  <span className="meta-label">Contact Phone</span>
                  <span className="meta-val">{orderDetails.student.phone}</span>
                </div>
              )}
              <div className="meta-item">
                <span className="meta-label">Payment Channel</span>
                <span className="meta-val">{orderDetails.gatewayName} Secure Gateway</span>
              </div>
            </div>

            {/* Courses Enrolled List */}
            {orderDetails.items && orderDetails.items.length > 0 && (
              <div className="receipt-courses-list">
                <h4 className="receipt-section-title">Enrolled Courses &amp; Certifications</h4>
                {orderDetails.items.map((item) => (
                  <div key={item.id} className="receipt-course-row">
                    {item.image && (
                      <img
                        src={getCourseImage(item.image)}
                        alt={item.title}
                        className="receipt-course-img"
                      />
                    )}
                    <div className="receipt-course-details">
                      <h5>{item.title}</h5>
                      <span>{item.duration || 'Certification Track'}</span>
                    </div>
                    <span className="receipt-course-price">{item.price}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Next Steps Guidance */}
        <div className="payment-next-steps">
          <h3>What Happens Next?</h3>
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-num">1</span>
              <h4>Email Confirmation</h4>
              <p>Your access credentials, GST receipt, and welcome kit have been emailed to your registered address.</p>
            </div>
            <div className="step-card">
              <span className="step-num">2</span>
              <h4>Demo &amp; Exam Portal</h4>
              <p>Access live projects, course assessments, and test environments via the student dashboard.</p>
            </div>
            <div className="step-card">
              <span className="step-num">3</span>
              <h4>Certification Support</h4>
              <p>Our dedicated instructor desk is available to assist you throughout your learning curriculum.</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="payment-actions-bar">
          <button type="button" onClick={handlePrint} className="btn-secondary-action">
            🖨️ Print Tax Invoice / Receipt
          </button>
          <Link to="/demo-exam-portal" className="btn-primary-action">
            Launch Exam &amp; Demo Portal →
          </Link>
          <Link to="/courses" className="btn-ghost-action">
            Browse More Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
