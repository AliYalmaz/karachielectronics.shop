import { useEffect, useState } from 'react'

const SITE = {
  name: 'Rashid Solar',
  whatsapp: '923008868819',
  phoneDisplay: '+92 300 8868819',
  email: 'info@rashidsolar.pk',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Musharaf+Colony+Hawks+Bay+Road+Mauripur+Karachi',
}
const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

const T = {
  en: {
    dir: 'ltr', switch: 'اردو',
    nav: [['services', 'Services'], ['process', 'How it works'], ['areas', 'Areas'], ['faq', 'FAQ'], ['contact', 'Contact']],
    call: 'Call now', whatsapp: 'WhatsApp us',
    eyebrow: 'Mauripur, Hawks Bay Road, Karachi',
    h1: 'Solar, Inverter & AC experts in Karachi.',
    lead: 'Solar installation, solar panel washing, inverter repair and AC repair at your doorstep — honest advice, quality work and quick response.',
    cta1: 'Get free quote on WhatsApp', cta2: 'See our services',
    stats: [['5', 'Core services'], ['Home & shop', 'Residential & commercial'], ['WhatsApp', 'Quick quotes']],
    svcEyebrow: 'What we do', svcTitle: 'Our services', svcCta: 'Ask on WhatsApp',
    services: [
      ['Solar Installation', 'Complete solar system design and installation for homes, shops and offices — panels, structure, wiring and inverter setup.', 'Hi, I want a solar installation quote.'],
      ['Inverter Repair & Installation', 'Inverter fault finding, repair, replacement and new installation with proper battery and load matching.', 'Hi, I need inverter repair or installation.'],
      ['Solar Panel Wash', 'Professional panel cleaning to remove dust and dirt so your system gives better output.', 'Hi, I want to book solar panel washing.'],
      ['Solar System Repair', 'Troubleshooting low output, wiring, fuses, charge controllers and other solar system problems.', 'Hi, my solar system needs repair.'],
      ['AC Repair & Service', 'AC checkup, gas filling, cleaning, cooling issues and repair for split and window ACs.', 'Hi, I need AC repair or service.'],
    ],
    procEyebrow: 'Simple process', procTitle: 'How it works',
    steps: [['Message us', 'Send your problem or requirement on WhatsApp, with photos if possible.'], ['Inspection & quote', 'We check the job and tell you the cost clearly before starting.'], ['Work done', 'Our technician completes the job and explains how to look after your system.']],
    whyTitle: 'Why choose Rashid Solar',
    why: [['Local team', 'Based in Mauripur — close to you in Karachi.'], ['Clear pricing', 'You know the cost before work begins.'], ['One roof', 'Solar, inverter and AC under one trusted service.']],
    areasEyebrow: 'Service area', areasTitle: 'Serving Mauripur & nearby Karachi',
    areasText: 'We are located in Musharaf Colony, Hawks Bay Road, Mauripur. We serve nearby areas including:',
    areas: ['Mauripur', 'Hawks Bay Road', 'Musharaf Colony', 'Keamari', 'Baldia Town', 'SITE Area', 'Lyari', 'Orangi Town'],
    areasNote: 'Not on the list? Message us — we may still be able to help.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['How much does solar installation cost in Karachi?', 'The price depends on your load, system size and inverter/battery choice. Send your monthly bill or appliance list on WhatsApp and we will give you a clear quote.'],
      ['Why should I wash my solar panels?', 'Dust and dirt reduce the sunlight reaching the cells. Regular cleaning helps your system produce its best output, especially in Karachi’s dusty weather.'],
      ['Do you repair all inverter brands?', 'We repair most common inverters. Message us the brand, model and fault, and we will confirm whether we can help.'],
      ['Do you offer AC repair at home?', 'Yes, our technician can visit your home or shop for AC checkup, cleaning, gas filling and repairs.'],
    ],
    contactEyebrow: 'Get in touch', contactTitle: 'Contact Rashid Solar',
    addrH: 'Address', addr: 'Musharaf Colony, Hawks Bay Road, Mauripur, Karachi', map: 'Open in Google Maps',
    phoneH: 'Call / WhatsApp', emailH: 'Email',
    rights: 'All rights reserved.', floating: 'WhatsApp',
    alt: 'Illustration of a solar panel under the sun',
  },
  ur: {
    dir: 'rtl', switch: 'English',
    nav: [['services', 'خدمات'], ['process', 'طریقہ کار'], ['areas', 'علاقے'], ['faq', 'سوالات'], ['contact', 'رابطہ']],
    call: 'ابھی کال کریں', whatsapp: 'واٹس ایپ کریں',
    eyebrow: 'مواری پور، ہاکس بے روڈ، کراچی',
    h1: 'کراچی میں سولر، انورٹر اور اے سی کی بہترین سروس۔',
    lead: 'سولر انسٹالیشن، سولر پینل کی صفائی، انورٹر ریپئرنگ اور اے سی ریپئرنگ آپ کے دروازے پر — ایماندار مشورہ، معیاری کام اور فوری رسپانس۔',
    cta1: 'واٹس ایپ پر مفت کوٹیشن لیں', cta2: 'ہماری خدمات دیکھیں',
    stats: [['5', 'بنیادی خدمات'], ['گھر اور دکان', 'رہائشی اور کمرشل'], ['واٹس ایپ', 'فوری کوٹیشن']],
    svcEyebrow: 'ہم کیا کرتے ہیں', svcTitle: 'ہماری خدمات', svcCta: 'واٹس ایپ پر پوچھیں',
    services: [
      ['سولر انسٹالیشن', 'گھروں، دکانوں اور دفاتر کے لیے مکمل سولر سسٹم کی ڈیزائننگ اور انسٹالیشن — پینلز، اسٹرکچر، وائرنگ اور انورٹر سیٹ اپ۔', 'السلام علیکم، مجھے سولر انسٹالیشن کی کوٹیشن چاہیے۔'],
      ['انورٹر ریپئرنگ اور انسٹالیشن', 'انورٹر کی خرابی کی تشخیص، مرمت، تبدیلی اور نئی انسٹالیشن، بیٹری اور لوڈ کے مطابق۔', 'السلام علیکم، مجھے انورٹر کی ریپئرنگ یا انسٹالیشن چاہیے۔'],
      ['سولر پینل واش', 'پینلز کی پروفیشنل صفائی تاکہ مٹی ہٹے اور آپ کا سسٹم بہتر پیداوار دے۔', 'السلام علیکم، مجھے سولر پینل واش بُک کرنا ہے۔'],
      ['سولر سسٹم کی مرمت', 'کم پیداوار، وائرنگ، فیوز، چارج کنٹرولر اور سولر سسٹم کے دیگر مسائل کا حل۔', 'السلام علیکم، میرے سولر سسٹم کی مرمت کرانی ہے۔'],
      ['اے سی ریپئرنگ اور سروس', 'اسپلٹ اور ونڈو اے سی کی چیکنگ، گیس فلنگ، صفائی، کولنگ کے مسائل اور مرمت۔', 'السلام علیکم، مجھے اے سی کی ریپئرنگ یا سروس چاہیے۔'],
    ],
    procEyebrow: 'آسان طریقہ', procTitle: 'طریقہ کار',
    steps: [['ہمیں پیغام کریں', 'اپنا مسئلہ یا ضرورت واٹس ایپ پر بھیجیں، ممکن ہو تو تصاویر بھی۔'], ['معائنہ اور کوٹیشن', 'ہم کام دیکھ کر کام شروع کرنے سے پہلے واضح قیمت بتاتے ہیں۔'], ['کام مکمل', 'ہمارا ٹیکنیشن کام مکمل کرتا ہے اور سسٹم کی دیکھ بھال کا طریقہ بتاتا ہے۔']],
    whyTitle: 'راشد سولر کیوں؟',
    why: [['مقامی ٹیم', 'مواری پور میں موجود — کراچی میں آپ کے قریب۔'], ['واضح قیمت', 'کام شروع ہونے سے پہلے آپ کو لاگت معلوم ہوتی ہے۔'], ['ایک ہی جگہ', 'سولر، انورٹر اور اے سی — ایک قابلِ اعتماد سروس۔']],
    areasEyebrow: 'سروس ایریا', areasTitle: 'مواری پور اور کراچی کے قریبی علاقے',
    areasText: 'ہم مشرف کالونی، ہاکس بے روڈ، مواری پور میں موجود ہیں اور قریبی علاقوں میں سروس دیتے ہیں، جن میں شامل ہیں:',
    areas: ['مواری پور', 'ہاکس بے روڈ', 'مشرف کالونی', 'کیماڑی', 'بلدیہ ٹاؤن', 'سائٹ ایریا', 'لیاری', 'اورنگی ٹاؤن'],
    areasNote: 'آپ کا علاقہ فہرست میں نہیں؟ ہمیں پیغام کریں — شاید ہم پھر بھی مدد کر سکیں۔',
    faqTitle: 'اکثر پوچھے جانے والے سوالات',
    faq: [
      ['کراچی میں سولر انسٹالیشن کتنے کی ہوتی ہے؟', 'قیمت آپ کے لوڈ، سسٹم کے سائز اور انورٹر/بیٹری کے انتخاب پر منحصر ہے۔ ماہانہ بل یا آلات کی فہرست واٹس ایپ پر بھیجیں، ہم واضح کوٹیشن دیں گے۔'],
      ['سولر پینل کیوں دھونے چاہئیں؟', 'مٹی اور گرد سورج کی روشنی کو سیلز تک پہنچنے سے روکتی ہے۔ باقاعدہ صفائی سے، خاص طور پر کراچی کے گرد آلود موسم میں، سسٹم بہتر پیداوار دیتا ہے۔'],
      ['کیا آپ ہر برانڈ کا انورٹر ٹھیک کرتے ہیں؟', 'ہم زیادہ تر عام انورٹرز ٹھیک کرتے ہیں۔ برانڈ، ماڈل اور خرابی بتائیں، ہم تصدیق کر دیں گے۔'],
      ['کیا آپ گھر پر اے سی ریپئرنگ کرتے ہیں؟', 'جی ہاں، ہمارا ٹیکنیشن آپ کے گھر یا دکان پر آ کر اے سی کی چیکنگ، صفائی، گیس فلنگ اور مرمت کرتا ہے۔'],
    ],
    contactEyebrow: 'رابطہ کریں', contactTitle: 'راشد سولر سے رابطہ',
    addrH: 'پتہ', addr: 'مشرف کالونی، ہاکس بے روڈ، مواری پور، کراچی', map: 'گوگل میپس میں کھولیں',
    phoneH: 'کال / واٹس ایپ', emailH: 'ای میل',
    rights: 'جملہ حقوق محفوظ ہیں۔', floating: 'واٹس ایپ',
    alt: 'سورج کے نیچے سولر پینل کی تصویر',
  },
}

