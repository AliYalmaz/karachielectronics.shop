import { useMemo, useState } from 'react'
import { trackEvent } from '@aptabase/web'
import {
  CLIENT_STORIES,
  CONFIGURATOR_STEPS,
  FAQ_ITEMS,
  GLOBAL_BRANDS,
  HOW_IT_WORKS_STEPS,
  SITE_INFO,
  SYSTEM_CATEGORIES,
  SYSTEMS_CATALOG,
} from './data/siteData'
import { TRANSLATIONS } from './data/translations'

const TEAM_AVATARS = [
  { id: 't1', label: 'MR', img: '/images/rashid.jpg' },
  { id: 't2', label: 'AK', img: null },
  { id: 't3', label: 'SL', img: null },
  { id: 't4', label: 'DK', img: null },
]

export default function App() {
  const [lang, setLang] = useState('ur')
  const t = TRANSLATIONS[lang]
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // How It Works carousel state (0..3)
  const [howIndex, setHowIndex] = useState(0)

  // Solar Cost Configurator state (0..5)
  const [configStep, setConfigStep] = useState(0)
  const [configChoices, setConfigChoices] = useState({
    goal: 'consumption',
    property: 'residential',
    roof: 'flat',
    consumption: 'standard',
    storage: 'single',
  })

  // Ready-to-Deploy Systems filter state
  const [activeCategory, setActiveCategory] = useState('residential')

  // Global Brands active tab (default Huawei as in design)
  const [activeBrandId, setActiveBrandId] = useState('huawei')

  // FAQ accordion state (first item open by default as in design)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  // Consultation modal state
  const [modalMode, setModalMode] = useState(null) // null | 'call' | 'team'
  const [callForm, setCallForm] = useState({ name: '', phone: '', note: '' })

  const activeHowStep = HOW_IT_WORKS_STEPS[howIndex]
  const visibleHowCards = [
    HOW_IT_WORKS_STEPS[howIndex],
    HOW_IT_WORKS_STEPS[(howIndex + 1) % HOW_IT_WORKS_STEPS.length],
  ]

  const currentConfigStep = CONFIGURATOR_STEPS[configStep]
  const progressPercent = ((configStep + 1) / CONFIGURATOR_STEPS.length) * 100

  const estimatedQuote = useMemo(() => {
    const propBase = configChoices.property === 'commercial' ? 620000 : 285000
    const goalMult = configChoices.goal === 'monetization' ? 1.25 : 1.0
    const roofMult = configChoices.roof === 'pitched' ? 0.95 : 1.0
    const loadAdd = configChoices.consumption === 'high' ? 240000 : 95000
    const storageAdd = configChoices.storage === 'double' ? 195000 : 85000
    const total = Math.round((propBase + loadAdd) * goalMult * roofMult + storageAdd)
    const kw = configChoices.consumption === 'high' ? '10 kW' : '5 kW'
    return { total, kw }
  }, [configChoices])

  const activeProducts = SYSTEMS_CATALOG[activeCategory] || SYSTEMS_CATALOG.residential
  const activeBrand =
    GLOBAL_BRANDS.find((b) => b.id === activeBrandId) || GLOBAL_BRANDS[2]

  const waLink = (text) =>
    `https://wa.me/${SITE_INFO.whatsapp}?text=${encodeURIComponent(text)}`

  const cycleHow = (dir) => {
    setHowIndex((prev) => (prev + dir + HOW_IT_WORKS_STEPS.length) % HOW_IT_WORKS_STEPS.length)
  }

  const cycleCategory = (dir) => {
    const idx = SYSTEM_CATEGORIES.findIndex((c) => c.id === activeCategory)
    const next = (idx + dir + SYSTEM_CATEGORIES.length) % SYSTEM_CATEGORIES.length
    setActiveCategory(SYSTEM_CATEGORIES[next].id)
  }

  const handleSelectOption = (key, optionId) => {
    setConfigChoices((prev) => ({ ...prev, [key]: optionId }))
  }

  const handleNextConfigStep = () => {
    if (configStep < CONFIGURATOR_STEPS.length - 1) {
      setConfigStep((s) => s + 1)
    } else {
      const msg = `Assalam-o-Alaikum ${SITE_INFO.owner}, I used the Rashid Solar Configurator (${estimatedQuote.kw} system, approx Rs. ${estimatedQuote.total.toLocaleString()}). Please share a quote.`
      trackEvent('whatsapp_click', { location: 'configurator', kw: estimatedQuote.kw })
      window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    }
  }

  const handleBookSubmit = (e) => {
    e.preventDefault()
    const msg = `Assalam-o-Alaikum ${SITE_INFO.owner}, my name is ${callForm.name || 'Customer'} (${callForm.phone}). Requirement: ${callForm.note || 'Solar / AC / Refrigerator inspection'}.`
    trackEvent('whatsapp_click', { location: 'modal_form' })
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setModalMode(null)
  }

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      className={`aero-page ${lang === 'ur' ? 'lang-ur' : ''}`}
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      id="top"
    >
      {/* ─── HEADER ──────────────────────────────────────────────────────── */}
      <header className="aero-header">
        <div className="aero-container">
          <div className="aero-header-inner">
            <a href="#top" className="aero-logo" aria-label="Rashid Solar Home">
              <span className="aero-logo-top">{SITE_INFO.brandFirst}</span>
              <span className="aero-logo-bottom">{SITE_INFO.brandSecond}</span>
            </a>

            <nav className="aero-nav" aria-label="Primary Navigation">
              <a href="#top">{t.nav.home}</a>
              <a href="#about">{t.nav.about}</a>
              <a href="#solutions">{t.nav.solutions}</a>
              <a href="#projects">{t.nav.projects}</a>
            </nav>

            <div className="aero-header-actions">
              <button
                type="button"
                className="aero-lang-btn"
                aria-label={t.langToggleAria}
                onClick={() => setLang((prev) => (prev === 'ur' ? 'en' : 'ur'))}
              >
                {t.langToggle}
              </button>
              <a
                href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I would like to book a call regarding Rashid Solar services.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="aero-book-btn"
                onClick={() => trackEvent('book_a_call_click', { location: 'header' })}
              >
                <span>{t.nav.bookCall}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <button
              type="button"
              className="aero-mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="aero-mobile-drawer">
              <a href="#top" onClick={() => setMobileMenuOpen(false)}>{t.nav.home}</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>{t.nav.about}</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)}>{t.nav.solutions}</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)}>{t.nav.projects}</a>
              <button
                type="button"
                className="aero-lang-btn"
                aria-label={t.langToggleAria}
                onClick={() => {
                  setLang((prev) => (prev === 'ur' ? 'en' : 'ur'))
                  setMobileMenuOpen(false)
                }}
              >
                {t.langToggle}
              </button>
              <a
                href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I would like to book a call regarding Rashid Solar services.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="aero-lime-btn"
                onClick={() => {
                  setMobileMenuOpen(false)
                  trackEvent('book_a_call_click', { location: 'mobile_menu' })
                }}
              >
                {t.nav.bookCall} ↗
              </a>
            </div>
          )}
        </div>
      </header>

      {/* ─── HERO ────────────────────────────────────────────────────────── */}
      <section className="aero-hero">
        <div className="aero-container">
          <div className="aero-grid-3 aero-hero-top">
            <div>
              <div className="aero-warranty-card">
                <div className="aero-warranty-num">{t.hero.expNum}</div>
                <div className="aero-warranty-label">{t.hero.expLabel}</div>
              </div>
            </div>

            <h1 className="aero-hero-title">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}
              <br />
              {t.hero.titleLine3}
            </h1>

            <div className="aero-hero-right">
              <p className="aero-hero-desc">{t.hero.desc}</p>
              <button
                type="button"
                className="aero-lime-btn"
                onClick={() => scrollToSection('solutions')}
              >
                {t.hero.cta}
              </button>
            </div>
          </div>

          <div className="aero-hero-media">
            <img
              src="/images/hero-solar.jpg"
              alt="Monocrystalline solar panel array"
              className="aero-hero-bg"
            />

            <div className="aero-hero-stat-card">
              <div className="aero-hero-stat-left">
                <div>
                  <div className="aero-hero-stat-num">-90%</div>
                  <div className="aero-hero-stat-copy">
                    Cut monthly K-Electric bills with smart hybrid solar.
                  </div>
                </div>
                <button
                  type="button"
                  className="aero-white-pill-btn"
                  onClick={() => scrollToSection('configurator')}
                >
                  Explore Now
                </button>
              </div>
              <div className="aero-hero-stat-portrait">
                <img src="/images/rashid.jpg" alt="Muhammad Rashid — Founder of Rashid Solar" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT OWNER ─────────────────────────────────────────────────── */}
      <section className="aero-section" id="about">
        <div className="aero-container">
          <div className="aero-eyebrow">{t.about.eyebrow}</div>
          <h2 className="aero-section-heading">
            {t.about.headingLine1}
            <br />
            {t.about.headingLine2}
          </h2>

          <div className="aero-about-grid">
            <div className="aero-about-photo-wrap">
              <img
                src="/images/rashid.jpg"
                alt={t.about.badgeName}
                className="aero-about-photo"
              />
              <div className="aero-about-badge">
                <strong>{t.about.badgeName}</strong>
                <span>{t.about.badgeRole}</span>
              </div>
            </div>

            <div className="aero-about-content">
              <p className="aero-about-lead">{t.about.lead}</p>
              <p className="aero-about-text">{t.about.body}</p>

              <div className="aero-about-stats">
                <div className="aero-about-stat">
                  <div className="aero-about-stat-num">{t.about.stat1Num}</div>
                  <div className="aero-about-stat-label">{t.about.stat1Label}</div>
                </div>
                <div className="aero-about-stat">
                  <div className="aero-about-stat-num">{t.about.stat2Num}</div>
                  <div className="aero-about-stat-label">{t.about.stat2Label}</div>
                </div>
                <div className="aero-about-stat">
                  <div className="aero-about-stat-num">{t.about.stat3Num}</div>
                  <div className="aero-about-stat-label">{t.about.stat3Label}</div>
                </div>
              </div>

              <div>
                <a
                  href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I saw your profile on Rashid Solar and would like to discuss a service.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aero-lime-btn"
                  onClick={() => trackEvent('whatsapp_click', { location: 'about_owner' })}
                >
                  {t.about.cta} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section className="aero-section" id="how-it-works">
        <div className="aero-container">
          <div className="aero-eyebrow">{t.how.eyebrow}</div>

          <div className="aero-grid-3 aero-how-header">
            <h2 className="aero-section-heading">
              {t.how.headingLine1}
              <br />
              {t.how.headingLine2}
            </h2>
            <div />
            <p className="aero-how-sub">{t.how.sub}</p>
          </div>

          <div className="aero-grid-3 aero-how-stage">
            <div className="aero-how-left">
              <div>
                <div className="aero-step-counter">
                  {activeHowStep.id}
                  <span>/0{HOW_IT_WORKS_STEPS.length}</span>
                </div>
                <div className="aero-step-desc">{activeHowStep.sideNote}</div>
              </div>

              <div className="aero-arrow-group">
                <button
                  type="button"
                  className="aero-arrow-btn is-light"
                  aria-label="Previous step"
                  onClick={() => cycleHow(-1)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="aero-arrow-btn is-dark"
                  aria-label="Next step"
                  onClick={() => cycleHow(1)}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="aero-span-2 aero-how-cards">
              {visibleHowCards.map((card) => (
                <article key={card.id} className="aero-how-card">
                  <img src={card.image} alt={card.title} />
                  <span className="aero-how-pill">{card.pill}</span>
                  <div className="aero-how-card-body">
                    <h3 className="aero-how-card-title">{card.title}</h3>
                    <p className="aero-how-card-copy">{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="aero-grid-3 aero-stats-row">
            <div className="aero-metrics-list">
              <div>
                <div className="aero-metric-val">3.2 Yrs</div>
                <div className="aero-metric-label">Average Karachi solar system payback period.</div>
              </div>
              <div>
                <div className="aero-metric-val">25+ Yrs</div>
                <div className="aero-metric-label">Tier-1 solar panel performance lifespan.</div>
              </div>
              <div>
                <div className="aero-metric-val">Same-Day</div>
                <div className="aero-metric-label">Doorstep visits across Mauripur &amp; Karachi.</div>
              </div>
            </div>

            <div className="aero-team-copy-col">
              <h3 className="aero-team-heading">
                SERVING MAURIPUR &amp; KARACHI
                <br />
                DIRECT WORK BY MUHAMMAD RASHID.
              </h3>
              <p className="aero-team-desc">
                No middleman markups. Every solar installation, inverter repair, AC
                service, and refrigerator check is handled with honest pricing and
                practical experience.
              </p>
              <button
                type="button"
                className="aero-dark-btn"
                onClick={() => setModalMode('team')}
              >
                MEET RASHID
              </button>
            </div>

            <div className="aero-experts-col">
              <div className="aero-avatar-stack">
                {TEAM_AVATARS.map((av) => (
                  <span key={av.id} className="aero-avatar-circle">
                    {av.img ? <img src={av.img} alt={av.label} /> : av.label}
                  </span>
                ))}
              </div>
              <div className="aero-experts-count">KARACHI DOORSTEP TEAM</div>
              <div className="aero-experts-sub">Ready to assist you today</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SOLAR COST CONFIGURATOR ─────────────────────────────────────── */}
      <section className="aero-configurator" id="configurator">
        <div className="aero-container">
          <div className="aero-config-topbar">
            <div className="aero-eyebrow" style={{ marginBottom: 0 }}>
              SOLAR COST CONFIGURATOR
            </div>
            <div className="aero-config-steps-trail" aria-label="Configurator Steps">
              {CONFIGURATOR_STEPS.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  className={`aero-config-step-chip ${
                    idx === configStep ? 'is-active' : idx < configStep ? 'is-done' : ''
                  }`}
                  onClick={() => setConfigStep(idx)}
                >
                  {st.step} {st.label}
                </button>
              ))}
            </div>
          </div>

          <h2 className="aero-config-prompt">{currentConfigStep.prompt}</h2>

          <div className="aero-config-layout">
            <div className="aero-config-left">
              <div className="aero-config-actions-row">
                {configStep > 0 && (
                  <button
                    type="button"
                    className="aero-arrow-btn is-light"
                    aria-label="Previous configurator step"
                    onClick={() => setConfigStep((s) => Math.max(0, s - 1))}
                  >
                    ‹
                  </button>
                )}
                <button
                  type="button"
                  className="aero-lime-btn"
                  onClick={handleNextConfigStep}
                >
                  {configStep < CONFIGURATOR_STEPS.length - 1
                    ? 'Next Step'
                    : 'Send Estimate on WhatsApp →'}
                </button>
              </div>

              {currentConfigStep.options.length > 0 ? (
                <div className="aero-config-options">
                  {currentConfigStep.options.map((opt) => {
                    const isSelected = configChoices[currentConfigStep.key] === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`aero-option-card ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => handleSelectOption(currentConfigStep.key, opt.id)}
                      >
                        <span className="aero-option-title">{opt.title}</span>
                        <span className="aero-option-sub">{opt.subtitle}</span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="aero-config-estimate-box">
                  <div className="aero-eyebrow" style={{ marginBottom: 0 }}>
                    RECOMMENDED RASHID SOLAR PACKAGE ({estimatedQuote.kw})
                  </div>
                  <div className="aero-config-estimate-price">
                    Rs. {estimatedQuote.total.toLocaleString()}
                  </div>
                  <div className="aero-option-sub" style={{ opacity: 1, color: 'var(--muted)' }}>
                    Estimated turnkey setup with Tier-1 solar panels, hybrid inverter,
                    battery backup, galvanized structure &amp; installation in Karachi.
                  </div>
                </div>
              )}
            </div>

            <div className="aero-config-visual">
              <img
                src="/images/configurator-villa.jpg"
                alt="Modern solar-powered home"
              />
              <div className="aero-config-overlay">
                <div className="aero-config-overlay-label">
                  RASHID SOLAR COST CONFIGURATOR &amp; LOAD PLANNER
                </div>
                <div className="aero-config-progress-row">
                  <span>{currentConfigStep.step}</span>
                  <div className="aero-config-progress-track">
                    <div
                      className="aero-config-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span>0{CONFIGURATOR_STEPS.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── READY-TO-DEPLOY SYSTEMS ─────────────────────────────────────── */}
      <section className="aero-section" id="solutions">
        <div className="aero-container">
          <div className="aero-grid-3 aero-solutions-layout">
            <div className="aero-solutions-left">
              <div>
                <div className="aero-eyebrow">SOLUTIONS</div>
                <h3 className="aero-solutions-subtitle">
                  SOLAR, AC &amp;
                  <br />
                  REFRIGERATION
                </h3>
              </div>

              <p className="aero-solutions-note">
                Turnkey solar packages, inverter diagnostics, split AC gas &amp; master
                servicing, and refrigerator repair across Mauripur &amp; Karachi.
              </p>
            </div>

            <div className="aero-span-2">
              <h2 className="aero-solutions-title">READY-TO-DEPLOY SYSTEMS.</h2>

              <div className="aero-filter-bar">
                <div className="aero-filter-pills">
                  {SYSTEM_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`aero-filter-pill ${
                        activeCategory === cat.id ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="aero-arrow-group">
                  <button
                    type="button"
                    className="aero-arrow-btn is-light"
                    aria-label="Previous system category"
                    onClick={() => cycleCategory(-1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="aero-arrow-btn is-dark"
                    aria-label="Next system category"
                    onClick={() => cycleCategory(1)}
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="aero-products-grid">
                {activeProducts.map((item) => (
                  <article key={item.id} className="aero-product-card">
                    <div className="aero-product-name">{item.name}</div>
                    <div className="aero-product-thumb">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="aero-product-price">{item.price}</div>
                    <div className="aero-product-specs">{item.specs}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GLOBAL BRANDS ───────────────────────────────────────────────── */}
      <section className="aero-section">
        <div className="aero-container">
          <div className="aero-brands-top">
            <div>
              <div className="aero-eyebrow" style={{ marginBottom: 10 }}>
                GLOBAL BRANDS
              </div>
              <h2 className="aero-section-heading">
                ONLY TIER 1 CERTIFIED
                <br />
                INFRASTRUCTURE
              </h2>
            </div>

            <button
              type="button"
              className="aero-text-link"
              onClick={() => scrollToSection('projects')}
            >
              VIEW DETAILS →
            </button>
          </div>

          <div className="aero-brands-bar">
            <div className="aero-brand-tabs" role="tablist" aria-label="Tier 1 Brands">
              {GLOBAL_BRANDS.map((brand, idx) => (
                <span key={brand.id} className="aero-brand-tab-wrap">
                  {idx > 0 && <span className="aero-brand-sep">|</span>}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeBrandId === brand.id}
                    className={`aero-brand-tab ${
                      activeBrandId === brand.id ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveBrandId(brand.id)}
                  >
                    {brand.name}
                  </button>
                </span>
              ))}
            </div>

            <div className="aero-brand-meta">
              <div>{activeBrand.project}</div>
              <div>{activeBrand.location}</div>
              <div>{activeBrand.efficiency}</div>
            </div>
          </div>

          <div className="aero-brands-hero">
            <img src={activeBrand.image} alt={activeBrand.name} />
          </div>
        </div>
      </section>

      {/* ─── CLIENT STORIES ──────────────────────────────────────────────── */}
      <section className="aero-section" id="projects">
        <div className="aero-container">
          <div className="aero-stories-top">
            <div className="aero-eyebrow" style={{ marginBottom: 0 }}>
              CLIENT STORIES
            </div>
            <button
              type="button"
              className="aero-text-link"
              onClick={() => scrollToSection('configurator')}
            >
              ALL PROJECTS →
            </button>
          </div>

          <div className="aero-stories-grid">
            {CLIENT_STORIES.map((story) => (
              <article key={story.id} className="aero-story-card">
                <div className="aero-story-img">
                  <img src={story.image} alt={story.author} />
                </div>
                <p className="aero-story-quote">{story.quote}</p>
                <div className="aero-story-author">{story.author}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="aero-section" id="faq">
        <div className="aero-container">
          <div className="aero-grid-3 aero-faq-layout">
            <div className="aero-faq-left">
              <h2 className="aero-faq-title">FAQ</h2>

              <div>
                <div className="aero-faq-cta-title">STILL HAVE QUESTIONS?</div>
                <p className="aero-faq-cta-copy">
                  Message {SITE_INFO.owner} directly for a quick roof estimate, inverter
                  check, AC service, or refrigerator repair in Karachi.
                </p>
                <a
                  href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I have a question about Rashid Solar services.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aero-lime-btn"
                  onClick={() => trackEvent('whatsapp_click', { location: 'faq' })}
                >
                  CONTACT ON WHATSAPP →
                </a>
              </div>
            </div>

            <div className="aero-span-2 aero-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div key={item.q} className="aero-faq-item">
                    <button
                      type="button"
                      className="aero-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span aria-hidden="true">{isOpen ? '⌃' : '⌄'}</span>
                    </button>
                    {isOpen && <div className="aero-faq-answer">{item.a}</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="aero-footer">
        <div className="aero-container">
          <div className="aero-footer-top">
            <p className="aero-footer-mission">
              RASHID SOLAR DESIGNS AND INSTALLS TURNKEY SOLAR SYSTEMS, INVERTERS, AC
              SERVICES &amp; REFRIGERATOR REPAIRS ACROSS MAURIPUR AND KARACHI.
            </p>

            <div>
              <div className="aero-footer-col-title">PAGES</div>
              <ul className="aero-footer-links">
                <li><a href="#top">HOME</a></li>
                <li><a href="#about">ABOUT</a></li>
                <li><a href="#solutions">SOLUTIONS</a></li>
                <li><a href="#projects">PROJECTS</a></li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">CONNECT</div>
              <ul className="aero-footer-links">
                <li>
                  <a
                    href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}!`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  >
                    WHATSAPP
                  </a>
                </li>
                <li><a href={`tel:+${SITE_INFO.whatsapp}`}>CALL DIRECT</a></li>
                <li><a href={`mailto:${SITE_INFO.email}`}>EMAIL GMAIL</a></li>
                <li><a href="#configurator">ESTIMATOR</a></li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">SOLUTIONS</div>
              <ul className="aero-footer-links">
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    RASHID 3KW BASE
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    RASHID 5KW SMART
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    RASHID 10KW PRO
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    AC &amp; FRIDGE CARE ↗
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">PAYMENTS</div>
              <ul className="aero-footer-links">
                <li><span>EASYPAISA: {SITE_INFO.easypaisa}</span></li>
                <li><span>MEEZAN: {SITE_INFO.meezanBank}</span></li>
                <li><span>TITLE: {SITE_INFO.owner.toUpperCase()}</span></li>
              </ul>
            </div>
          </div>

          <div className="aero-footer-mid">
            <div>
              <div className="aero-footer-contact">
                <div>{SITE_INFO.email.toUpperCase()}</div>
                <div>{SITE_INFO.phoneDisplay}</div>
                <div>{SITE_INFO.address.toUpperCase()}</div>
              </div>
              <div className="aero-footer-legal">
                <a href="#faq">WARRANTY &amp; SUPPORT</a>
                <a href="#configurator">COST ESTIMATOR</a>
              </div>
            </div>

            <div className="aero-footer-right-bar">
              <button
                type="button"
                className="aero-back-top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Back to top ↑
              </button>
              <span className="aero-copyright">© 2026 RASHID SOLAR</span>
            </div>
          </div>

          <div className="aero-footer-wordmark" aria-hidden="true">
            <span className="is-white">{SITE_INFO.brandFirst}</span>
            <span className="is-lime">{SITE_INFO.brandSecond}</span>
          </div>
        </div>
      </footer>

      {/* ─── CONSULTATION / TEAM MODAL ───────────────────────────────────── */}
      {modalMode && (
        <div
          className="aero-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalMode(null)}
        >
          <div className="aero-modal" onClick={(e) => e.stopPropagation()}>
            <div className="aero-modal-head">
              <strong style={{ fontSize: 15, textTransform: 'uppercase' }}>
                {modalMode === 'team'
                  ? `Muhammad Rashid — ${SITE_INFO.brandFirst} ${SITE_INFO.brandSecond}`
                  : 'Book a Visit on WhatsApp'}
              </strong>
              <button
                type="button"
                className="aero-modal-close"
                aria-label="Close"
                onClick={() => setModalMode(null)}
              >
                ✕
              </button>
            </div>

            {modalMode === 'team' ? (
              <div style={{ display: 'grid', gap: 14 }}>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>
                  Based in {SITE_INFO.address}. Hands-on specialist in solar systems,
                  hybrid inverters, split &amp; window ACs, and refrigerators.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src="/images/rashid.jpg"
                    alt={SITE_INFO.owner}
                    style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{SITE_INFO.owner.toUpperCase()}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {SITE_INFO.phoneDisplay} • {SITE_INFO.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="aero-lime-btn"
                  onClick={() => setModalMode('call')}
                >
                  Book a Visit →
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} style={{ display: 'grid', gap: 12 }}>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="aero-config-input"
                  value={callForm.name}
                  onChange={(e) => setCallForm((p) => ({ ...p, name: e.target.value }))}
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp (e.g. 0300 1234567)"
                  className="aero-config-input"
                  value={callForm.phone}
                  onChange={(e) => setCallForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder="Service Needed (Solar / Inverter / AC / Fridge) & Area"
                  className="aero-config-input"
                  value={callForm.note}
                  onChange={(e) => setCallForm((p) => ({ ...p, note: e.target.value }))}
                />
                <button type="submit" className="aero-lime-btn">
                  Send via WhatsApp →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
