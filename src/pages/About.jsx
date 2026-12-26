import React, { useEffect } from 'react';
import Newsletter from '../components/Newsletter';

export default function About() {
  useEffect(() => {
    document.title = 'About Us | ISUCCESSNODE';
  }, []);

  return (
    <>
      <section className="about-hero">
        <p className="section-label-sm">Who We Are</p>
        <h1 className="page-hero-h1">About Us</h1>
        <p className="page-hero-sub">
          At I-SUCCESSNODE (OPC) Pvt Ltd, we believe that personal and professional growth should be accessible to
          everyone, anywhere, at any time.
        </p>
      </section>

      <section className="about-photo-section">
        <div className="about-img">
          <img src="/images/about_photo.png" alt="Achievement Award ceremony" />
        </div>
        <div>
          <p className="section-label-sm">Our Mission</p>
          <h2
            className="section-h2"
            style={{ fontSize: 'clamp(2rem,3.5vw,3.5rem)', letterSpacing: '-2px', marginBottom: '1.5rem' }}
          >
            Who We Are
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--gray)', lineHeight: '1.8', marginBottom: '1rem' }}>
            At I-SUCCESSNODE (OPC) Pvt Ltd, we believe that personal and professional growth should be accessible to
            everyone, anywhere, at any time. Our mission is to empower individuals to unlock their full potential
            through flexible, high-quality learning experiences tailored to their unique goals.
          </p>
          <p style={{ fontSize: '1rem', color: 'var(--gray)', lineHeight: '1.8' }}>
            We provide a dynamic learning ecosystem where learners can identify their strengths, develop new skills, and
            confidently navigate their personal and professional journeys. From working professionals looking to upgrade
            their skills to aspirants seeking self-improvement, our programs are designed to meet diverse needs.
          </p>
        </div>
      </section>

      <section className="promises-section">
        <p className="section-label-sm">Why Choose Us</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', letterSpacing: '-2px' }}>
          Our Promises
        </h2>
        <div className="promises-grid">
          <div className="promise-card">
            <div className="promise-num">01 /</div>
            <h3>Globally Aligned Curriculum</h3>
            <p>
              Our courses are designed and benchmarked against global standards to ensure every learner gains skills
              that are recognized and valued worldwide by employers and institutions.
            </p>
          </div>
          <div className="promise-card">
            <div className="promise-num">02 /</div>
            <h3>Personalized Learning Journey</h3>
            <p>
              Through our unique Persona initiative, we identify your specific learner type and tailor your entire
              educational roadmap to match your individual strengths, challenges, and aspirations.
            </p>
          </div>
          <div className="promise-card">
            <div className="promise-num">03 /</div>
            <h3>Expert-Led Instruction</h3>
            <p>
              Every course is crafted and delivered by certified industry professionals and subject matter experts who
              bring real-world experience and practical insights into every learning session.
            </p>
          </div>
          <div className="promise-card">
            <div className="promise-num">04 /</div>
            <h3>Dedicated Counselor Support</h3>
            <p>
              You're never alone in your journey. Our certified counselors provide continuous guidance, motivation, and
              academic support to help you overcome challenges and stay on track.
            </p>
          </div>
          <div className="promise-card">
            <div className="promise-num">05 /</div>
            <h3>Recognized Certifications</h3>
            <p>
              Our certificates are recognized by leading institutions including MoE India, Harvard, and Oxford, giving
              our learners a competitive edge in the global job market.
            </p>
          </div>
          <div className="promise-card">
            <div className="promise-num">06 /</div>
            <h3>Flexible Online Learning</h3>
            <p>
              Study at your own pace, from anywhere in the world. Our fully online platform gives you access to all course
              materials, live sessions, and resources 24/7.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <p className="section-label-sm">Our Foundation</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', letterSpacing: '-2px' }}>
          Core Values
        </h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🌟</div>
            <h3>Excellence</h3>
            <p>
              We pursue the highest standards in everything we do — from content quality to learner experience to
              certification standards.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Accessibility</h3>
            <p>
              We believe world-class education should be accessible to all — regardless of location, background, or
              prior experience.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🚀</div>
            <h3>Innovation</h3>
            <p>
              We continuously evolve our programs, platforms, and pedagogy to stay ahead of industry trends and
              learner needs.
            </p>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
