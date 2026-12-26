import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export default function PaymentFailure() {
  const [searchParams] = useSearchParams();
  const [failureInfo, setFailureInfo] = useState({
    txnid: '',
    error: '',
    status: ''
  });

  useEffect(() => {
    document.title = 'Payment Status | ISUCCESSNODE';

    const txnid = searchParams.get('txnid') || '';
    const errorMsg =
      searchParams.get('error_Message') ||
      searchParams.get('errorMessage') ||
      searchParams.get('unmappedstatus') ||
      '';
    const status = searchParams.get('status') || 'failure';

    // Retrieve pending order if available
    let storedTxn = '';
    try {
      const stored = sessionStorage.getItem('isn_pending_order');
      if (stored) {
        const parsed = JSON.parse(stored);
        storedTxn = parsed.txnid || '';
      }
    } catch (e) {}

    setFailureInfo({
      txnid: txnid || storedTxn || 'N/A',
      error: errorMsg || 'Transaction was cancelled or declined by your bank / payment provider.',
      status
    });
  }, []);

  return (
    <div className="checkout-page-container">
      <div className="payment-result-card payment-failure-card">
        {/* Warning / Error Icon */}
        <div className="payment-status-icon-wrap failure-glow">
          <svg
            className="payment-status-svg"
            viewBox="0 0 52 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="26" cy="26" r="25" stroke="#ef4444" strokeWidth="2" fill="#fef2f2" />
            <path
              d="M18 18L34 34M34 18L18 34"
              stroke="#dc2626"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="checkout-eyebrow" style={{ color: '#dc2626', background: '#fef2f2' }}>
          TRANSACTION UNPROCESSED
        </span>

        <h1 className="payment-result-title">Payment Could Not Be Completed</h1>
        <p className="payment-result-subtitle">
          We were unable to complete your checkout with PayU. If any funds were deducted by your bank,
          they will be automatically reversed back to your account within 3–5 working days.
        </p>

        <div className="failure-details-box">
          <div className="failure-item">
            <span className="failure-label">Transaction Reference:</span>
            <span className="failure-val receipt-mono">{failureInfo.txnid}</span>
          </div>
          <div className="failure-item">
            <span className="failure-label">Reason / Response:</span>
            <span className="failure-val">{failureInfo.error}</span>
          </div>
          <div className="failure-item">
            <span className="failure-label">Cart Status:</span>
            <span className="failure-val" style={{ color: '#16a34a', fontWeight: 600 }}>
              ✓ Your selected courses remain safely in your cart
            </span>
          </div>
        </div>

        <div className="payment-actions-bar">
          <Link to="/checkout" className="btn-primary-action">
            ↻ Retry Payment on Checkout
          </Link>
          <Link to="/contact" className="btn-secondary-action">
            💬 Contact Support Desk
          </Link>
          <Link to="/courses" className="btn-ghost-action">
            Return to Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
