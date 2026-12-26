import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import coursesData, { getCourseImage } from '../data/coursesData.js';
import { useCart } from '../context/CartContext';

// Sidebar main category groups matching reference design
const SIDEBAR_CATEGORIES = [
  { id: 'all', label: 'All Courses', icon: '🎓', countBadge: '150+' },
  { id: 'business', label: 'Business & Management', icon: '💼', filterVal: 'Business & Management' },
  { id: 'ai', label: 'AI & Modern Workflows', icon: '🤖', filterVal: 'AI & Modern Workflows' },
  { id: 'construction', label: 'Construction', icon: '🏗️', filterVal: 'Construction' },
  { id: 'corporate', label: 'Corporate Operations', icon: '⚙️', filterVal: 'Corporate Operations & Logistics' },
  { id: 'popular', label: 'Popular Programs', icon: '⭐', filterVal: 'Popular Programs' },
  { id: 'tech', label: 'Technology & Digital Skills', icon: '💻', filterVal: 'Technology & Digital Skills' },
  { id: 'marketing', label: 'Marketing & Communication', icon: '📢', filterVal: 'Marketing & Communication' },
  { id: 'general', label: 'General Professional', icon: '🌐', filterVal: 'General Professional' }
];

// Sub-filter pills row matching reference design
const SUBFILTER_PILLS = [
  'All',
  'Popular Programs',
  'Project Management',
  'BIM',
  'Digital Marketing',
  'Business Skills',
  'Leadership',
  'Communication',
  'Technology & Digital Skills',
  'AI & Automation'
];

