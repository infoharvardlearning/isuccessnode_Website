import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';

export default function Home() {
  useEffect(() => {
    document.title = 'Home | ISUCCESSNODE';
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-h1">
            Learn, Qualify, and<br />
            Get Certified —<br />
            Anytime.<br />
            Anywhere.
          </h1>
        </div>

        <div className="hero-bottom">
          <p className="hero-desc">
            At SUCESSNODE Education, we empower professionals through globally aligned courses designed to enhance skills,
            build expertise, and prepare for international recognition.
          </p>
          <div>
            <Link to="/courses" className="hero-btn">
              Explore Full Courses <span className="arrow">→</span>
            </Link>
          </div>
          <div></div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section">
        <div className="about-img">
          <img src="/images/about_photo.png" alt="Achievement Award ceremony" />
        </div>
        <div className="about-text">
          <p className="about-label">About Us</p>
          <h2 className="about-title">About Us</h2>
          <p>
            At I-SUCCESSNODE (OPC) Pvt Ltd, we believe that personal and professional growth should be accessible to
            everyone, anywhere, at any time. Our mission is to empower individuals to unlock their full potential through
            flexible, high-quality learning experiences tailored to their unique goals.
          </p>
          <p>
            We provide a dynamic learning ecosystem where learners can identify their strengths, develop new skills, and
            confidently navigate their personal and professional journeys. From working professionals looking to upgrade
            their skills to aspirants seeking self-improvement, our programs are designed to meet diverse needs.
          </p>
          <Link to="/about" className="btn-black">
            Learn More
          </Link>
        </div>
      </section>

      {/* WORKSHOPS */}
      <section className="workshops-section">
        <div className="workshops-header">
          <div>
            <p className="section-label-sm">1/ Choose your</p>
            <h2 className="section-h2">Workshops</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <p className="section-sub">
              Learn practical, industry-relevant skills through online courses designed for global professionals.
            </p>
          </div>
        </div>
        <div className="workshops-grid">
          <div className="workshop-card">
            <p className="workshop-card-title">Self-Confidence Building Training</p>
            <p>
              This program helps participants build confidence and overcome self-doubt through positive psychology,
              practical tools, and guided self-reflection.
            </p>
            <div className="workshop-card-illus">
              <img src="/images/illus_confidence.png" alt="Confidence illustration" />
            </div>
            <span className="workshop-level">Beginner</span>
          </div>
          <div className="workshop-card">
            <p className="workshop-card-title">AI Productivity Power-Up</p>
            <p>
              Automate your tedious tasks and save hours. Use AI as your personal assistant to work smarter and multiply
              your daily output.
            </p>
            <div className="workshop-card-illus">
              <img src="/images/illus_ai.png" alt="AI illustration" />
            </div>
            <span className="workshop-level">Intermediate</span>
          </div>
          <div className="workshop-card">
            <p className="workshop-card-title">Adaptive Leadership Training</p>
            <p>
              This leadership program teaches participants to lead with adaptability, resilience, and innovation, using
              frameworks and strategies that inspire confidence and foster team collaboration.
            </p>
            <div className="workshop-card-illus">
              <img src="/images/illus_leadership.png" alt="Leadership illustration" />
            </div>
            <span className="workshop-level">Beginner</span>
          </div>
        </div>
        <Link to="/courses" className="explore-btn">
          Explore All Workshops <span className="arrow">→</span>
        </Link>
      </section>

      {/* MOST IN-DEMAND COURSES */}
      <section className="courses-section">
        <div className="courses-header">
          <div>
            <p className="section-label-sm">2/ Get Inspired by</p>
            <h2 className="section-h2">
              Most in-demand<br />Courses
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <p className="section-sub">
              These leading courses in different industry will help you to improve your skill set. Choose from the
              multiple options that are specifically designed for your requirement.
            </p>
          </div>
        </div>
        <div className="courses-list">
          <div className="course-row">
            <div className="course-num">01</div>
            <div className="course-info">
              <h3>AI Productivity Power-Up</h3>
              <p>
                Automate your tedious tasks and save hours. Use AI as your personal assistant to work smarter and
                multiply your daily output.
              </p>
            </div>
          </div>
          <div className="course-row">
            <div className="course-num">02</div>
            <div className="course-info">
              <h3>Resilience Coach Training</h3>
              <p>
                Master the science of human endurance. Get certified to teach clients the practical strategies for
                building mental toughness and sustainable resilience.
              </p>
            </div>
          </div>
          <div className="course-row">
            <div className="course-num">03</div>
            <div className="course-info">
              <h3>Mindset Mastery Training</h3>
              <p>
                Gain the mental clarity and emotional resilience to thrive. Master the specific strategies required to
                take full control of your mindset and unlock your true potential.
              </p>
            </div>
          </div>
          <div className="course-row">
            <div className="course-num">04</div>
            <div className="course-info">
              <h3>Personal Branding Strategist Training</h3>
              <p>
                The complete training to become a certified Personal Branding Strategist. Learn to craft compelling
                narratives and position clients as industry leaders.
              </p>
            </div>
          </div>
          <div className="course-row">
            <div className="course-num">05</div>
            <div className="course-info">
              <h3>The Everyday AI Toolkit</h3>
              <p>
                Master the must-have AI tools for maximum efficiency. Build your AI Productivity Toolkit to streamline
                emails, planning, and all your daily to-dos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GO FIGURES */}
      <section className="figures-section">
        <h2 className="figures-title">Go Figures</h2>
        <div className="figures-bubbles">
          <span className="figures-deco" style={{ left: '8%', top: '30%' }}>✦</span>
          <span className="figures-deco" style={{ left: '14%', top: '55%' }}>✳</span>
          <span className="figures-deco" style={{ right: '12%', top: '35%' }}>✦</span>
          <div className="figure-bubble">
            <span className="figure-num">4</span>
            <span className="figure-lbl">Cities</span>
          </div>
          <div className="figure-bubble" style={{ background: 'rgba(200,200,230,0.6)' }}>
            <span className="figure-num">15000+</span>
            <span className="figure-lbl">Customers</span>
          </div>
          <div className="figure-bubble" style={{ background: 'rgba(200,190,240,0.5)' }}>
            <span className="figure-num">96%</span>
            <span className="figure-lbl">Satisfaction</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <p className="section-label-sm">Our Testimonials Are</p>
          <h2 className="section-h2" style={{ fontSize: 'clamp(2.5rem,4vw,4rem)', letterSpacing: '-2px' }}>
            Here to Tell
          </h2>
          <p className="section-sub">See what our learners said about their experience with ISUCCESSNODE.</p>
        </div>
        <div className="testimonials-grid">
          <div className="testi-card">
            <p className="testi-quote">
              "ISUCCESSNODE completely changed the way I approach my daily work. The AI Productivity Power-Up program introduced me to practical AI tools that I now use every day. I’m more organized, efficient, and confident in managing my workload."
            </p>
            <div className="testi-author">
              <div className="testi-avatar">R</div>
              <div>
                <div className="testi-name">Riya Sharma</div>
                <div className="testi-role">Operations Director</div>
              </div>
            </div>
          </div>
          <div className="testi-card">
            <p className="testi-quote">
              "As an independent consultant, I wanted to build a stronger and more recognizable professional identity. The Personal Branding Strategist program gave me a clear framework for positioning my skills and communicating my value with confidence."
            </p>
            <div className="testi-author">
              <div className="testi-avatar">R</div>
              <div>
                <div className="testi-name">Rahul Mehta</div>
                <div className="testi-role">Freelance Consultant</div>
              </div>
            </div>
          </div>
          <div className="testi-card">
            <p className="testi-quote">
              "The guidance and learner support were excellent throughout the program. The Mindset Mastery course helped me develop a more positive and structured approach to challenges. I feel much more confident in making decisions and moving forward."
            </p>
            <div className="testi-author">
              <div className="testi-avatar">P</div>
              <div>
                <div className="testi-name">Priya Nair</div>
                <div className="testi-role">Small Business Owner</div>
              </div>
            </div>
          </div>
          <div className="testi-card">
            <p className="testi-quote">
              "The Adaptive Leadership program was highly practical and relevant to my role as a team leader. The concepts were easy to apply in real workplace situations, and the training helped me improve the way I communicate, delegate, and lead my team."
            </p>
            <div className="testi-author">
              <div className="testi-avatar">A</div>
              <div>
                <div className="testi-name">Amit Verma</div>
                <div className="testi-role">Senior Team Lead</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* WHAT WILL YOU GET */}
      <section className="features-section">
        <p className="section-label-sm">05/ What will</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(2rem,3.5vw,3.5rem)', letterSpacing: '-2px' }}>
          Global Learning
        </h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Global Learning</h3>
            <p>Courses designed for a worldwide audience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Fully Online Courses</h3>
            <p>Study anytime, anywhere.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Industry-Relevant Skills</h3>
            <p>Learn skills that employers value.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Dedicated Counselor Support</h3>
            <p>Guidance whenever you need it.</p>
          </div>
        </div>
      </section>

      {/* STUDENTS TICKER */}
      <section className="students-section">
        <div className="students-header">
          <p className="section-label-sm">06/ Their Success, Our Success</p>
          <h2 className="section-h2" style={{ fontSize: 'clamp(2rem,3.5vw,3rem)', letterSpacing: '-2px' }}>
            Our Achievers
          </h2>
        </div>
        <div className="ticker-wrap">
          <div className="ticker-track">
            <div className="student-chip">
              <div className="chip-avatar">M</div>
              <div>
                <div className="chip-name">Mukul Yadav</div>
                <div className="chip-cert">PSC || CECMC || PMP</div>
                <div className="chip-score">87%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">R</div>
              <div>
                <div className="chip-name">Rabiul Ansari</div>
                <div className="chip-cert">AFMC || TAMP || LSSBB</div>
                <div className="chip-score">81%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">P</div>
              <div>
                <div className="chip-name">Piyush Tiwari</div>
                <div className="chip-cert">CRE || RSE || CIS</div>
                <div className="chip-score">90%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">M</div>
              <div>
                <div className="chip-name">MD Yasin Khan</div>
                <div className="chip-cert">SMSC || PPCMC || CML</div>
                <div className="chip-score">82%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">S</div>
              <div>
                <div className="chip-name">Suresh Manna</div>
                <div className="chip-cert">FMPC || TQMC || LCPI</div>
                <div className="chip-score">85%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">A</div>
              <div>
                <div className="chip-name">Ayushi Singh</div>
                <div className="chip-cert">CSRC || CFM || PLRM || PMP</div>
                <div className="chip-score">92%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">V</div>
              <div>
                <div className="chip-name">Vidhan Sukla</div>
                <div className="chip-cert">ESDA || PDMP || BEMMC</div>
                <div className="chip-score">85%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">S</div>
              <div>
                <div className="chip-name">Shilpa Saw</div>
                <div className="chip-cert">CQS || BIMQS || PCC</div>
                <div className="chip-score">83%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">N</div>
              <div>
                <div className="chip-name">Nikhil Kumar</div>
                <div className="chip-cert">EPEM || PMP || APL</div>
                <div className="chip-score">92%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">D</div>
              <div>
                <div className="chip-name">Dipa Sen</div>
                <div className="chip-cert">CBCM || PPSP || ODC</div>
                <div className="chip-score">93%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">S</div>
              <div>
                <div className="chip-name">Sneha Ray</div>
                <div className="chip-cert">PGMP || ISQCC || CAC</div>
                <div className="chip-score">90%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">A</div>
              <div>
                <div className="chip-name">Aman Patel</div>
                <div className="chip-cert">SSMM || DMP || CRM</div>
                <div className="chip-score">90%</div>
              </div>
            </div>
            {/* Duplicates for smooth marquee loop */}
            <div className="student-chip">
              <div className="chip-avatar">M</div>
              <div>
                <div className="chip-name">Mukul Yadav</div>
                <div className="chip-cert">PSC || CECMC || PMP</div>
                <div className="chip-score">87%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">R</div>
              <div>
                <div className="chip-name">Rabiul Ansari</div>
                <div className="chip-cert">AFMC || TAMP || LSSBB</div>
                <div className="chip-score">81%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">P</div>
              <div>
                <div className="chip-name">Piyush Tiwari</div>
                <div className="chip-cert">CRE || RSE || CIS</div>
                <div className="chip-score">90%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">M</div>
              <div>
                <div className="chip-name">MD Yasin Khan</div>
                <div className="chip-cert">SMSC || PPCMC || CML</div>
                <div className="chip-score">82%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">S</div>
              <div>
                <div className="chip-name">Suresh Manna</div>
                <div className="chip-cert">FMPC || TQMC || LCPI</div>
                <div className="chip-score">85%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">A</div>
              <div>
                <div className="chip-name">Ayushi Singh</div>
                <div className="chip-cert">CSRC || CFM || PLRM || PMP</div>
                <div className="chip-score">92%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">N</div>
              <div>
                <div className="chip-name">Nikhil Kumar</div>
                <div className="chip-cert">EPEM || PMP || APL</div>
                <div className="chip-score">92%</div>
              </div>
            </div>
            <div className="student-chip">
              <div className="chip-avatar">D</div>
              <div>
                <div className="chip-name">Dipa Sen</div>
                <div className="chip-cert">CBCM || PPSP || ODC</div>
                <div className="chip-score">93%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <Newsletter />
    </>
  );
}
