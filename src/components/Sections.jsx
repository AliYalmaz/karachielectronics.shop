import { useMemo, useState } from 'react'
import { trackEvent } from '@aptabase/web'
import { SITE_INFO } from '../data/siteData'
import { waLink } from '../utils/waLink'
import ProfileCard from './reactbits/ProfileCard'
import SpecularButton from './reactbits/SpecularButton'

const TEAM_AVATARS = [
  { id: 't1', label: 'MR', img: '/images/rashid.jpg' },
  { id: 't2', label: 'AK', img: null },
  { id: 't3', label: 'SL', img: null },
  { id: 't4', label: 'DK', img: null },
]

export function PageHero({ eyebrow, title, desc, actions }) {
  return (
    <section className="aero-page-hero">
      <div className="aero-container">
        <div className="aero-eyebrow">{eyebrow}</div>
        <div className="aero-page-hero-grid">
          <h1 className="aero-page-hero-title">{title}</h1>
          <div className="aero-page-hero-right">
            <p className="aero-page-hero-desc">{desc}</p>
            {actions && <div className="aero-page-hero-actions">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutOwnerSection({ t, lang = 'ur' }) {
  const openWhatsApp = (location) => {
    trackEvent('whatsapp_click', { location })
    window.open(
      waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I saw your profile on Rashid Solar and would like to discuss a service.`),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section className="aero-section aero-section-about" id="about">
      <div className="aero-container">
        <div className="aero-eyebrow">{t.about.eyebrow}</div>
        <h2 className="aero-section-heading">
          {t.about.headingLine1}
          <br />
          {t.about.headingLine2}
        </h2>

        <div className="aero-about-grid">
          <div className="aero-about-card-wrap">
            <ProfileCard
              name={t.about.badgeName}
              title={t.about.badgeRole}
              handle="rashidsolar"
              status={lang === 'ur' ? 'کراچی میں دستیاب' : 'Available in Karachi'}
              statusColor="#AAD901"
              contactText={lang === 'ur' ? 'رابطہ' : 'Contact'}
              avatarUrl="/images/rashid.jpg"
              miniAvatarUrl="/images/rashid.jpg"
              holo={0.75}
              glare={0.45}
              tiltStrength={11}
              parallax={7}
              radius={18}
              enableTilt
              intro
              showUserInfo
              theme="dark"
              onContactClick={() => openWhatsApp('owner_profile_card')}
            />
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
              <SpecularButton
                size="md"
                radius={12}
                tint="#0D0C0A"
                tintOpacity={0.95}
                textColor="#FCFDFB"
                lineColor="#AAD901"
                baseColor="#3a3d35"
                intensity={1.1}
                idleIntensity={0.45}
                glow={1}
                followMouse
                onClick={() => openWhatsApp('about_owner')}
              >
                <span>{t.about.cta} ↗</span>
              </SpecularButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HowItWorksSection({ t, onMeetTeam }) {
  const [howIndex, setHowIndex] = useState(0)
  const howSteps = t.how.steps
  const activeHowStep = howSteps[howIndex]
  const visibleHowCards = [
    howSteps[howIndex],
    howSteps[(howIndex + 1) % howSteps.length],
  ]

  const cycleHow = (dir) => {
    setHowIndex((prev) => (prev + dir + howSteps.length) % howSteps.length)
  }

  return (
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
                <span>/0{howSteps.length}</span>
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
            {t.how.metrics.map((m) => (
              <div key={m.val}>
                <div className="aero-metric-val">{m.val}</div>
                <div className="aero-metric-label">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="aero-team-copy-col">
            <h3 className="aero-team-heading">
              {t.how.teamHeadingLine1}
              <br />
              {t.how.teamHeadingLine2}
            </h3>
            <p className="aero-team-desc">{t.how.teamDesc}</p>
            <button
              type="button"
              className="aero-dark-btn"
              onClick={onMeetTeam}
            >
              {t.how.meetBtn}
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
            <div className="aero-experts-count">{t.how.expertsCount}</div>
            <div className="aero-experts-sub">{t.how.expertsSub}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ConfiguratorSection({ t }) {
  const [configStep, setConfigStep] = useState(0)
  const [configChoices, setConfigChoices] = useState({
    goal: 'consumption',
    property: 'residential',
    roof: 'flat',
    consumption: 'standard',
    storage: 'single',
  })

  const configSteps = t.configurator.steps
  const currentConfigStep = configSteps[configStep]
  const progressPercent = ((configStep + 1) / configSteps.length) * 100

  const estimatedQuote = useMemo(() => {
    const propBase = configChoices.property === 'commercial' ? 620000 : 285000
    const goalMult = configChoices.goal === 'monetization' ? 1.25 : 1.0
    const roofMult = configChoices.roof === 'pitched' ? 0.95 : 1.0
    const loadAdd = configChoices.consumption === 'high' ? 240000 : 95000
    const storageAdd = configChoices.storage === 'double' ? 195000 : 85000
    const total = Math.round((propBase + loadAdd) * goalMult * roofMult + storageAdd)
    const kw = configChoices.consumption === 'high' ? `10 ${t.configurator.kwUnit}` : `5 ${t.configurator.kwUnit}`
    return { total, kw }
  }, [configChoices, t.configurator.kwUnit])

  const handleSelectOption = (key, optionId) => {
    setConfigChoices((prev) => ({ ...prev, [key]: optionId }))
  }

  const handleNextConfigStep = () => {
    if (configStep < configSteps.length - 1) {
      setConfigStep((s) => s + 1)
    } else {
      const msg = `Assalam-o-Alaikum ${SITE_INFO.owner}, I used the Rashid Solar Configurator (${estimatedQuote.kw} system, approx Rs. ${estimatedQuote.total.toLocaleString()}). Please share a quote.`
      trackEvent('whatsapp_click', { location: 'configurator', kw: estimatedQuote.kw })
      window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section className="aero-configurator" id="configurator">
      <div className="aero-container">
        <div className="aero-config-topbar">
          <div className="aero-eyebrow" style={{ marginBottom: 0 }}>
            {t.configurator.eyebrow}
          </div>
          <div className="aero-config-steps-trail" aria-label="Configurator Steps">
            {configSteps.map((st, idx) => (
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
                {configStep < configSteps.length - 1
                  ? t.configurator.nextBtn
                  : t.configurator.sendBtn}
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
                  {t.configurator.recLabel} ({estimatedQuote.kw})
                </div>
                <div className="aero-config-estimate-price">
                  {t.configurator.currency} {estimatedQuote.total.toLocaleString()}
                </div>
                <div className="aero-option-sub" style={{ opacity: 1, color: 'var(--muted)' }}>
                  {t.configurator.recNote}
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
                {t.configurator.overlayLabel}
              </div>
              <div className="aero-config-progress-row">
                <span>{currentConfigStep.step}</span>
                <div className="aero-config-progress-track">
                  <div
                    className="aero-config-progress-fill"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span>0{configSteps.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SolutionsSection({ t, showQuoteButtons = false }) {
  const [activeCategory, setActiveCategory] = useState('residential')
  const systemCategories = t.solutions.categories
  const systemsCatalog = t.solutions.catalog
  const activeProducts = systemsCatalog[activeCategory] || systemsCatalog.residential

  const cycleCategory = (dir) => {
    const idx = systemCategories.findIndex((c) => c.id === activeCategory)
    const next = (idx + dir + systemCategories.length) % systemCategories.length
    setActiveCategory(systemCategories[next].id)
  }

  return (
    <section className="aero-section" id="solutions">
      <div className="aero-container">
        <div className="aero-grid-3 aero-solutions-layout">
          <div className="aero-solutions-left">
            <div>
              <div className="aero-eyebrow">{t.solutions.eyebrow}</div>
              <h3 className="aero-solutions-subtitle">
                {t.solutions.subtitleLine1}
                <br />
                {t.solutions.subtitleLine2}
              </h3>
            </div>

            <p className="aero-solutions-note">{t.solutions.note}</p>
          </div>

          <div className="aero-span-2">
            <h2 className="aero-solutions-title">{t.solutions.title}</h2>

            <div className="aero-filter-bar">
              <div className="aero-filter-pills">
                {systemCategories.map((cat) => (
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
                  {showQuoteButtons && (
                    <a
                      href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I am interested in ${item.name} (${item.price}). Please share details.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="aero-product-cta"
                      onClick={() => trackEvent('whatsapp_click', { location: 'solutions_page', item: item.id })}
                    >
                      {t.pages.solutions.quoteBtn}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function BrandsSection({ t, onViewDetails }) {
  const [activeBrandId, setActiveBrandId] = useState('huawei')
  const globalBrands = t.brands.items
  const activeBrand =
    globalBrands.find((b) => b.id === activeBrandId) || globalBrands[2]

  return (
    <section className="aero-section" id="brands">
      <div className="aero-container">
        <div className="aero-brands-top">
          <div>
            <div className="aero-eyebrow" style={{ marginBottom: 10 }}>
              {t.brands.eyebrow}
            </div>
            <h2 className="aero-section-heading">
              {t.brands.headingLine1}
              <br />
              {t.brands.headingLine2}
            </h2>
          </div>

          {onViewDetails && (
            <button
              type="button"
              className="aero-text-link"
              onClick={onViewDetails}
            >
              {t.brands.viewDetails}
            </button>
          )}
        </div>

        <div className="aero-brands-bar">
          <div className="aero-brand-tabs" role="tablist" aria-label="Tier 1 Brands">
            {globalBrands.map((brand, idx) => (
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
  )
}

export function StoriesSection({ t, onAllProjects }) {
  const clientStories = t.stories.items

  return (
    <section className="aero-section" id="projects">
      <div className="aero-container">
        <div className="aero-stories-top">
          <div className="aero-eyebrow" style={{ marginBottom: 0 }}>
            {t.stories.eyebrow}
          </div>
          {onAllProjects && (
            <button
              type="button"
              className="aero-text-link"
              onClick={onAllProjects}
            >
              {t.stories.allProjects}
            </button>
          )}
        </div>

        <div className="aero-stories-grid">
          {clientStories.map((story) => (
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
  )
}

export function FaqSection({ t }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const faqItems = t.faq.items

  return (
    <section className="aero-section" id="faq">
      <div className="aero-container">
        <div className="aero-grid-3 aero-faq-layout">
          <div className="aero-faq-left">
            <h2 className="aero-faq-title">{t.faq.title}</h2>

            <div>
              <div className="aero-faq-cta-title">{t.faq.ctaTitle}</div>
              <p className="aero-faq-cta-copy">{t.faq.ctaCopy}</p>
              <SpecularButton
                size="md"
                radius={12}
                tint="#0D0C0A"
                tintOpacity={0.95}
                textColor="#FCFDFB"
                lineColor="#AAD901"
                baseColor="#3a3d35"
                intensity={1.1}
                idleIntensity={0.45}
                glow={1}
                followMouse
                onClick={() => {
                  trackEvent('whatsapp_click', { location: 'faq' })
                  window.open(
                    waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I have a question about Rashid Solar services.`),
                    '_blank',
                    'noopener,noreferrer'
                  )
                }}
              >
                <span>{t.faq.ctaBtn}</span>
              </SpecularButton>
            </div>
          </div>

          <div className="aero-span-2 aero-faq-list">
            {faqItems.map((item, idx) => {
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
  )
}
