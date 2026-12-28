import {
  BrandsSection,
  ConfiguratorSection,
  FaqSection,
  PageHero,
  SolutionsSection,
} from '../components/Sections'

export function SolutionsPage({ t, navigate }) {
  const page = t.pages.solutions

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
            onClick={() => {
              const el = document.getElementById('configurator')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {t.footer.estimatorLink} ↓
          </button>
        }
      />

      <SolutionsSection t={t} showQuoteButtons />
      <ConfiguratorSection t={t} />
      <BrandsSection t={t} onViewDetails={() => navigate('/projects')} />
      <FaqSection t={t} />
    </>
  )
}
