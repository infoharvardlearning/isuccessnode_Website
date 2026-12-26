import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Team() {
  useEffect(() => {
    document.title = 'Our Team | ISUCCESSNODE';
  }, []);

  return (
    <>
      <section className="team-hero">
        <h1>
          Meet the Minds<br />
          Behind<br />
          iSuccessNode
        </h1>
        <p>
          At iSuccessNode, we believe that success begins with people. Our team brings together passionate leaders,
          educators, innovators, and strategists dedicated to transforming learning into lifelong achievement.
        </p>
      </section>

      <section className="team-section">
        <p className="section-label-sm">Leadership &amp; Core Team</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', letterSpacing: '-2px' }}>
          Our Team
        </h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#0f1e4d,#1a1aff)' }}>
              K
            </div>
            <div className="team-info">
              <div className="team-name">Krishna Sharma</div>
              <div className="team-role">Founder &amp; Director</div>
              <div className="team-bio">
                Founder and Director of I-SUCCESSNODE, Krishna leads the organization’s strategic vision, governance,
                and mission to make globally recognized professional education accessible to learners everywhere.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#1a1a3e,#3d5ad4)' }}>
              A
            </div>
            <div className="team-info">
              <div className="team-name">Anjali Sharma</div>
              <div className="team-role">CEO</div>
              <div className="team-bio">
                A visionary leader with 15+ years in corporate training and education, Anjali drives I-SUCCESSNODE’s
                executive operations and growth to democratize access to globally recognized professional education.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#2d6a4f,#52b788)' }}>
              R
            </div>
            <div className="team-info">
              <div className="team-name">Rahul Mehta</div>
              <div className="team-role">Chief Learning Officer</div>
              <div className="team-bio">
                A certified instructional designer and PMP professional, Rahul leads curriculum design ensuring every
                course meets international standards and delivers measurable outcomes.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#0f4c5c,#2a9d8f)' }}>
              J
            </div>
            <div className="team-info">
              <div className="team-name">Jaspreet Singh</div>
              <div className="team-role">Chief Financial Officer</div>
              <div className="team-bio">
                Jaspreet oversees financial strategy, budgeting, and governance at I-SUCCESSNODE, aligning resources with
                sustainable growth and the organization’s mission to expand access to high-quality professional education.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#7b2d8b,#c44bc4)' }}>
              P
            </div>
            <div className="team-info">
              <div className="team-name">Priya Nair</div>
              <div className="team-role">Head of Counseling &amp; Persona</div>
              <div className="team-bio">
                A licensed counseling psychologist, Priya developed the Persona initiative and leads our team of
                dedicated counselors who guide every learner's personalized journey.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#c62828,#ef5350)' }}>
              K
            </div>
            <div className="team-info">
              <div className="team-name">Kiran Gupta</div>
              <div className="team-role">Director of Technology</div>
              <div className="team-bio">
                With a background in EdTech and software engineering, Kiran builds and maintains the digital platform
                that powers seamless, scalable learning for thousands of students.
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-avatar" style={{ background: 'linear-gradient(135deg,#e65100,#ff9800)' }}>
              S
            </div>
            <div className="team-info">
              <div className="team-name">Sanjay Verma</div>
              <div className="team-role">Head of Corporate Partnerships</div>
              <div className="team-bio">
                Sanjay manages our global institutional relationships including MoE India, Harvard, Oxford, and PMI
                University, ensuring our certifications carry real-world weight.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-section">
        <h2>Join Our Team</h2>
        <p>
          We're always looking for passionate educators, counselors, and innovators who want to make a difference in
          people's lives through transformative learning.
        </p>
        <Link to="/contact" className="hero-btn" style={{ display: 'inline-flex' }}>
          Apply Now <span className="arrow">→</span>
        </Link>
      </section>
    </>
  );
}
