import { useMemo, useState } from 'react'
import {
  CLIENT_STORIES,
  CONFIGURATOR_STEPS,
  FAQ_ITEMS,
  GLOBAL_BRANDS,
  HOW_IT_WORKS_STEPS,
  SYSTEM_CATEGORIES,
  SYSTEMS_CATALOG,
} from './data/siteData'

const TEAM_AVATARS = [
  { id: 't1', label: 'MR', img: '/images/rashid.jpg' },
  { id: 't2', label: 'AK', img: null },
  { id: 't3', label: 'SL', img: null },
  { id: 't4', label: 'DK', img: null },
]

export default function App() {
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
  const [callSubmitted, setCallSubmitted] = useState(false)
  const [callForm, setCallForm] = useState({ name: '', phone: '', note: '' })

  const activeHowStep = HOW_IT_WORKS_STEPS[howIndex]
  const visibleHowCards = [
    HOW_IT_WORKS_STEPS[howIndex],
    HOW_IT_WORKS_STEPS[(howIndex + 1) % HOW_IT_WORKS_STEPS.length],
  ]

  const currentConfigStep = CONFIGURATOR_STEPS[configStep]
  const progressPercent = ((configStep + 1) / CONFIGURATOR_STEPS.length) * 100

  const estimatedQuote = useMemo(() => {
    const propBase = configChoices.property === 'commercial' ? 9800 : 4200
    const goalMult = configChoices.goal === 'monetization' ? 1.25 : 1.0
    const roofMult = configChoices.roof === 'pitched' ? 0.95 : 1.0
    const loadAdd = configChoices.consumption === 'high' ? 3600 : 1200
    const storageAdd = configChoices.storage === 'double' ? 3200 : 1400
    const total = Math.round((propBase + loadAdd) * goalMult * roofMult + storageAdd)
    const kw = configChoices.consumption === 'high' ? '15 kW' : '6 kW'
    return { total, kw }
  }, [configChoices])

  const activeProducts = SYSTEMS_CATALOG[activeCategory] || SYSTEMS_CATALOG.residential
  const activeBrand =
    GLOBAL_BRANDS.find((b) => b.id === activeBrandId) || GLOBAL_BRANDS[2]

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
      setModalMode('call')
    }
  }

  const handleBookSubmit = (e) => {
    e.preventDefault()
    setCallSubmitted(true)
  }

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="aero-page" id="top">
      {/* ─── HEADER ──────────────────────────────────────────────────────── */}
      <header className="aero-header">
        <div className="aero-container">
          <div className="aero-header-inner">
            <a href="#top" className="aero-logo" aria-label="Aero Solar Home">
              <span className="aero-logo-top">AERO</span>
              <span className="aero-logo-bottom">SOLAR</span>
            </a>

            <nav className="aero-nav" aria-label="Primary Navigation">
              <a href="#top">HOME</a>
              <a href="#about">ABOUT</a>
              <a href="#solutions">SOLUTIONS</a>
              <a href="#projects">PROJECTS</a>
            </nav>

            <div className="aero-header-actions">
              <button
                type="button"
                className="aero-book-btn"
                onClick={() => {
                  setCallSubmitted(false)
                  setModalMode('call')
                }}
              >
                <span>Book a call</span>
                <span aria-hidden="true">↗</span>
              </button>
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
              <a href="#top" onClick={() => setMobileMenuOpen(false)}>HOME</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>ABOUT</a>
              <a href="#solutions" onClick={() => setMobileMenuOpen(false)}>SOLUTIONS</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)}>PROJECTS</a>
              <button
                type="button"
                className="aero-lime-btn"
                onClick={() => {
                  setMobileMenuOpen(false)
                  setCallSubmitted(false)
                  setModalMode('call')
                }}
              >
                Book a call ↗
              </button>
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
                <div className="aero-warranty-num">10+</div>
                <div className="aero-warranty-label">Years of full warranty</div>
              </div>
            </div>

            <h1 className="aero-hero-title">
              SOLAR SOLUTIONS
              <br />
              FOR HOMES AND
              <br />
              ENTERPRISES
            </h1>

            <div className="aero-hero-right">
              <p className="aero-hero-desc">
                We design and deploy advanced digital solar solutions for commercial
                enterprises, shifting global frameworks toward intelligent, complete
                smart power independence.
              </p>
              <button
                type="button"
                className="aero-lime-btn"
                onClick={() => scrollToSection('solutions')}
              >
                Explore Solutions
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
                    Average drop in standard commercial power costs.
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
                <img src="/images/rashid.jpg" alt="Aero Solar lead engineer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section className="aero-section" id="about">
        <div className="aero-container">
          <div className="aero-eyebrow">HOW IT WORKS</div>

          <div className="aero-grid-3 aero-how-header">
            <h2 className="aero-section-heading">
              FROM SUNSHINE TO
              <br />
              ENERGY INDEPENDENCE
            </h2>
            <div />
            <p className="aero-how-sub">
              We design next-generation solar architecture for industries. We deploy
              intelligent smart grids for total energy autonomy.
            </p>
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
                <div className="aero-metric-val">3.8 Yrs</div>
                <div className="aero-metric-label">Average commercial project payback period.</div>
              </div>
              <div>
                <div className="aero-metric-val">25+ Yrs</div>
                <div className="aero-metric-label">Guaranteed lifespan of hardware infrastructure.</div>
              </div>
              <div>
                <div className="aero-metric-val">&lt;24 Hrs</div>
                <div className="aero-metric-label">Turnaround time for tailored commercial estimates.</div>
              </div>
            </div>

            <div className="aero-team-copy-col">
              <h3 className="aero-team-heading">
                DRIVING GLOBAL ENERGY INDEPENDENCE
                <br />
                PASSIONATE ABOUT SOLAR ADOPTION.
              </h3>
              <p className="aero-team-desc">
                We design next-generation solar architecture for top commercial
                industries, shifting global brands toward smart, high-performance and
                absolute independence.
              </p>
              <button
                type="button"
                className="aero-dark-btn"
                onClick={() => setModalMode('team')}
              >
                MEET THE TEAM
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
              <div className="aero-experts-count">52 ENERGY EXPERTS</div>
              <div className="aero-experts-sub">Are ready to assist you</div>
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
                    : 'Request Detailed Quote →'}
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
                    RECOMMENDED TURNKEY PACKAGE ({estimatedQuote.kw})
                  </div>
                  <div className="aero-config-estimate-price">
                    ${estimatedQuote.total.toLocaleString()}
                  </div>
                  <div className="aero-option-sub" style={{ opacity: 1, color: 'var(--muted)' }}>
                    Includes Tier 1 monocrystalline array, smart hybrid inverter, LiFePO4
                    battery storage, mounting hardware &amp; full commissioning.
                  </div>
                </div>
              )}
            </div>

            <div className="aero-config-visual">
              <img
                src="/images/configurator-villa.jpg"
                alt="Modern solar-powered architecture"
              />
              <div className="aero-config-overlay">
                <div className="aero-config-overlay-label">
                  INTEGRATED SOLAR COST CONFIGURATOR &amp; EFFICIENCY ANALYTICS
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
                  INNOVATION
                  <br />
                  AUTOMATION
                </h3>
              </div>

              <p className="aero-solutions-note">
                Our engineering team designs and deploys fully optimized, turnkey solar
                infrastructure packages tailored for next-generation energy autonomy.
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
                  Our engineering team is ready to provide a full technical consultation
                  regarding your specific roof architecture.
                </p>
                <button
                  type="button"
                  className="aero-lime-btn"
                  onClick={() => {
                    setCallSubmitted(false)
                    setModalMode('call')
                  }}
                >
                  CONTACT AN EXPERT →
                </button>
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
              WE DESIGN AND INSTALL TURNKEY SOLAR SYSTEMS FOR HOMES AND BUSINESSES,
              CUTTING YOUR BILLS AND BRINGING LASTING ENERGY INDEPENDENCE.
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
              <div className="aero-footer-col-title">SOCIAL</div>
              <ul className="aero-footer-links">
                <li><a href="#top">INSTAGRAM</a></li>
                <li><a href="#top">YOUTUBE</a></li>
                <li><a href="#top">TELEGRAM</a></li>
                <li><a href="#top">LINKEDIN</a></li>
                <li><a href="#top">FACEBOOK</a></li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">CATALOG</div>
              <ul className="aero-footer-links">
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    AERO BASE
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    AERO SMART
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    AERO PRO
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('solutions')}>
                    AERO SYSTEMS ↗
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">SERVICES</div>
              <ul className="aero-footer-links">
                <li><a href="#faq">GREEN TARIFF</a></li>
                <li><a href="#faq">LEGAL DOCS</a></li>
                <li><a href="#configurator">GRID CONNECTION</a></li>
              </ul>
            </div>
          </div>

          <div className="aero-footer-mid">
            <div>
              <div className="aero-footer-contact">
                <div>HELLO@AEROSOLAR.COM</div>
                <div>+380 440 00 00 00</div>
                <div>KYIV REGION UKRAINE</div>
              </div>
              <div className="aero-footer-legal">
                <a href="#top">PRIVACY POLICY</a>
                <a href="#top">PUBLIC OFFER</a>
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
              <span className="aero-copyright">© 2026 AERO SOLAR</span>
            </div>
          </div>

          <div className="aero-footer-wordmark" aria-hidden="true">
            <span className="is-white">AERO</span>
            <span className="is-lime">SOLAR</span>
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
                {modalMode === 'team' ? 'Aero Solar Engineering Team' : 'Book a Call'}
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
                  Our 52 certified solar architects, electrical engineers, and grid
                  automation specialists deliver turnkey residential and commercial
                  installations.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src="/images/rashid.jpg"
                    alt="Lead Engineer"
                    style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>LEAD ENGINEERING DESK</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                      Tier 1 Certified Infrastructure • 24h Estimate Turnaround
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="aero-lime-btn"
                  onClick={() => {
                    setCallSubmitted(false)
                    setModalMode('call')
                  }}
                >
                  Schedule Consultation →
                </button>
              </div>
            ) : callSubmitted ? (
              <div style={{ display: 'grid', gap: 14 }}>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>
                  Thank you, <strong>{callForm.name || 'Partner'}</strong>. An Aero Solar
                  engineer will reach out within 24 hours with a tailored roof &amp; load
                  assessment.
                </p>
                <button
                  type="button"
                  className="aero-dark-btn"
                  onClick={() => setModalMode(null)}
                >
                  Done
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
                  placeholder="Phone Number"
                  className="aero-config-input"
                  value={callForm.phone}
                  onChange={(e) => setCallForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder="Project Type (Home / Enterprise)"
                  className="aero-config-input"
                  value={callForm.note}
                  onChange={(e) => setCallForm((p) => ({ ...p, note: e.target.value }))}
                />
                <button type="submit" className="aero-lime-btn">
                  Confirm Call Request →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
