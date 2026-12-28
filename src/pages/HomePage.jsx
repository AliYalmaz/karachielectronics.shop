import {
  AboutOwnerSection,
  BrandsSection,
  ConfiguratorSection,
  FaqSection,
  HowItWorksSection,
  SolutionsSection,
  StoriesSection,
} from '../components/Sections'
import TextLoop from '../components/reactbits/TextLoop'

export function HomePage({ t, lang, navigate, setModalMode }) {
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
          </div>
        </div>
      </section>

      {/* ─── BRANDED TEXT LOOP WAVE STRIP ────────────────────────────────── */}
      <div className="aero-textloop-band" aria-label="Rashid Solar Karachi">
        <TextLoop
          text="RASHID SOLAR ✦ KARACHI"
          shape="wave"
          speed={90}
          direction="forward"
          separator="✦"
          curviness={90}
          tilt={0}
          fontSize={46}
          fontWeight={800}
          letterSpacing={2}
          uppercase
          ribbon
          ribbonColor="#0D0C0A"
          color="#AAD901"
          ribbonWidth={86}
          edgeFade={0}
          cross={false}
          crossAngle={16}
          draggable={false}
          scrollBoost={0}
          outline={false}
          pauseOnHover
        />
      </div>

      <AboutOwnerSection t={t} lang={lang} />
      <HowItWorksSection t={t} onMeetTeam={() => setModalMode('team')} />
      <ConfiguratorSection t={t} />
      <SolutionsSection t={t} />
      <BrandsSection t={t} onViewDetails={() => navigate('/projects')} />
      <StoriesSection t={t} onAllProjects={() => navigate('/projects')} />
      <FaqSection t={t} />
    </>
  )
}
