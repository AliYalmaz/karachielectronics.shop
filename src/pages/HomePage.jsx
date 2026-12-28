import {
  AboutOwnerSection,
  BrandsSection,
  ConfiguratorSection,
  FaqSection,
  HowItWorksSection,
  SolutionsSection,
  StoriesSection,
} from '../components/Sections'

export function HomePage({ t, navigate, setModalMode }) {
  return (
    <>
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
                onClick={() => navigate('/solutions')}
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
                  <div className="aero-hero-stat-num">{t.hero.statNum}</div>
                  <div className="aero-hero-stat-copy">{t.hero.statCopy}</div>
                </div>
                <button
                  type="button"
                  className="aero-white-pill-btn"
                  onClick={() => navigate('/solutions', 'configurator')}
                >
                  {t.hero.statBtn}
                </button>
              </div>
              <div className="aero-hero-stat-portrait">
                <img src="/images/bg-solar.jpg" alt="Smart Hybrid Solar System" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutOwnerSection t={t} />
      <HowItWorksSection t={t} onMeetTeam={() => setModalMode('team')} />
      <ConfiguratorSection t={t} />
      <SolutionsSection t={t} />
      <BrandsSection t={t} onViewDetails={() => navigate('/projects')} />
      <StoriesSection t={t} onAllProjects={() => navigate('/projects')} />
      <FaqSection t={t} />
    </>
  )
}
