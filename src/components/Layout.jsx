import { useState } from 'react'
import { trackEvent } from '@aptabase/web'
import { SITE_INFO } from '../data/siteData'
import { waLink } from '../utils/waLink'
import SquishSwitch from './reactbits/SquishSwitch'
import SpecularButton from './reactbits/SpecularButton'

export function Layout({
  t,
  lang,
  setLang,
  currentPath,
  navigate,
  modalMode,
  setModalMode,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [callForm, setCallForm] = useState({ name: '', phone: '', note: '' })

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/solutions', label: t.nav.solutions },
    { path: '/projects', label: t.nav.projects },
    { path: '/contact', label: t.nav.contact },
  ]

  const handleNavClick = (e, path, hash) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    setMobileMenuOpen(false)
    navigate(path, hash)
  }

  const handleBookSubmit = (e) => {
    e.preventDefault()
    const msg = `Assalam-o-Alaikum ${SITE_INFO.owner}, my name is ${callForm.name || 'Customer'} (${callForm.phone}). Requirement: ${callForm.note || 'Solar / AC / Refrigerator inspection'}.`
    trackEvent('whatsapp_click', { location: 'modal_form' })
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setModalMode(null)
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
            <a
              href="/"
              className="aero-logo"
              aria-label={`${t.brand.first} ${t.brand.second}`}
              onClick={(e) => handleNavClick(e, '/')}
            >
              <span className="aero-logo-top">{t.brand.first}</span>
              <span className="aero-logo-bottom">{t.brand.second}</span>
            </a>

            <nav className="aero-nav" aria-label="Primary Navigation">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={currentPath === item.path ? 'is-active' : ''}
                  aria-current={currentPath === item.path ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.path)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="aero-header-actions">
              <div className="aero-lang-switch-wrap" dir="ltr">
                <button
                  type="button"
                  className={`aero-lang-code ${lang === 'ur' ? 'is-active' : ''}`}
                  onClick={() => setLang('ur')}
                >
                  اردو
                </button>
                <SquishSwitch
                  checked={lang === 'en'}
                  onChange={(isEn) => setLang(isEn ? 'en' : 'ur')}
                  ariaLabel={t.langToggleAria}
                  trackColor="#0D0C0A"
                  trackOnColor="#AAD901"
                  thumbColor="#AAD901"
                  thumbOnColor="#0D0C0A"
                  width={56}
                  height={28}
                  radius={14}
                  speed={55}
                  stretch={38}
                />
                <button
                  type="button"
                  className={`aero-lang-code ${lang === 'en' ? 'is-active' : ''}`}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
              </div>
              <SpecularButton
                size="sm"
                radius={12}
                tint="#0D0C0A"
                tintOpacity={0.94}
                textColor="#FCFDFB"
                lineColor="#AAD901"
                baseColor="#3a3d35"
                intensity={1.1}
                idleIntensity={0.45}
                glow={1}
                followMouse
                onClick={() => {
                  trackEvent('book_a_call_click', { location: 'header' })
                  window.open(
                    waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I would like to book a call regarding Rashid Solar services.`),
                    '_blank',
                    'noopener,noreferrer'
                  )
                }}
              >
                <span>{t.nav.bookCall}</span>
                <span aria-hidden="true">↗</span>
              </SpecularButton>
            </div>

            <button
              type="button"
              className="aero-mobile-menu-btn"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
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
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={currentPath === item.path ? 'is-active' : ''}
                  aria-current={currentPath === item.path ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.path)}
                >
                  {item.label}
                </a>
              ))}
              <div className="aero-lang-switch-wrap" dir="ltr" style={{ justifyContent: 'flex-start' }}>
                <button
                  type="button"
                  className={`aero-lang-code ${lang === 'ur' ? 'is-active' : ''}`}
                  onClick={() => setLang('ur')}
                >
                  اردو
                </button>
                <SquishSwitch
                  checked={lang === 'en'}
                  onChange={(isEn) => setLang(isEn ? 'en' : 'ur')}
                  ariaLabel={t.langToggleAria}
                  trackColor="#0D0C0A"
                  trackOnColor="#AAD901"
                  thumbColor="#AAD901"
                  thumbOnColor="#0D0C0A"
                  width={56}
                  height={28}
                  radius={14}
                  speed={55}
                  stretch={38}
                />
                <button
                  type="button"
                  className={`aero-lang-code ${lang === 'en' ? 'is-active' : ''}`}
                  onClick={() => setLang('en')}
                >
                  EN
                </button>
              </div>
              <SpecularButton
                size="md"
                radius={12}
                tint="#0D0C0A"
                tintOpacity={0.94}
                textColor="#FCFDFB"
                lineColor="#AAD901"
                baseColor="#3a3d35"
                intensity={1.1}
                idleIntensity={0.45}
                glow={1}
                followMouse
                onClick={() => {
                  setMobileMenuOpen(false)
                  trackEvent('book_a_call_click', { location: 'mobile_menu' })
                  window.open(
                    waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I would like to book a call regarding Rashid Solar services.`),
                    '_blank',
                    'noopener,noreferrer'
                  )
                }}
              >
                <span>{t.nav.bookCall} ↗</span>
              </SpecularButton>
            </div>
          )}
        </div>
      </header>

      <main>{children}</main>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="aero-footer">
        <div className="aero-container">
          <div className="aero-footer-top">
            <p className="aero-footer-mission">{t.footer.mission}</p>

            <div>
              <div className="aero-footer-col-title">{t.footer.pagesTitle}</div>
              <ul className="aero-footer-links">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <a href={item.path} onClick={(e) => handleNavClick(e, item.path)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">{t.footer.connectTitle}</div>
              <ul className="aero-footer-links">
                <li>
                  <a
                    href={waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}!`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  >
                    {t.footer.whatsapp}
                  </a>
                </li>
                <li><a href={`tel:+${SITE_INFO.whatsapp}`}>{t.footer.callDirect}</a></li>
                <li><a href={`mailto:${SITE_INFO.email}`}>{t.footer.emailGmail}</a></li>
              </ul>
            </div>

            <div>
              <div className="aero-footer-col-title">{t.footer.paymentsTitle}</div>
              <ul className="aero-footer-links">
                <li><span>{t.footer.easypaisaLabel}: {SITE_INFO.easypaisa}</span></li>
                <li><span>{t.footer.meezanLabel}: {SITE_INFO.meezanBank}</span></li>
                <li><span>{t.footer.titleLabel}: {t.brand.owner}</span></li>
              </ul>
            </div>
          </div>

          <div className="aero-footer-mid">
            <div className="aero-footer-contact">
              <div>{SITE_INFO.email}</div>
              <div>{SITE_INFO.phoneDisplay}</div>
              <div>{t.brand.address}</div>
            </div>

            <div className="aero-footer-right-bar">
              <button
                type="button"
                className="aero-back-top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                {t.footer.backToTop}
              </button>
              <span className="aero-copyright">{t.footer.copyright}</span>
            </div>
          </div>

          <div className="aero-footer-wordmark" aria-hidden="true">
            <span className="is-white">{t.brand.first}</span>
            <span className="is-lime">{t.brand.second}</span>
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
                {modalMode === 'team' ? t.modal.teamTitle : t.modal.callTitle}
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
                  {t.modal.teamDesc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src="/images/rashid.jpg"
                    alt={t.brand.owner}
                    style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{t.brand.owner}</div>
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
                  {t.modal.bookVisitBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} style={{ display: 'grid', gap: 12 }}>
                <input
                  type="text"
                  required
                  placeholder={t.modal.namePlaceholder}
                  className="aero-config-input"
                  value={callForm.name}
                  onChange={(e) => setCallForm((p) => ({ ...p, name: e.target.value }))}
                />
                <input
                  type="tel"
                  required
                  placeholder={t.modal.phonePlaceholder}
                  className="aero-config-input"
                  value={callForm.phone}
                  onChange={(e) => setCallForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder={t.modal.notePlaceholder}
                  className="aero-config-input"
                  value={callForm.note}
                  onChange={(e) => setCallForm((p) => ({ ...p, note: e.target.value }))}
                />
                <button type="submit" className="aero-lime-btn">
                  {t.modal.sendWaBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
