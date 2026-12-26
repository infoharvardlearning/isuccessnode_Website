import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import coursesData, { courseDetailMap, getCourseDuration, getCourseImage } from '../data/coursesData.js';
import { courseImages } from '../data/courseImages.js';
import { useCart } from '../context/CartContext';

export default function CourseDetail() {
  const params = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, setIsCartOpen } = useCart();

  const rawId = params.courseId || '';
  const cleanId = rawId.replace(/\.html$/, '');

  const [activeTab, setActiveTab] = useState('overview');
  const [openFaq, setOpenFaq] = useState(null);
  const [showAllModules, setShowAllModules] = useState(false);



  const currentIndex = useMemo(() => {
    return coursesData.findIndex(
      (c) => c.id === cleanId || c.file === rawId || c.file === `${cleanId}.html`
    );
  }, [cleanId, rawId]);

  const course = useMemo(() => {
    let result = null;
    if (currentIndex !== -1) {
      const base = coursesData[currentIndex];
      const detail = courseDetailMap[cleanId] || {};
      result = { ...base, ...detail };
    } else if (courseDetailMap && courseDetailMap[cleanId]) {
      result = {
        id: cleanId,
        ...courseDetailMap[cleanId]
      };
    }
    if (result && !result.image) {
      result.image = courseImages[cleanId] || courseImages[result.id] || courseImages[result.title] || '/images/about_photo.png';
    }
    return result;
  }, [currentIndex, cleanId]);

  useEffect(() => {
    if (course) {
      document.title = `${course.title} | Professional Certification | ISUCCESSNODE`;
      window.scrollTo(0, 0);
    }
  }, [course]);

  if (!course) {
    return (
      <section className="policy-container" style={{ textAlign: 'center', margin: '12rem auto', minHeight: '50vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#0f172a' }}>Course Not Found</h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>
          The requested certification course could not be located in our active catalog.
        </p>
        <Link to="/courses" className="btn-card-details" style={{ display: 'inline-flex', padding: '0.8rem 1.8rem' }}>
          ← Back to Catalog
        </Link>
      </section>
    );
  }

  const inCart = isInCart(course.id);
  const duration = course.duration || getCourseDuration(cleanId) || '20 Days (Self-Paced)';
  const subtitle = course.subtitle || course.desc_short || `Advance your leadership, theoretical models, and practical competencies in ${course.title}.`;
  const categoryName = course.category || 'Business & Management';

  // Calculate pricing numbers
  const numericPrice = course.numericPrice || 25000;

  // Title formatting: highlight the last word with gradient text (matching "Training" in Image 2)
  const titleWords = (course.title || '').split(' ');
  const lastWord = titleWords.pop() || '';
  const firstWords = titleWords.join(' ');

  // Learning Areas
  const learningAreas = (course.learningAreas && course.learningAreas.length > 0)
    ? course.learningAreas
    : [
        'Mastering professional business etiquette and corporate standards',
        'Advanced problem-solving and strategic decision-making in teams',
        'Improving customer service and client relationship management',
        'Sales skill frameworks, negotiating and closing techniques',
        'Developing long-term career adaptability',
        'Building leadership presence and communication skills'
      ];

  // Learning icons matching Image 2
  const learningIcons = [
    { icon: '🚀', bg: '#4f46e5' },
    { icon: '🛡️', bg: '#0284c7' },
    { icon: '💬', bg: '#059669' },
    { icon: '📈', bg: '#ea580c' },
    { icon: '💼', bg: '#db2777' },
    { icon: '🌐', bg: '#7c3aed' }
  ];

  // Course Objectives (Milestones 01-05)
  const objectives = (course.objectives && course.objectives.length > 0)
    ? course.objectives.slice(0, 5)
    : [
        'Communicate with impeccable professional business etiquette',
        'Resolve complex team and operational bottlenecks using logical frameworks',
        'Deliver outstanding customer experiences that drive repeat loyalty',
        'Structure persuasive arguments to close sales and secure contracts',
        'Construct a strategic, long-term personal plan for career progression'
      ];

  // Who Should Enroll
  const targetAudience = (course.targetAudience && course.targetAudience.length > 0)
    ? course.targetAudience
    : [
        'Mid-level Professionals',
        'Aspiring Leaders',
        'Career Transitioners',
        'Fresh Graduates',
        'Independent Professionals',
        'Anyone Seeking Career Growth'
      ];

  const audienceAvatars = ['👤', '👨‍💼', '🔄', '🎓', '💼', '🚀'];

  // Key Topics
  const keyTopics = (course.keyTopics && course.keyTopics.length > 0)
    ? course.keyTopics
    : [
        'Business Etiquette',
        'Confidence Building',
        'Personal Branding',
        'Leadership Mindset',
        'Communication Skills',
        'Goal Setting',
        'Stress Management',
        'Career Planning',
        'Interview Preparation',
        'Workplace Success'
      ];

  // Modules for Curriculum (5 structured modules matching Image 2)
  const modulesList = [
    {
      num: 1,
      title: 'Introduction to Foundations',
      icon: '💡',
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      points: [
        'Understanding core competencies & mindset',
        'Identifying self-limiting beliefs & roadblocks',
        'Setting personal career development goals'
      ],
      lectures: 3,
      hours: '1.5 Hours'
    },
    {
      num: 2,
      title: 'Mindset & Personal Growth',
      icon: '🧠',
      iconBg: '#e0f2fe',
      iconColor: '#0284c7',
      points: [
        'Growth mindset frameworks & models',
        'Overcoming fear, doubt and workplace resistance',
        'Building daily high-performance positive habits'
      ],
      lectures: 4,
      hours: '2 Hours'
    },
    {
      num: 3,
      title: 'Communication Skills',
      icon: '💬',
      iconBg: '#dcfce7',
      iconColor: '#16a34a',
      points: [
        'Speaking with clarity and assertiveness',
        'Active listening in corporate discussions',
        'Professional body language & presentation poise'
      ],
      lectures: 5,
      hours: '2.5 Hours'
    },
    {
      num: 4,
      title: 'Leadership & Execution',
      icon: '👥',
      iconBg: '#ede9fe',
      iconColor: '#6366f1',
      points: [
        'Influencing, motivating and mentoring peers',
        'Fast decision making in ambiguous situations',
        'Cross-functional team collaboration dynamics'
      ],
      lectures: 4,
      hours: '2 Hours'
    },
    {
      num: 5,
      title: 'Career Advancement',
      icon: '🚀',
      iconBg: '#ffe4e6',
      iconColor: '#e11d48',
      points: [
        'Setting measurable long-term career roadmaps',
        'Personal branding & executive positioning',
        'Professional interview & promotion strategies'
      ],
      lectures: 4,
      hours: '2 Hours'
    }
  ];

  // FAQs
  const faqItems = [
    {
      q: 'How do I access the course materials after registration?',
      a: 'Immediately upon successful enrollment and fee confirmation, your course credentials and downloadable PDF study guides will be sent directly to your registered email address.'
    },
    {
      q: 'Is this program self-paced or live?',
      a: 'All sessions are 100% self-paced with pre-recorded high-definition video modules, allowing you to learn according to your own personal or professional schedule.'
    },
    {
      q: 'Will I receive a verified certificate upon completion?',
      a: 'Yes, after submitting the self-paced online evaluation assessment, an industry-recognized digital certificate with a verifiable credential ID will be issued.'
    },
    {
      q: 'What kind of support is available if I have questions?',
      a: 'Our dedicated student support desk is available via email and WhatsApp assistance to help you with portal navigation, assessment submissions, and verification inquiries.'
    }
  ];

  const handleCartClick = () => {
    if (inCart) {
      setIsCartOpen(true);
    } else {
      addToCart(course);
    }
  };

  const handleBuyNow = () => {
    if (!inCart) {
      addToCart(course);
    }
    navigate('/checkout');
  };

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -140;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="cd-page-wrapper">
      {/* ── HERO BANNER (MATCHING REFERENCE IMAGE 2) ── */}
      <section className="cd-hero-banner">
        <div className="cd-hero-container">
          {/* Left Column */}
          <div className="cd-hero-left">
            {/* Breadcrumb Navigation */}
            <nav className="cd-breadcrumbs-row" aria-label="Breadcrumb">
              <Link to="/" className="cd-breadcrumb-link">Home</Link>
              <span className="cd-breadcrumb-sep">&gt;</span>
              <Link to="/courses" className="cd-breadcrumb-link">Courses</Link>
              <span className="cd-breadcrumb-sep">&gt;</span>
              <span className="cd-breadcrumb-link">{categoryName}</span>
              <span className="cd-breadcrumb-sep">&gt;</span>
              <span className="cd-breadcrumb-curr">{course.title}</span>
            </nav>

            {/* Badges Row */}
            <div className="cd-badges-row">
              <span className="cd-cat-pill">{categoryName}</span>
              <span className="cd-bestseller-pill">★ Best Seller</span>
            </div>

            {/* Mobile Hero Media Preview */}
            <div className="cd-hero-mobile-image">
              <img
                src={getCourseImage(course.image)}
                alt={course.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/about_photo.png';
                }}
              />
            </div>

            {/* Main Title with Accent Word */}
            <h1 className="cd-hero-title">
              {firstWords} <span className="cd-title-accent">{lastWord}</span>
            </h1>

            {/* Subtitle */}
            <p className="cd-hero-sub">{subtitle}</p>

            {/* Cursive Quote Accent */}
            <div className="cd-quote-banner">
              "Build Your Confidence Create Your Opportunities"
            </div>

            {/* 4 Quick Info Pills */}
            <div className="cd-hero-pills-row">
              <div className="cd-info-pill">
                <span className="cd-pill-icon">📅</span>
                <span>{duration}</span>
              </div>
              <div className="cd-info-pill">
                <span className="cd-pill-icon">📖</span>
                <span>12 Modules</span>
              </div>
              <div className="cd-info-pill">
                <span className="cd-pill-icon">📊</span>
                <span>{course.difficulty || course.tag || 'Beginner to Advanced'}</span>
              </div>
              <div className="cd-info-pill">
                <span className="cd-pill-icon">📜</span>
                <span>Certificate Included</span>
              </div>
            </div>
          </div>

          {/* Right Floating / Sticky Pricing Card */}
          <div className="cd-pricing-card-wrap">
            <div className="cd-pricing-card">
              {/* Course Media Preview Banner */}
              <div className="cd-pricing-media-banner">
                <img
                  src={getCourseImage(course.image)}
                  alt={course.title}
                  className="cd-pricing-preview-img"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/about_photo.png';
                  }}
                />
                <div className="cd-media-badge-tag">
                  <span>🎓</span>
                  <span>Certified Program</span>
                </div>
              </div>

              {/* Fee Section */}
              <div className="cd-fee-section">
                <span className="cd-fee-label">Program Fee</span>
                <div className="cd-fee-digits-row">
                  <span className="cd-price-main">
                    {course.price || `₹ ${numericPrice.toLocaleString('en-IN')}`}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="cd-actions-stack">
                <button
                  type="button"
                  className="cd-btn-enroll"
                  onClick={handleBuyNow}
                >
                  ENROLL NOW &rarr;
                </button>

                <button
                  type="button"
                  className={`cd-btn-cart ${inCart ? 'in-cart' : ''}`}
                  onClick={handleCartClick}
                >
                  <span>🛒</span>
                  <span>{inCart ? 'IN CART (CLICK TO VIEW)' : 'ADD TO CART'}</span>
                </button>
              </div>

              {/* 4 Micro Feature Icons */}
              <div className="cd-features-row">
                <div className="cd-micro-feature">
                  <div className="cd-micro-icon-wrap micro-icon-blue">💻</div>
                  <span className="cd-micro-text">100% Online Access</span>
                </div>

                <div className="cd-micro-feature">
                  <div className="cd-micro-icon-wrap micro-icon-green">♾️</div>
                  <span className="cd-micro-text">Lifetime Access</span>
                </div>

                <div className="cd-micro-feature">
                  <div className="cd-micro-icon-wrap micro-icon-purple">📜</div>
                  <span className="cd-micro-text">Certificate Included</span>
                </div>

                <div className="cd-micro-feature">
                  <div className="cd-micro-icon-wrap micro-icon-rose">🎧</div>
                  <span className="cd-micro-text">Dedicated Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STICKY TABS SUB-HEADER ── */}
      <nav className="cd-sticky-tabs-nav" aria-label="Course section navigation">
        <div className="cd-tabs-container">
          {[
            { id: 'overview', label: 'Overview', icon: '📋' },
            { id: 'curriculum', label: 'Curriculum', icon: '📖' },
            { id: 'learning-outcomes', label: 'Learning Outcomes', icon: '🎯' },
            { id: 'key-topics', label: 'Key Topics', icon: '📚' },
            { id: 'who-should-enroll', label: 'Who Should Enroll', icon: '👥' },
            { id: 'faqs', label: 'FAQs', icon: '❓' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`cd-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => scrollToSection(tab.id)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* ── MAIN CONTENT (TWO-COLUMN BODY) ── */}
      <section className="cd-main-section">
        <div className="cd-body-layout">
          {/* ── LEFT CONTENT COLUMN ── */}
          <div className="cd-left-content">
            {/* 1. About This Course */}
            <article id="overview" className="cd-content-card">
              <h2 className="cd-card-heading">About This Course</h2>

              {course.paragraphs && course.paragraphs.length > 0 ? (
                course.paragraphs.map((p, idx) => (
                  <p key={idx} className="cd-para-text">{p}</p>
                ))
              ) : (
                <p className="cd-para-text">
                  The {course.title} is a high-impact, transformative development program designed to fast-track
                  your career growth and ensure global employability. Through scenario-based training, candidates learn
                  how to handle tough business scenarios, deliver exceptional professional outcomes, and negotiate win-win solutions.
                </p>
              )}

              {/* 4 Feature Highlight Cards */}
              <div className="cd-about-features-grid">
                <div className="cd-about-feature-box">
                  <div className="cd-af-icon stat-icon-purple">🚀</div>
                  <div className="cd-af-title">Practical Learning Approach</div>
                  <div className="cd-af-desc">Real-world scenarios and structured exercises</div>
                </div>

                <div className="cd-about-feature-box">
                  <div className="cd-af-icon stat-icon-blue">📘</div>
                  <div className="cd-af-title">Expertly Structured Modules</div>
                  <div className="cd-af-desc">Step-by-step guidance from start to completion</div>
                </div>

                <div className="cd-about-feature-box">
                  <div className="cd-af-icon stat-icon-orange">📊</div>
                  <div className="cd-af-title">Skill-Focused Development</div>
                  <div className="cd-af-desc">Build practical skills for lucrative career roles</div>
                </div>

                <div className="cd-about-feature-box">
                  <div className="cd-af-icon stat-icon-green">🌐</div>
                  <div className="cd-af-title">Globally Relevant Curriculum</div>
                  <div className="cd-af-desc">Aligned with international industrial standards</div>
                </div>
              </div>
            </article>

            {/* 2. What You Will Learn (Dark Frosted Card) */}
            <article id="learning-outcomes" className="cd-learn-card-dark">
              <h2 className="cd-learn-dark-heading">
                <span>📘</span>
                <span>What You Will Learn</span>
              </h2>

              <div className="cd-learn-frosted-grid">
                {learningAreas.map((area, idx) => {
                  const iconObj = learningIcons[idx % learningIcons.length];
                  return (
                    <div key={idx} className="cd-learn-frosted-item">
                      <div
                        className="cd-learn-item-icon"
                        style={{ background: `${iconObj.bg}22`, color: iconObj.bg }}
                      >
                        {iconObj.icon}
                      </div>
                      <div className="cd-learn-item-text">{area}</div>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 3. Course Objectives (Milestones 01-05) */}
            <article className="cd-content-card">
              <h2 className="cd-card-heading">🎯 Course Objectives</h2>
              <p className="cd-objectives-sub">
                By the end of this program, participants will have achieved the following measurable outcomes:
              </p>

              <div className="cd-milestone-track">
                {objectives.map((obj, idx) => {
                  const stepNum = String(idx + 1).padStart(2, '0');
                  const stepClass = `step-${idx + 1}`;
                  return (
                    <div key={idx} className="cd-milestone-step">
                      <div className="cd-milestone-circle-wrap">
                        <div className={`cd-milestone-circle ${stepClass}`}>
                          {stepNum}
                        </div>
                        <div className="cd-milestone-connector"></div>
                      </div>
                      <p className="cd-milestone-text">{obj}</p>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 4. Program Curriculum */}
            <article id="curriculum" className="cd-content-card">
              <div className="cd-curriculum-header-row">
                <div>
                  <h2 className="cd-card-heading" style={{ marginBottom: '0.2rem' }}>
                    🎓 Program Curriculum
                  </h2>
                  <p className="cd-curriculum-sub">
                    12 comprehensive modules designed for practical learning and real-world application.
                  </p>
                </div>
                <button
                  type="button"
                  className="cd-btn-view-modules"
                  onClick={() => setShowAllModules((prev) => !prev)}
                >
                  {showAllModules ? 'Show Less ↑' : 'View All Modules →'}
                </button>
              </div>

              <div className="cd-modules-scroll-row">
                {modulesList.map((mod) => (
                  <div key={mod.num} className="cd-module-item-card">
                    <div className="cd-mod-header">
                      <div
                        className="cd-mod-icon"
                        style={{ background: mod.iconBg, color: mod.iconColor }}
                      >
                        {mod.icon}
                      </div>
                      <div>
                        <div className="cd-mod-label">Module {mod.num}</div>
                        <div className="cd-mod-name">{mod.title}</div>
                      </div>
                    </div>

                    <ul className="cd-mod-points-list">
                      {mod.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>

                    <div className="cd-mod-meta-footer">
                      <span>📑 {mod.lectures} Lectures</span>
                      <span>⏱ {mod.hours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* 5. FAQs Accordion */}
            <article id="faqs" className="cd-content-card">
              <h2 className="cd-card-heading">❓ Frequently Asked Questions</h2>
              <div className="cd-faq-list">
                {faqItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`cd-faq-item ${openFaq === idx ? 'open' : ''}`}
                  >
                    <button
                      type="button"
                      className="cd-faq-question"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="cd-faq-icon">▾</span>
                    </button>
                    {openFaq === idx && (
                      <div className="cd-faq-answer">{item.a}</div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* ── RIGHT SIDEBAR COLUMN ── */}
          <aside className="cd-right-sidebar">
            {/* 1. Course At a Glance */}
            <div className="cd-sidebar-card">
              <div className="cd-sidebar-thumb-banner">
                <img
                  src={getCourseImage(course.image)}
                  alt={course.title}
                  className="cd-sidebar-thumb-img"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/about_photo.png';
                  }}
                />
              </div>
              <h3 className="cd-sidebar-title">
                <span>📋</span>
                <span>Course At a Glance</span>
              </h3>

              <div className="cd-glance-list">
                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">📅</span>
                    <span>Duration</span>
                  </div>
                  <span className="cd-glance-value">{duration}</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">📊</span>
                    <span>Level</span>
                  </div>
                  <span className="cd-glance-value">
                    {course.difficulty || course.tag || 'Beginner to Advanced'}
                  </span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">📦</span>
                    <span>Total Modules</span>
                  </div>
                  <span className="cd-glance-value">12 Modules</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">🎥</span>
                    <span>Delivery Method</span>
                  </div>
                  <span className="cd-glance-value">Pre-recorded Videos</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">♾️</span>
                    <span>Access</span>
                  </div>
                  <span className="cd-glance-value">Lifetime Access</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">📜</span>
                    <span>Certificate</span>
                  </div>
                  <span className="cd-glance-value">Yes (Verifiable)</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">💬</span>
                    <span>Language</span>
                  </div>
                  <span className="cd-glance-value">English</span>
                </div>

                <div className="cd-glance-item">
                  <div className="cd-glance-left">
                    <span className="cd-glance-icon">🎧</span>
                    <span>Support</span>
                  </div>
                  <span className="cd-glance-value">Dedicated Support</span>
                </div>
              </div>
            </div>

            {/* 2. Who Should Enroll */}
            <div id="who-should-enroll" className="cd-sidebar-card">
              <h3 className="cd-sidebar-title">
                <span>👥</span>
                <span>Who Should Enroll</span>
              </h3>

              <div className="cd-audience-list">
                {targetAudience.map((aud, idx) => (
                  <div key={idx} className="cd-audience-item">
                    <div
                      className="cd-aud-avatar stat-icon-blue"
                    >
                      {audienceAvatars[idx % audienceAvatars.length]}
                    </div>
                    <span>{aud}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Key Topics Covered */}
            <div id="key-topics" className="cd-sidebar-card">
              <h3 className="cd-sidebar-title">
                <span>📚</span>
                <span>Key Topics Covered</span>
              </h3>

              <div className="cd-topics-cloud">
                {keyTopics.map((topic, idx) => (
                  <span key={idx} className="cd-topic-tag">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
