import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ text: '', isError: false });

  useEffect(() => {
    document.title = 'Contact | ISUCCESSNODE';
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg({ text: '', isError: false });

    const payload = {
      access_key: '751bb031-31ee-44f1-af57-9e1731da45da',
      'First Name': formData.firstName,
      'Last Name': formData.lastName,
      Email: formData.email,
      'Phone Number': formData.phone,
      'Course of Interest': formData.course,
      Message: formData.message
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const res = await response.json();
      if (response.status === 200) {
        setStatusMsg({
          text: 'Thank you! Your enrollment request has been submitted successfully.',
          isError: false
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          course: '',
          message: ''
        });
      } else {
        setStatusMsg({
          text: res.message || 'Something went wrong. Please try again.',
          isError: true
        });
      }
    } catch (err) {
      console.error(err);
      setStatusMsg({
        text: 'An error occurred. Please check your connection and try again.',
        isError: true
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="contact-hero">
        <p className="section-label-sm">Get In Touch</p>
        <h1 className="page-hero-h1">Contact Us</h1>
        <p className="page-hero-sub">
          Ready to start your learning journey? Enroll today or reach out with any questions — our team is here to help.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <h2>Reach Out Anytime</h2>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div className="contact-item-text">
              <h4>Our Office</h4>
              <p>
                2nd Floor, Riverfront House, Behind H.K Arts college, Between Gandhi &, Nehru Brg, Ahmedabad, Gujarat
                380009
              </p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-item-text">
              <h4>Email Us</h4>
              <a href="mailto:support@isuccessnode.com">support@isuccessnode.com</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div className="contact-item-text">
              <h4>Call Us</h4>
              <p>+91-7969575262</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">🕐</div>
            <div className="contact-item-text">
              <h4>Business Hours</h4>
              <p>Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
            </div>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <p
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--gray-light)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '1rem'
              }}
            >
              Quick Links
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>
                <Link to="/courses" style={{ fontSize: '0.85rem', color: 'var(--blue)', fontWeight: 600 }}>
                  → View All Courses
                </Link>
              </li>
              <li>
                <Link to="/about" style={{ fontSize: '0.85rem', color: 'var(--blue)', fontWeight: 600 }}>
                  → About I-SUCCESSNODE
                </Link>
              </li>
              <li>
                <Link to="/persona" style={{ fontSize: '0.85rem', color: 'var(--blue)', fontWeight: 600 }}>
                  → Find My Persona
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="contact-form-box">
          <h3>Enrollment Form</h3>
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Course of Interest *</label>
              <input
                type="text"
                name="course"
                placeholder="e.g. Adaptive Leadership Training"
                value={formData.course}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Message / Additional Questions</label>
              <textarea
                name="message"
                placeholder="Tell us about your goals, current experience, or any questions..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="form-submit" id="submitBtn" disabled={submitting}>
              {submitting ? 'Sending Request...' : 'Submit Enrollment Request →'}
            </button>
            {statusMsg.text && (
              <div
                className="success-msg"
                style={{
                  display: 'block',
                  background: statusMsg.isError ? '#ffebee' : '#e8f5e9',
                  borderColor: statusMsg.isError ? '#f44336' : '#4caf50',
                  color: statusMsg.isError ? '#c62828' : '#2e7d32'
                }}
              >
                {statusMsg.text}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
