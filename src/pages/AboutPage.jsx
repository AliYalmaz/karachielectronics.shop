import {
  AboutOwnerSection,
  HowItWorksSection,
  PageHero,
} from '../components/Sections'

export function AboutPage({ t, lang, navigate, setModalMode }) {
  const page = t.pages.about

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        desc={page.desc}
        actions={
          <button
            type="button"
            className="aero-lime-btn"
            onClick={() => navigate('/contact')}
          >
            {t.nav.bookCall} ↗
          </button>
        }
      />

      <AboutOwnerSection t={t} lang={lang} />

      <section className="aero-section">
        <div className="aero-container">
          <div className="aero-eyebrow">{page.valuesEyebrow}</div>
          <h2 className="aero-section-heading">{page.valuesHeading}</h2>

          <div className="aero-values-grid">
            {page.values.map((v) => (
              <article key={v.num} className="aero-value-card">
                <div className="aero-value-num">{v.num}</div>
                <h3 className="aero-value-title">{v.title}</h3>
                <p className="aero-value-desc">{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aero-section">
        <div className="aero-container">
          <div className="aero-eyebrow">{page.areasEyebrow}</div>
          <h2 className="aero-section-heading">{page.areasHeading}</h2>

          <div className="aero-areas-grid">
            {page.areas.map((area) => (
              <div key={area} className="aero-area-chip">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksSection t={t} onMeetTeam={() => setModalMode('team')} />
    </>
  )
}
