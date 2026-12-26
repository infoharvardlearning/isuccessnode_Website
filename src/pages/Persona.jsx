import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Persona() {
  useEffect(() => {
    document.title = 'Persona | ISUCCESSNODE';
  }, []);

  return (
    <>
      <section className="persona-hero">
        <p className="section-label-sm">Persona Initiative</p>
        <h1 className="persona-headline">
          Learn, and overcome<br />
          <span className="purple">the biggest challenges</span>
        </h1>
      </section>

      <div className="persona-dark-panel">
        <p className="persona-dark-title">
          <strong>Introducing</strong><br />
          the PERSONA — a unique initiative that identifies your learner type and crafts a personalized learning roadmap
          just for you.
        </p>
      </div>

      <section className="personas-section">
        <p className="section-label-sm">Who Are You?</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', letterSpacing: '-2px' }}>
          Find Your Persona
        </h2>
        <p className="section-sub" style={{ marginTop: '0.5rem' }}>
          Identify which learner type best describes you and discover the path designed specifically for your growth.
        </p>
        <div className="personas-grid">
          <div className="persona-card">
            <div className="persona-card-icon">🧭</div>
            <h3>The Career Switcher</h3>
            <p>
              You're ready for a new direction. Whether leaving a stagnant role or chasing a long-held passion, this
              persona equips you with the skills and confidence to make a successful transition.
            </p>
          </div>
          <div className="persona-card">
            <div className="persona-card-icon">📈</div>
            <h3>The Ambitious Professional</h3>
            <p>
              You already have momentum — now you want acceleration. This persona is for driven individuals looking to
              fast-track their promotions and leadership opportunities.
            </p>
          </div>
          <div className="persona-card">
            <div className="persona-card-icon">🚀</div>
            <h3>The Aspiring Entrepreneur</h3>
            <p>
              You have the idea; now you need the toolkit. From branding to business strategy, this persona gives you
              the practical skills to turn your vision into a thriving venture.
            </p>
          </div>
          <div className="persona-card">
            <div className="persona-card-icon">🎓</div>
            <h3>The Fresh Graduate</h3>
            <p>
              Just starting out and eager to stand out. This persona bridges the gap between academic knowledge and
              real-world workplace expectations to give you a competitive edge.
            </p>
          </div>
          <div className="persona-card">
            <div className="persona-card-icon">💡</div>
            <h3>The Self-Improver</h3>
            <p>
              You're not driven by external validation — you're driven by inner growth. This persona focuses on personal
              development, mindset mastery, and building the best version of yourself.
            </p>
          </div>
          <div className="persona-card">
            <div className="persona-card-icon">🌐</div>
            <h3>The Global Aspirant</h3>
            <p>
              Your goals extend beyond borders. This persona prepares you for international opportunities through
              globally recognized certifications and world-class skill development.
            </p>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <p className="section-label-sm">How It Works</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', letterSpacing: '-2px' }}>
          Your 5-Step Journey
        </h2>
        <div className="journey-steps">
          <div className="journey-step">
            <div className="journey-step-num">01</div>
            <div>
              <h3>Persona Assessment</h3>
              <p>
                Complete our proprietary Persona Assessment — a short, powerful diagnostic that identifies your learner
                type, personal strengths, professional goals, and unique learning style.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <div className="journey-step-num">02</div>
            <div>
              <h3>Personalized Roadmap</h3>
              <p>
                Based on your Persona results, our expert counselors design a customized learning roadmap — selecting
                the right courses in the right sequence to maximize your progress.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <div className="journey-step-num">03</div>
            <div>
              <h3>Dedicated Counselor Matching</h3>
              <p>
                You're matched with a certified counselor who specializes in your Persona type. They guide every step of
                your journey — from enrollment to certification.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <div className="journey-step-num">04</div>
            <div>
              <h3>Skill Building &amp; Certification</h3>
              <p>
                Engage with your personalized curriculum through live sessions, recorded modules, and practical
                exercises. Complete assessments and earn internationally recognized certifications.
              </p>
            </div>
          </div>
          <div className="journey-step">
            <div className="journey-step-num">05</div>
            <div>
              <h3>Ongoing Growth &amp; Community</h3>
              <p>
                Your journey doesn't end at certification. Join our alumni community, access advanced programs, and
                continue growing with ongoing resources, workshops, and networking events.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 6%', background: 'linear-gradient(160deg,#e8e4f8 0%,#d4d0f4 100%)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem,3.5vw,3rem)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '1rem' }}>
          Ready to discover your Persona?
        </h2>
        <p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>
          Take the first step towards your personalized learning journey today.
        </p>
        <Link to="/contact" className="hero-btn" style={{ display: 'inline-flex' }}>
          Get Started <span className="arrow">→</span>
        </Link>
      </section>
    </>
  );
}