export default function Courses() {
  const { addToCart, isInCart, setIsCartOpen } = useCart();

  // Filter & Search states
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSubfilter, setActiveSubfilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Sidebar Filter Controls
  const [maxPrice, setMaxPrice] = useState(125000);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedDurations, setSelectedDurations] = useState([]);

  // Wishlist/Favorites stored in local storage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('isn_favorites');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.title = 'Professional Courses | Industry-Aligned Certifications | ISUCCESSNODE';
  }, []);

  const toggleFavorite = (courseId, e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
      e.stopPropagation();
    }
    setFavorites((prev) => {
      const list = Array.isArray(prev) ? prev : [];
      const next = list.includes(courseId)
        ? list.filter((id) => id !== courseId)
        : [...list, courseId];
      try {
        localStorage.setItem('isn_favorites', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleLevel = (lvl) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl]
    );
  };

  const toggleDuration = (durKey) => {
    setSelectedDurations((prev) =>
      prev.includes(durKey) ? prev.filter((d) => d !== durKey) : [...prev, durKey]
    );
  };

  // Compute counts for categories and levels
  const categoryCounts = useMemo(() => {
    const counts = { all: coursesData.length };
    coursesData.forEach((c) => {
      const cat = (c.category || '').toLowerCase();
      if (cat.includes('business')) counts.business = (counts.business || 0) + 1;
      if (cat.includes('ai &')) counts.ai = (counts.ai || 0) + 1;
      if (cat.includes('construction')) counts.construction = (counts.construction || 0) + 1;
      if (cat.includes('corporate')) counts.corporate = (counts.corporate || 0) + 1;
      if (cat.includes('popular')) counts.popular = (counts.popular || 0) + 1;
      if (cat.includes('technology')) counts.tech = (counts.tech || 0) + 1;
      if (cat.includes('marketing')) counts.marketing = (counts.marketing || 0) + 1;
      if (cat.includes('general')) counts.general = (counts.general || 0) + 1;
    });
    return counts;
  }, []);

  const levelCounts = useMemo(() => {
    const counts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
    coursesData.forEach((c) => {
      const diff = c.difficulty || c.tag || 'Intermediate';
      if (diff.toLowerCase().includes('begin')) counts.Beginner++;
      else if (diff.toLowerCase().includes('adv')) counts.Advanced++;
      else counts.Intermediate++;
    });
    return counts;
  }, []);

  // Filtered and sorted courses list
  const filteredAndSortedCourses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    let list = coursesData.filter((course) => {
      const cat = (course.category || '').toLowerCase();
      const title = (course.title || '').toLowerCase();
      const desc = (course.desc_short || course.subtitle || '').toLowerCase();
      const price = course.numericPrice || 25000;
      const diff = (course.difficulty || course.tag || 'Intermediate').toLowerCase();
      const duration = (course.duration || '').toLowerCase();

      // 1. Sidebar Category filter
      if (activeCategory !== 'all') {
        if (activeCategory === 'business' && !cat.includes('business')) return false;
        if (activeCategory === 'ai' && !cat.includes('ai &')) return false;
        if (activeCategory === 'construction' && !cat.includes('construction')) return false;
        if (activeCategory === 'corporate' && !cat.includes('corporate')) return false;
        if (activeCategory === 'popular' && !cat.includes('popular')) return false;
        if (activeCategory === 'tech' && !cat.includes('technology')) return false;
        if (activeCategory === 'marketing' && !cat.includes('marketing')) return false;
        if (activeCategory === 'general' && !cat.includes('general')) return false;
      }

      // 2. Subfilter pill
      if (activeSubfilter !== 'All') {
        const sub = activeSubfilter.toLowerCase();
        const matchesSub =
          cat.includes(sub) ||
          title.includes(sub) ||
          (sub === 'ai & automation' && (cat.includes('ai') || title.includes('ai') || title.includes('automation'))) ||
          (sub === 'project management' && (cat.includes('project') || title.includes('management') || title.includes('scheduling'))) ||
          (sub === 'bim' && (title.includes('bim') || title.includes('revit') || title.includes('autocad'))) ||
          (sub === 'digital marketing' && (cat.includes('marketing') || title.includes('marketing') || title.includes('social media'))) ||
          (sub === 'business skills' && (cat.includes('business') || title.includes('business') || title.includes('excel'))) ||
          (sub === 'leadership' && (cat.includes('leadership') || title.includes('leadership') || title.includes('coach'))) ||
          (sub === 'communication' && (cat.includes('communication') || title.includes('communication') || title.includes('speaker') || title.includes('etiquette'))) ||
          (sub === 'technology & digital skills' && (cat.includes('technology') || cat.includes('digital') || title.includes('it skills') || title.includes('programming')));

        if (!matchesSub) return false;
      }

      // 3. Search query
      if (q && !title.includes(q) && !cat.includes(q) && !desc.includes(q)) {
        return false;
      }

      // 4. Price slider filter
      if (price > maxPrice) return false;

      // 5. Level filter
      if (selectedLevels.length > 0) {
        const matchesLevel = selectedLevels.some((lvl) =>
          diff.includes(lvl.toLowerCase())
        );
        if (!matchesLevel) return false;
      }

      // 6. Duration filter
      if (selectedDurations.length > 0) {
        const matchesDuration = selectedDurations.some((dur) => {
          if (dur === 'short') return duration.includes('10') || duration.includes('20') || duration.includes('1-4');
          if (dur === 'medium') return duration.includes('30') || duration.includes('1-3');
          if (dur === 'long') return duration.includes('month') || duration.includes('3+');
          return true;
        });
        if (!matchesDuration) return false;
      }

      return true;
    });

    // Sorting
    if (sortBy === 'title-asc') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.numericPrice || 0) - (b.numericPrice || 0));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.numericPrice || 0) - (a.numericPrice || 0));
    }

    return list;
  }, [
    activeCategory,
    activeSubfilter,
    searchQuery,
    sortBy,
    maxPrice,
    selectedLevels,
    selectedDurations
  ]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveSubfilter('All');
    setSearchQuery('');
    setSortBy('default');
    setMaxPrice(125000);
    setSelectedLevels([]);
    setSelectedDurations([]);
  };

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeSubfilter !== 'All' ||
    searchQuery !== '' ||
    maxPrice < 125000 ||
    selectedLevels.length > 0 ||
    selectedDurations.length > 0;

  return (
    <div className="courses-page-wrapper">
      {/* ── HERO BANNER (MATCHING REFERENCE IMAGE 1) ── */}
      <section className="courses-pro-hero">
        <div className="courses-pro-hero-grid">
          {/* Left Text Column */}
          <div className="hero-text-col">
            <div className="hero-eyebrow">
              <span>LEARN &gt; GROW &gt; SUCCEED</span>
              <span className="hero-eyebrow-line"></span>
            </div>

            <h1 className="hero-pro-h1">
              Professional <span className="hero-gradient-text">Courses</span>
            </h1>

            <p className="hero-pro-sub">
              Explore a wide range of industry-aligned professional courses and vocational programs designed to
              build practical skills, boost your career, and prepare you for global opportunities.
            </p>

            {/* 4 Feature Badges */}
            <div className="hero-stats-row">
              <div className="hero-stat-pill">
                <div className="stat-icon-wrap stat-icon-purple">📦</div>
                <div className="stat-pill-text">
                  <span className="stat-pill-title">150+</span>
                  <span className="stat-pill-sub">Professional Courses</span>
                </div>
              </div>

              <div className="hero-stat-pill">
                <div className="stat-icon-wrap stat-icon-blue">👤</div>
                <div className="stat-pill-text">
                  <span className="stat-pill-title">Expert</span>
                  <span className="stat-pill-sub">Instructors</span>
                </div>
              </div>

              <div className="hero-stat-pill">
                <div className="stat-icon-wrap stat-icon-green">🎖️</div>
                <div className="stat-pill-text">
                  <span className="stat-pill-title">Industry</span>
                  <span className="stat-pill-sub">Recognized</span>
                </div>
              </div>

              <div className="hero-stat-pill">
                <div className="stat-icon-wrap stat-icon-orange">🎯</div>
                <div className="stat-pill-text">
                  <span className="stat-pill-title">Career</span>
                  <span className="stat-pill-sub">Focused</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual / Illustration Column */}
          <div className="hero-visual-col">
            <div className="hero-canvas-art">
              {/* Tilted Curved Card */}
              <div className="hero-note-card">
                <div className="note-line-1">Skills</div>
                <div className="note-line-2">Today</div>
                <div className="note-line-3">Opportunities</div>
                <div className="note-line-4">Tomorrow</div>
                <div className="note-underline"></div>
              </div>

              {/* Curved Arrow SVG */}
              <svg className="hero-arrow-vector" viewBox="0 0 100 80" fill="none">
                <path
                  d="M 15 20 Q 55 5 75 40"
                  stroke="#475569"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <polyline
                  points="65 38, 77 41, 74 30"
                  stroke="#475569"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Modern Laptop Mockup */}
              <div className="hero-laptop-mock">
                <div className="laptop-lid">
                  <div className="laptop-screen">
                    <span className="screen-text-line">Learn</span>
                    <span className="screen-text-line">Build</span>
                    <span className="screen-text-line">Grow</span>
                    <div className="screen-action-circle">↗</div>
                  </div>
                </div>
                <div className="laptop-base"></div>
              </div>

              {/* Desk Elements */}
              <div className="desk-books-stack"></div>
              <div className="desk-plant-pot">
                <svg width="48" height="58" viewBox="0 0 48 58" fill="none">
                  <path d="M 18 36 L 30 36 L 27 54 L 21 54 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  <path d="M 24 36 C 14 26 12 10 24 6 C 36 10 34 26 24 36 Z" fill="#22c55e" opacity="0.9" />
                  <path d="M 24 36 C 10 32 8 18 16 14 C 24 20 22 30 24 36 Z" fill="#16a34a" opacity="0.8" />
                  <path d="M 24 36 C 38 32 40 18 32 14 C 24 20 26 30 24 36 Z" fill="#4ade80" opacity="0.8" />
                </svg>
              </div>
              <div className="desk-pen-mug">
                <svg width="34" height="42" viewBox="0 0 34 42" fill="none">
                  <rect x="6" y="16" width="22" height="26" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="12" y1="4" x2="15" y2="18" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                  <line x1="20" y1="2" x2="19" y2="18" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                  <line x1="16" y1="6" x2="16" y2="18" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* 4 Floating Chips on Far Right */}
              <div className="hero-floating-chips-col">
                <div className="floating-chip">
                  <div className="chip-icon stat-icon-blue">🎓</div>
                  <span>Learn Practical Skills</span>
                </div>
                <div className="floating-chip">
                  <div className="chip-icon stat-icon-green">📜</div>
                  <span>Get Certified</span>
                </div>
                <div className="floating-chip">
                  <div className="chip-icon stat-icon-orange">📈</div>
                  <span>Advance Your Career</span>
                </div>
                <div className="floating-chip">
                  <div className="chip-icon stat-icon-purple">🌐</div>
                  <span>Global Recognition</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN CATALOG SECTION (SIDEBAR + COURSES GRID) ── */}
      <section className="courses-catalog-main">
        <div className="catalog-layout-container">
          {/* ── LEFT SIDEBAR ── */}
          <aside className="catalog-sidebar">
            {/* Categories Card (Dark Navy) */}
            <div className="sidebar-categories-card">
              <div className="cat-card-header">
                <svg className="cat-header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                  <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                  <rect x="14" y="14" width="7" height="7" rx="1"></rect>
                  <rect x="3" y="14" width="7" height="7" rx="1"></rect>
                </svg>
                <span>Categories</span>
              </div>

              <div className="cat-items-list">
                {SIDEBAR_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count =
                    cat.countBadge ||
                    (categoryCounts[cat.id] ? categoryCounts[cat.id] : 0);

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`cat-item-btn ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setActiveSubfilter('All');
                      }}
                    >
                      <div className="cat-item-left">
                        <span className="cat-item-icon">{cat.icon}</span>
                        <span>{cat.label}</span>
                      </div>
                      <span className="cat-item-badge">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filters Card (White) */}
            <div className="sidebar-filters-card">
              <div className="filters-header-row">
                <div className="filters-title">
                  <span>⚙️</span>
                  <span>Filters</span>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="filters-reset-link"
                    onClick={handleResetFilters}
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Price Range */}
              <div className="filter-group">
                <div className="filter-group-title">Price Range</div>
                <div className="price-slider-wrap">
                  <input
                    type="range"
                    min="10000"
                    max="125000"
                    step="5000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="price-range-slider"
                  />
                  <div className="price-boxes-row">
                    <div className="price-display-pill">₹ 10,000</div>
                    <span style={{ color: '#94a3b8' }}>–</span>
                    <div className="price-display-pill">₹ {maxPrice.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              </div>

              {/* Level */}
              <div className="filter-group">
                <div className="filter-group-title">Level</div>
                <div className="filter-checkbox-list">
                  {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <label key={lvl} className="filter-checkbox-label">
                      <div className="checkbox-custom-wrap">
                        <input
                          type="checkbox"
                          className="filter-checkbox-input"
                          checked={selectedLevels.includes(lvl)}
                          onChange={() => toggleLevel(lvl)}
                        />
                        <span>{lvl}</span>
                      </div>
                      <span className="filter-count-badge">({levelCounts[lvl] || 0})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div className="filter-group">
                <div className="filter-group-title">Duration</div>
                <div className="filter-checkbox-list">
                  <label className="filter-checkbox-label">
                    <div className="checkbox-custom-wrap">
                      <input
                        type="checkbox"
                        className="filter-checkbox-input"
                        checked={selectedDurations.includes('short')}
                        onChange={() => toggleDuration('short')}
                      />
                      <span>Short Term (1–4 Weeks)</span>
                    </div>
                  </label>

                  <label className="filter-checkbox-label">
                    <div className="checkbox-custom-wrap">
                      <input
                        type="checkbox"
                        className="filter-checkbox-input"
                        checked={selectedDurations.includes('medium')}
                        onChange={() => toggleDuration('medium')}
                      />
                      <span>Medium Term (1–3 Months)</span>
                    </div>
                  </label>

                  <label className="filter-checkbox-label">
                    <div className="checkbox-custom-wrap">
                      <input
                        type="checkbox"
                        className="filter-checkbox-input"
                        checked={selectedDurations.includes('long')}
                        onChange={() => toggleDuration('long')}
                      />
                      <span>Long Term (3+ Months)</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* ── RIGHT MAIN CATALOG ── */}
          <main className="catalog-main-content">
            {/* Top Search & Controls Bar */}
            <div className="catalog-top-controls">
              {/* Search Field */}
              <div className="search-input-group">
                <svg className="search-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  className="search-field-input"
                  placeholder="Search courses, skills or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchQuery('')}
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Right Controls: Sort & View Toggle */}
              <div className="top-controls-right">
                <div className="sort-dropdown-wrap">
                  <span style={{ color: '#6366f1' }}>⇅</span>
                  <select
                    className="sort-field-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort by: Default</option>
                    <option value="title-asc">Sort by: Title A-Z</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                <div className="view-toggle-btns">
                  <button
                    type="button"
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="Grid view"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
                      <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="List view"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="4" y1="6" x2="20" y2="6"></line>
                      <line x1="4" y1="12" x2="20" y2="12"></line>
                      <line x1="4" y1="18" x2="20" y2="18"></line>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Sub-filter Category Pills Row */}
            <div className="catalog-subfilter-pills">
              {SUBFILTER_PILLS.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  className={`subfilter-pill-btn ${activeSubfilter === pill ? 'active' : ''}`}
                  onClick={() => {
                    setActiveSubfilter(pill);
                    if (pill === 'All') setActiveCategory('all');
                  }}
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Results Count Bar */}
            <div className="catalog-results-bar">
              <div>
                Showing <span className="catalog-results-count">{filteredAndSortedCourses.length}</span> courses
              </div>
            </div>

            {/* ── COURSE CARDS CONTAINER ── */}
            {filteredAndSortedCourses.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'courses-grid-4col'
                    : 'courses-grid-listview'
                }
              >
                {filteredAndSortedCourses.map((course, idx) => {
                  const detailUrl = `/course/${course.id}`;
                  const diff = course.difficulty || course.tag || 'Intermediate';
                  const diffClass =
                    diff.toLowerCase().includes('begin')
                      ? 'badge-beginner'
                      : diff.toLowerCase().includes('adv')
                      ? 'badge-advanced'
                      : 'badge-intermediate';

                  const isLiked = favorites.includes(course.id);
                  const inCart = isInCart(course.id);

                  // Derived lectures and projects for meta info
                  const lecturesCount = 16 + ((idx * 4) % 16);
                  const projectsCount = 4 + (idx % 5);

                  const shortDesc =
                    course.desc_short ||
                    course.subtitle ||
                    'Advance your leadership, theoretical models, and practical competencies.';

                  return (
                    <article key={course.id} className="course-card-pro">
                      {/* Thumbnail Media Wrap */}
                      <div className="card-media-wrap">
                        <Link to={detailUrl}>
                          <img
                            src={getCourseImage(course.image)}
                            alt={course.title}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = '/images/about_photo.png';
                            }}
                          />
                        </Link>
                        <span className={`card-level-badge ${diffClass}`}>
                          {diff}
                        </span>
                        <button
                          type="button"
                          className={`card-heart-btn ${isLiked ? 'liked' : ''}`}
                          onClick={(e) => toggleFavorite(course.id, e)}
                          title={isLiked ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill={isLiked ? '#ef4444' : 'none'}
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                        </button>
                      </div>

                      {/* Card Content Body */}
                      <div className="card-details-body">
                        <Link to={detailUrl} className="card-title-link">
                          <h3 className="card-course-title" title={course.title}>
                            {course.title}
                          </h3>
                        </Link>

                        <p className="card-course-desc">{shortDesc}</p>

                        {/* Meta row: Lectures & Projects */}
                        <div className="card-meta-row">
                          <div className="card-meta-item">
                            <svg className="meta-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                              <line x1="8" y1="21" x2="16" y2="21"></line>
                              <line x1="12" y1="17" x2="12" y2="21"></line>
                            </svg>
                            <span>{lecturesCount} Lectures</span>
                          </div>
                          <div className="card-meta-item">
                            <svg className="meta-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                              <polyline points="2 17 12 22 22 17"></polyline>
                              <polyline points="2 12 12 17 22 12"></polyline>
                            </svg>
                            <span>{projectsCount} Projects</span>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="card-price-display">
                          {course.price || `₹ ${course.numericPrice?.toLocaleString('en-IN') || '25,000'}`}
                        </div>

                        {/* Actions: Add to Cart & Details */}
                        <div className="card-actions-grid">
                          <button
                            type="button"
                            className={`btn-card-cart ${inCart ? 'in-cart' : ''}`}
                            onClick={() => {
                              if (inCart) {
                                setIsCartOpen(true);
                              } else {
                                addToCart(course);
                              }
                            }}
                          >
                            <span>🛒</span>
                            <span>{inCart ? 'In Cart ✓' : 'Add to Cart'}</span>
                          </button>

                          <Link to={detailUrl} className="btn-card-details">
                            <span>Details</span>
                            <span>→</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="catalog-empty-state">
                <h3>No Matching Courses Found</h3>
                <p>We couldn't find any courses matching your specific search and filter criteria.</p>
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={handleResetFilters}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
