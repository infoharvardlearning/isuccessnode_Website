import React, { useState, useEffect } from 'react';

export default function DemoExamPortal() {
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    document.title = 'Demo Login | ISUCCESSNODE';
  }, []);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(fieldName);
      setTimeout(() => {
        setCopiedField(null);
      }, 1000);
    });
  };

  return (
    <div className="demo-login-page">
      <section className="demo-login-container">
        <div className="demo-login-content">
          <div className="sandbox-badge">
            <span className="badge-dot"></span>
            Sandbox Demo Mode
          </div>

          <h1>
            Access Your Demo<br />
            Learning Dashboard
          </h1>

          <p className="sandbox-subtext">
            Welcome to the visitor sandbox space. Use the automated credentials below to access and explore your mock
            learning portal.
          </p>

          <div className="credentials-card">
            <div className={`credential-row ${copiedField === 'email' ? 'pulse-highlight' : ''}`}>
              <div className="credential-info">
                <span className="credential-label">DEMO EMAIL ADDRESS</span>
                <span className="credential-value" id="emailVal">
                  demo.user@isuccessnode.com
                </span>
              </div>
              <button
                className="copy-btn"
                onClick={() => handleCopy('demo.user@isuccessnode.com', 'email')}
                title="Copy Email"
              >
                {copiedField === 'email' ? (
                  <>
                    <svg
                      className="check-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span className="tooltip-bubble">Copied!</span>
                  </>
                ) : (
                  <svg
                    className="copy-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                )}
              </button>
            </div>

            <div className={`credential-row ${copiedField === 'password' ? 'pulse-highlight' : ''}`}>
              <div className="credential-info">
                <span className="credential-label">SANDBOX PASSWORD</span>
                <span className="credential-value" id="passVal">
                  demouser@isn
                </span>
              </div>
              <button
                className="copy-btn"
                onClick={() => handleCopy('demouser@isn', 'password')}
                title="Copy Password"
              >
                {copiedField === 'password' ? (
                  <>
                    <svg
                      className="check-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span className="tooltip-bubble">Copied!</span>
                  </>
                ) : (
                  <svg
                    className="copy-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <a
            href="https://www.isuccessnode.in/login"
            target="_blank"
            rel="noopener noreferrer"
            className="sandbox-login-btn"
          >
            Launch Exam Portal
            <span className="arrow-icon">→</span>
          </a>
        </div>

        <div className="demo-login-image"></div>
      </section>
    </div>
  );
}
