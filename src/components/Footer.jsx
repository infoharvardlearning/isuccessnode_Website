import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <img
              src="/images/logo.png"
              alt="ISUCCESSNODE Logo"
              style={{ height: '40px', width: 'auto', filter: 'invert(1)' }}
            />
          </div>
          <p>
            Empowering individuals to unlock their full potential through flexible, high-quality learning experiences
            tailored to their unique goals.
          </p>
          <div className="footer-contact">
            <p>
              2nd Floor, Riverfront House, Behind H.K Arts college, Between Gandhi &, Nehru Brg, Ahmedabad, Gujarat 380009
            </p>
            <p style={{ marginTop: '0.5rem' }}>
              <a href="mailto:support@isuccessnode.com">support@isuccessnode.com</a>
            </p>
            <p>+91-7969575262</p>
          </div>
        </div>
        <div className="footer-col">
          <h4>Menu/</h4>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-conditions">Terms &amp; Conditions</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
            <li><Link to="/service-delivery">Service Delivery</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Info/</h4>
          <ul>
            <li><Link to="/sample-invoice">Sample Invoice</Link></li>
            <li><Link to="/sample-certificate">Sample Certificate</Link></li>
            <li>
              <a href="https://www.isuccessnode.in/login" target="_blank" rel="noopener noreferrer">
                Exam Portal
              </a>
            </li>
            <li><Link to="/demo-exam-portal">Demo Exam Portal</Link></li>
            <li><Link to="/feedback">Delivery &amp; Feedback</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Pages/</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/persona">Persona</Link></li>
            <li><Link to="/team">Our Team</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 All rights reserved by I-SUCCESSNODE (OPC)&nbsp;&nbsp;&nbsp;PRIVATE LIMITED.</p>
      </div>
    </footer>
  );
}
