import { useCallback, useEffect, useState } from 'react'
import { trackEvent } from '@aptabase/web'
import { TRANSLATIONS } from './data/translations'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { SolutionsPage } from './pages/SolutionsPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ContactPage } from './pages/ContactPage'

const VALID_ROUTES = ['/', '/about', '/solutions', '/projects', '/contact']

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  const trimmed = pathname.replace(/\/+$/, '') || '/'
  return VALID_ROUTES.includes(trimmed) ? trimmed : '/'
}

export default function App() {
  const [lang, setLang] = useState('ur')
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  )
  const [modalMode, setModalMode] = useState(null) // null | 'call' | 'team'
  const t = TRANSLATIONS[lang]

  const navigate = useCallback((toPath, hash = '') => {
    const nextPath = normalizePath(toPath)
    const targetUrl = hash ? `${nextPath}#${hash}` : nextPath

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl)
    }

    setCurrentPath(nextPath)
    trackEvent('page_view', { path: nextPath })

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const titleMap = {
      '/': t.pageTitle,
      '/about': t.pages.about.docTitle,
      '/solutions': t.pages.solutions.docTitle,
      '/projects': t.pages.projects.docTitle,
      '/contact': t.pages.contact.docTitle,
    }
    document.title = titleMap[currentPath] || t.pageTitle
    document.documentElement.lang = lang
  }, [lang, currentPath, t])

  useEffect(() => {
    const els = document.querySelectorAll('.aero-section, .aero-configurator')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [currentPath])

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage t={t} lang={lang} navigate={navigate} setModalMode={setModalMode} />
      case '/solutions':
        return <SolutionsPage t={t} navigate={navigate} />
      case '/projects':
        return <ProjectsPage t={t} navigate={navigate} />
      case '/contact':
        return <ContactPage t={t} />
      case '/':
      default:
        return <HomePage t={t} lang={lang} navigate={navigate} setModalMode={setModalMode} />
    }
  }

  return (
    <Layout
      t={t}
      lang={lang}
      setLang={setLang}
      currentPath={currentPath}
      navigate={navigate}
      modalMode={modalMode}
      setModalMode={setModalMode}
    >
      {renderPage()}
    </Layout>
  )
}
