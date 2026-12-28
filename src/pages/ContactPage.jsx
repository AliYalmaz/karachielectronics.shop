import { useState } from 'react'
import { trackEvent } from '@aptabase/web'
import { SITE_INFO } from '../data/siteData'
import { waLink } from '../utils/waLink'
import { FaqSection, PageHero } from '../components/Sections'
import SpecularButton from '../components/reactbits/SpecularButton'

export function ContactPage({ t }) {
  const page = t.pages.contact
  const [form, setForm] = useState({
    name: '',
    phone: '',
    serviceIdx: 0,
    area: '',
    note: '',
  })

  const selectedService = page.services[form.serviceIdx] || page.services[0]

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Assalam-o-Alaikum ${SITE_INFO.owner}, my name is ${form.name} (${form.phone}). Service: ${selectedService}. Area: ${form.area || 'Karachi'}. Details: ${form.note || 'Please contact me for a visit/quote.'}`
    trackEvent('whatsapp_click', { location: 'contact_page_form', service: selectedService })
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        desc={page.desc}
      />

      <section className="aero-section">
        <div className="aero-container">
          <div className="aero-contact-grid">
            <div className="aero-contact-form-card">
              <div className="aero-eyebrow" style={{ marginBottom: 10 }}>
                {page.formTitle}
              </div>
              <p className="aero-contact-form-sub">{page.formSub}</p>

              <form onSubmit={handleSubmit} className="aero-contact-form">
                <input
                  type="text"
                  required
                  placeholder={t.modal.namePlaceholder}
                  className="aero-config-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                />
                <input
                  type="tel"
                  required
                  placeholder={t.modal.phonePlaceholder}
                  className="aero-config-input"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <label className="aero-contact-label">
                  <span>{page.serviceLabel}</span>
                  <select
                    className="aero-config-input"
                    value={form.serviceIdx}
                    onChange={(e) => setForm((p) => ({ ...p, serviceIdx: Number(e.target.value) }))}
                  >
                    {page.services.map((svc, idx) => (
                      <option key={svc} value={idx}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </label>
                <input
                  type="text"
                  placeholder={page.areaPlaceholder}
                  className="aero-config-input"
                  value={form.area}
                  onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
                />
                <textarea
                  rows="3"
                  placeholder={t.modal.notePlaceholder}
                  className="aero-config-input"
                  value={form.note}
                  onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                />
                <SpecularButton
                  type="submit"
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
                >
                  <span>{t.modal.sendWaBtn}</span>
                </SpecularButton>
              </form>
            </div>

            <div className="aero-contact-info-col">
              <article className="aero-contact-card is-dark">
                <div className="aero-contact-card-eyebrow">{page.directTitle}</div>
                <div className="aero-contact-card-big">{SITE_INFO.phoneDisplay}</div>
                <div className="aero-contact-card-meta">{SITE_INFO.email}</div>
                <div className="aero-contact-card-actions">
                  <SpecularButton
                    size="sm"
                    radius={12}
                    tint="#AAD901"
                    tintOpacity={0.92}
                    textColor="#0D0C0A"
                    lineColor="#ffffff"
                    baseColor="#7ea100"
                    intensity={1}
                    idleIntensity={0.4}
                    glow={0.9}
                    followMouse
                    onClick={() => {
                      trackEvent('whatsapp_click', { location: 'contact_page_card' })
                      window.open(
                        waLink(`Assalam-o-Alaikum ${SITE_INFO.owner}, I would like to book a service in Karachi.`),
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }}
                  >
                    <span>{page.whatsappBtn}</span>
                  </SpecularButton>
                  <a href={`tel:+${SITE_INFO.whatsapp}`} className="aero-white-pill-btn">
                    {page.callNowBtn}
                  </a>
                </div>
              </article>

              <article className="aero-contact-card">
                <div className="aero-contact-card-eyebrow">{page.workshopTitle}</div>
                <div className="aero-contact-card-title">{t.brand.owner}</div>
                <p className="aero-contact-card-copy">{t.brand.address}</p>
                <div className="aero-contact-card-eyebrow" style={{ marginTop: 14 }}>
                  {page.hoursLabel}
                </div>
                <p className="aero-contact-card-copy">{page.hoursValue}</p>
              </article>

              <article className="aero-contact-card">
                <div className="aero-contact-card-eyebrow">{page.paymentsTitle}</div>
                <div className="aero-payment-list">
                  <div>
                    <strong>{t.footer.easypaisaLabel}:</strong> {SITE_INFO.easypaisa}
                  </div>
                  <div>
                    <strong>{t.footer.meezanLabel}:</strong> {SITE_INFO.meezanBank}
                  </div>
                  <div>
                    <strong>{t.footer.titleLabel}:</strong> {t.brand.owner}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <FaqSection t={t} />
    </>
  )
}
