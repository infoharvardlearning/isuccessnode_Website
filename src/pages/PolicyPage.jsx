import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CONFIG, DATA, POLICY_ORDER, POLICY_PATHS, POLICY_KEY_MAP } from '../data/policyData';
import './PolicyPage.css';

export default function PolicyPage({ initialTab = 'terms' }) {
  const location = useLocation();

  // Determine active key from current path or prop
  const pathClean = location.pathname.toLowerCase().replace(/\.html$/, '').replace(/^\//, '');

  let activeKey = initialTab;
  if (pathClean === 'policies' || pathClean === 'policy' || pathClean === 'policy-center' || initialTab === 'home') {
    activeKey = 'home';
  } else if (POLICY_KEY_MAP[pathClean]) {
    activeKey = POLICY_KEY_MAP[pathClean];
  } else if (POLICY_KEY_MAP[initialTab]) {
    activeKey = POLICY_KEY_MAP[initialTab];
  } else {
    activeKey = 'terms';
  }

  const policy = DATA[activeKey];
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('section-1');

  // Update document title and reset scroll position when route/active policy changes
  useEffect(() => {
    if (activeKey === 'home') {
      document.title = `Policy Center · ${CONFIG.name}`;
    } else if (policy) {
      document.title = `${policy.label} · ${CONFIG.name}`;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveSection('section-1');
  }, [activeKey, policy]);

  // Handle scroll progress and active TOC highlight
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }

      if (policy && policy.sections) {
        for (let i = policy.sections.length; i >= 1; i--) {
          const el = document.getElementById(`section-${i}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 120) {
              setActiveSection(`section-${i}`);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [policy]);

  const padZero = (n) => String(n).padStart(2, '0');

  return (
    <div className="policy-page-wrapper">
      {/* Reading Progress Indicator */}
      <div
        className="policy-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* POLICY CENTER HOME VIEW */}
      {activeKey === 'home' && (
        <main className="policy-main-container">
          <section className="home-hero">
            <p className="policy-eyebrow">{CONFIG.eyebrow}</p>
            <h1>{CONFIG.headline}</h1>
            <p className="policy-intro">{CONFIG.intro}</p>
          </section>

          <section className="policy-grid" aria-label="Policy collection">
            {POLICY_ORDER.map((id) => {
              const p = DATA[id];
              return (
                <Link key={id} className="policy-card" to={POLICY_PATHS[id]}>
                  <span className="card-num">{p.number}</span>
                  <h2>{p.label}</h2>
                  <p>{p.subtitle}</p>
                  <b>Read policy &rarr;</b>
                </Link>
              );
            })}
          </section>
        </main>
      )}

      {/* INDIVIDUAL POLICY PAGE VIEW */}
      {activeKey !== 'home' && policy && (
        <main className="policy-main-container">
          <header className="policy-hero">
            <p className="policy-eyebrow">
              {policy.number} &middot; {policy.label}
            </p>
            <h1>{policy.title}</h1>
            <p className="policy-intro">{policy.subtitle}</p>
            <aside className="policy-summary-card">
              <b>In brief</b>
              <p>{policy.summary}</p>
            </aside>
          </header>

          <div className="policy-layout">
            {/* Table of Contents */}
            <aside className="policy-toc">
              <b>Contents</b>
              {policy.sections.map((item, idx) => {
                const sId = `section-${idx + 1}`;
                const isSecActive = activeSection === sId;
                return (
                  <a
                    key={idx}
                    href={`#${sId}`}
                    className={isSecActive ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      const target = document.getElementById(sId);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                        setActiveSection(sId);
                      }
                    }}
                  >
                    <span>{padZero(idx + 1)}</span>
                    {item.title}
                  </a>
                );
              })}
            </aside>

            {/* Sections Content */}
            <article className="policy-article">
              {policy.sections.map((item, idx) => (
                <section
                  key={idx}
                  className="policy-section"
                  id={`section-${idx + 1}`}
                >
                  <span className="policy-section-num">{padZero(idx + 1)}</span>
                  <div className="policy-section-body">
                    <h2>{item.title}</h2>
                    <div dangerouslySetInnerHTML={{ __html: item.html }} />
                  </div>
                </section>
              ))}
            </article>
          </div>
        </main>
      )}

      {/* Direct Policy Footer */}
      <footer className="policy-direct-footer">
        <div>
          <b>{CONFIG.company}</b>
          <span>{CONFIG.address}</span>
        </div>
        <div>
          <a href={`mailto:${CONFIG.contact}`}>{CONFIG.contact}</a>
          <span>{CONFIG.phone}</span>
        </div>
      </footer>
    </div>
  );
}