const icons = ['☀', '⚡', '✦', '⚙', '❄']

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'en' } catch { return 'en' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const t = T[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang, t.dir])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ;['services', 'process', 'areas', 'faq', 'contact'].forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); io.disconnect() }
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={scrolled ? 'header scrolled' : 'header'}>
        <a className="brand" href="#top" onClick={close} aria-label={`${SITE.name} – home`}>
          <span className="brand-mark" aria-hidden="true">☀</span>
          <span>{lang === 'ur' ? 'راشد' : 'Rashid'}<span>{lang === 'ur' ? ' سولر' : ' Solar'}</span></span>
        </a>
        <nav id="primary-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary">
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined} aria-current={active === id ? 'true' : undefined} onClick={close}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="lang-button" onClick={() => setLang(lang === 'en' ? 'ur' : 'en')} lang={lang === 'en' ? 'ur' : 'en'}>{t.switch}</button>
          <a className="call-button" href={`tel:+${SITE.whatsapp}`}>{t.call}</a>
          <button type="button" className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((v) => !v)}><span /><span /></button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> {t.eyebrow}</p>
            <h1 id="hero-title">{t.h1}</h1>
            <p className="hero-description">{t.lead}</p>
            <div className="hero-actions">
              <a className="primary-button" href={wa('Hi, I need a quote.')} target="_blank" rel="noopener noreferrer">{t.cta1} <span aria-hidden="true">→</span></a>
              <a className="text-button" href="#services">{t.cta2} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-stats">
              {t.stats.map(([a, b]) => <div key={b}><strong>{a}</strong><span>{b}</span></div>)}
            </div>
          </div>
          <div className="hero-visual" role="img" aria-label={t.alt}>
            <svg viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="300" cy="90" r="46" fill="#f5b301" />
              <g stroke="#f5b301" strokeWidth="5" strokeLinecap="round">
                {Array.from({ length: 12 }).map((_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={300 + Math.cos(a) * 62} y1={90 + Math.sin(a) * 62} x2={300 + Math.cos(a) * 82} y2={90 + Math.sin(a) * 82} /> })}
              </g>
              <g transform="translate(60 170) skewX(-12)">
                <rect width="250" height="150" rx="8" fill="#16335b" stroke="#cfd8e3" strokeWidth="6" />
                {[1, 2, 3, 4].map((i) => <line key={'v' + i} x1={i * 50} y1="0" x2={i * 50} y2="150" stroke="#cfd8e3" strokeWidth="2" />)}
                {[1, 2].map((i) => <line key={'h' + i} x1="0" y1={i * 50} x2="250" y2={i * 50} stroke="#cfd8e3" strokeWidth="2" />)}
                <rect width="250" height="150" rx="8" fill="url(#shine)" />
              </g>
              <rect x="170" y="318" width="16" height="50" fill="#8aa0b8" /><rect x="130" y="366" width="96" height="10" rx="5" fill="#8aa0b8" />
              <defs><linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
            </svg>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="svc-title">
          <p className="eyebrow dark"><span /> {t.svcEyebrow}</p>
          <h2 id="svc-title">{t.svcTitle}</h2>
          <div className="service-grid">
            {t.services.map(([title, text, msg], i) => (
              <article className="service-card" key={title}>
                <div className="service-icon" aria-hidden="true">{icons[i]}</div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={wa(msg)} target="_blank" rel="noopener noreferrer">{t.svcCta} <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section dark-band" id="process" aria-labelledby="proc-title">
          <p className="eyebrow"><span /> {t.procEyebrow}</p>
          <h2 id="proc-title">{t.procTitle}</h2>
          <ol className="steps">
            {t.steps.map(([h, p], i) => <li key={h}><span>{i + 1}</span><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </section>

        <section className="section" aria-labelledby="why-title">
          <h2 id="why-title">{t.whyTitle}</h2>
          <div className="why-grid">
            {t.why.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </section>

        <section className="section areas" id="areas" aria-labelledby="areas-title">
          <p className="eyebrow dark"><span /> {t.areasEyebrow}</p>
          <h2 id="areas-title">{t.areasTitle}</h2>
          <p className="areas-text">{t.areasText}</p>
          <ul className="area-list">{t.areas.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="areas-note">{t.areasNote}</p>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faqTitle}</h2>
          {t.faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow dark"><span /> {t.contactEyebrow}</p>
          <h2 id="contact-title">{t.contactTitle}</h2>
          <div className="contact-grid">
            <div><h3>{t.addrH}</h3><p>{t.addr}</p><a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">{t.map} ↗</a></div>
            <div><h3>{t.phoneH}</h3><p><a href={`tel:+${SITE.whatsapp}`} dir="ltr">{SITE.phoneDisplay}</a></p><a href={wa('Hi!')} target="_blank" rel="noopener noreferrer">{t.whatsapp} ↗</a></div>
            <div><h3>{t.emailH}</h3><p><a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a></p></div>
          </div>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">☀</span><strong>{SITE.name}</strong></a>
        <nav aria-label="Footer">{t.nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <p className="copyright">© {new Date().getFullYear()} {SITE.name}, Mauripur, Karachi. {t.rights}</p>
      </footer>

      <a className="float-wa" href={wa('Hi!')} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3A12.8 12.8 0 0 0 5.1 22.7L3 29l6.5-2a13 13 0 1 0 6.5-24Zm0 2.4a10.5 10.5 0 0 1 8.8 16.2A10.6 10.6 0 0 1 7.3 21.4l-.3-.5-3 1 1-2.9-.5-.6A10.6 10.6 0 0 1 16 5.4Zm-5 5.1c-.3 0-.7.1-1 .4-.4.4-1.2 1.2-1.2 3s1.2 3.5 1.4 3.7c.2.3 2.5 4 6.1 5.4 3 1.2 3.6 1 4.3.9.7-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5l-2.5-1.2c-.4-.2-.7-.3-1 .2-.3.4-1.1 1.4-1.4 1.7-.3.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.2-.3.1-.5 0-.7l-1.2-2.9c-.2-.4-.5-.6-.9-.6Z" fill="currentColor"/></svg>
      </a>

    </div>
  )
}
