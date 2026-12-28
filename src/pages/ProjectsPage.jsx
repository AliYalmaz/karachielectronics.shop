import {
  BrandsSection,
  PageHero,
  StoriesSection,
} from '../components/Sections'

export function ProjectsPage({ t, navigate }) {
  const page = t.pages.projects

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
            {page.ctaSecondary} ↗
          </button>
        }
      />

      <BrandsSection t={t} />
      <StoriesSection t={t} />

      <section className="aero-section">
        <div className="aero-container">
          <div className="aero-cta-banner">
            <div>
              <h2 className="aero-cta-banner-title">{page.ctaTitle}</h2>
              <p className="aero-cta-banner-desc">{page.ctaDesc}</p>
            </div>
            <div className="aero-cta-banner-actions">
              <button
                type="button"
                className="aero-lime-btn"
                onClick={() => navigate('/solutions', 'configurator')}
              >
                {page.ctaPrimary}
              </button>
              <button
                type="button"
                className="aero-white-pill-btn"
                onClick={() => navigate('/contact')}
              >
                {page.ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
