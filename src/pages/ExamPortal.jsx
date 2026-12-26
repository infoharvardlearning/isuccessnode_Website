import React, { useState, useEffect } from 'react';

export default function ExamPortal() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    document.title = 'Exam Portal Login | ISUCCESSNODE';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('This is a mock login interface for the standalone local version.');
  };

  return (
    <div className="demo-login-page" style={{ paddingTop: '72px' }}>
      <section className="login-container">
        <img src="/images/logo.png" alt="Logo" className="login-logo" />
        <h1>Welcome Back</h1>
        <p>Sign in to access your Exam Portal</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>

        <a
          href="#"
          className="forgot-link"
          onClick={(e) => {
            e.preventDefault();
            alert('Please contact support@isuccessnode.com to reset your credentials.');
          }}
        >
          Forgot your password?
        </a>
      </section>
    </div>
  );
}
