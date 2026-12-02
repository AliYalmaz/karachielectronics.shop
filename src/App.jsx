import React, { useEffect, useMemo, useState } from 'react'

const SITE = {
  name: 'Karachi Electronics',
  email: 'hello@karachielectronics.shop',
  whatsapp: '923001234567', // TODO: replace with your real WhatsApp number (country code, no +)
  phoneDisplay: '+92 300 1234567',
  address: 'Karachi, Sindh, Pakistan',
  hours: 'Mon–Sat, 10:00 AM – 9:00 PM',
}
const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

const categories = [
  { name: 'Smartphones', count: '48 products', icon: '▰', tone: 'mint' },
  { name: 'Computing', count: '36 products', icon: '▣', tone: 'blue' },
  { name: 'Audio', count: '24 products', icon: '◉', tone: 'peach' },
  { name: 'Smart Devices', count: '18 products', icon: '⌂', tone: 'lavender' },
]

const products = [
  { name: 'Nova X12 Pro', category: 'Smartphones', detail: '256 GB · Titanium', price: 'Rs. 189,999', badge: 'Best seller', icon: '◫', tone: 'black' },
  { name: 'AirBuds Pro', category: 'Audio', detail: 'Spatial audio · ANC', price: 'Rs. 24,499', badge: 'New', icon: '◉', tone: 'cream' },
  { name: 'StudioBook 14', category: 'Computing', detail: 'Core i7 · 16 GB RAM', price: 'Rs. 279,000', badge: 'Limited', icon: '▣', tone: 'silver' },
  { name: 'Smart Watch S4', category: 'Smart Devices', detail: 'AMOLED · 7-day battery', price: 'Rs. 31,900', badge: 'Popular', icon: '◌', tone: 'orange' },
]

const services = [
  ['01', 'Phone repair', 'Screen, battery and board-level repairs'],
  ['02', 'Laptop service', 'Diagnostics, upgrades and cooling fixes'],
  ['03', 'Fast delivery', 'Same-day delivery across central Karachi'],
]

const navItems = [
  ['shop', 'Shop'],
  ['categories', 'Categories'],
  ['services', 'Services'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

function Icon({ children, size = 20 }) {
  return <span className="icon" aria-hidden="true" style={{ width: size, height: size }}>{children}</span>
}

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [active, setActive] = useState('shop')
  const [scrolled, setScrolled] = useState(false)

  // Highlight the nav link of the section in view + header background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    const navObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'featured' ? 'categories' : e.target.id)),
          { rootMargin: '-40% 0px -55% 0px' },
        )
      : null

    navItems.map(([id]) => document.getElementById(id)).concat(document.getElementById('featured')).forEach((el) => el && navObserver?.observe(el))
    return () => { window.removeEventListener('scroll', onScroll); navObserver?.disconnect() }
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); setSearchOpen(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return products.filter((p) =>
      (category === 'All' || p.category === category) &&
      (!term || `${p.name} ${p.detail} ${p.category}`.toLowerCase().includes(term)))
  }, [query, category])

  const closeMenu = () => setMenuOpen(false)
  const pickCategory = (name) => {
    setCategory(name)
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={scrolled ? 'header scrolled' : 'header'}>
        <a className="brand" href="#shop" aria-label={`${SITE.name} – home`} onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Karachi<span>Electronics</span></span>
        </a>

        <nav id="primary-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined} aria-current={active === id ? 'true' : undefined} onClick={closeMenu}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="icon-button search-button" aria-label="Search products" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)}>
            <Icon>⌕</Icon>
          </button>
          <a className="icon-button" href={wa('Hi, I would like to enquire about my order.')} target="_blank" rel="noopener noreferrer" aria-label={`Order on WhatsApp${cartCount ? `, ${cartCount} items in bag` : ''}`}>
            <Icon>♧</Icon>
            {cartCount > 0 && <span className="cart-count" aria-hidden="true">{cartCount}</span>}
          </a>
          <button type="button" className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>

        {searchOpen && (
          <div className="search-panel" role="search">
            <Icon>⌕</Icon>
            <label htmlFor="site-search">Search products</label>
            <input id="site-search" type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." />
            <button type="button" onClick={() => { setQuery(''); setSearchOpen(false) }}>Close</button>
          </div>
        )}
      </header>

      <main id="main">
        <section className="hero" id="shop" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Karachi's trusted tech store</p>
            <h1 id="hero-title">Upgrade your world.</h1>
            <p className="hero-description">Premium devices, genuine accessories and expert care — all under one roof.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#featured">Explore collection <span aria-hidden="true">→</span></a>
              <a className="text-button" href="#services">Book a service <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-stats">
              <div><strong>10+</strong><span>Years in Karachi</span></div>
              <div><strong>24h</strong><span>Repair turnaround</span></div>
              <div><strong>100%</strong><span>Genuine products</span></div>
            </div>
          </div>

          <div className="hero-visual" role="img" aria-label="Illustration of premium headphones and a smartwatch">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="product-glow" />
            <div className="headphone">
              <div className="headband" />
              <div className="earcup left"><span /></div>
              <div className="earcup right"><span /></div>
            </div>
            <div className="floating-watch"><div className="watch-face"><span>10:09</span><i /></div></div>
            <div className="floating-card"><span aria-hidden="true">✦</span><div><strong>New arrival</strong><small>Studio Collection</small></div></div>
          </div>
        </section>

        <section className="categories" id="categories" aria-labelledby="cat-title">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Shop by category</p><h2 id="cat-title">Find your next upgrade</h2></div>
            <a href="#featured" onClick={() => setCategory('All')}>View all <span aria-hidden="true">→</span></a>
          </div>
          <div className="category-grid">
            {categories.map((c) => (
              <button type="button" key={c.name} className={category === c.name ? 'category-card selected' : 'category-card'} onClick={() => pickCategory(c.name)} aria-label={`Shop ${c.name}, ${c.count}`}>
                <div className={`category-art ${c.tone}`}><span aria-hidden="true">{c.icon}</span></div>
                <div className="category-info"><div><h3>{c.name}</h3><p>{c.count}</p></div><span className="arrow" aria-hidden="true">→</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="featured" id="featured" aria-labelledby="feat-title">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Editor's picks</p><h2 id="feat-title">Trending this week</h2></div>
          </div>
          <div className="filter-row" role="group" aria-label="Filter products by category">
            {['All', ...categories.map((c) => c.name)].map((name) => (
              <button type="button" key={name} className="chip" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
            ))}
          </div>
          <div className="product-grid">
            {filteredProducts.map((p) => (
              <article className="product-card" key={p.name}>
                <div className={`product-art ${p.tone}`}>
                  <span className="product-badge">{p.badge}</span>
                  <div className="device-icon" aria-hidden="true">{p.icon}</div>
                </div>
                <div className="product-info">
                  <div><h3>{p.name}</h3><p>{p.detail}</p></div>
                  <div className="product-bottom">
                    <strong>{p.price}</strong>
                    <a className="order-link" href={wa(`Hi, I'm interested in the ${p.name} (${p.price}).`)} target="_blank" rel="noopener noreferrer">Order</a>
                    <button type="button" onClick={() => setCartCount((n) => n + 1)} aria-label={`Add ${p.name} to bag`}>+</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <p className="empty-state" role="status">No products match your search. <button type="button" className="chip" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button></p>
          )}
        </section>

        <section className="services" id="services" aria-labelledby="svc-title">
          <div className="service-intro">
            <p className="eyebrow light"><span /> Expert care</p>
            <h2 id="svc-title">We keep your tech<br />running at its best.</h2>
            <p>Certified technicians, transparent pricing and genuine replacement parts.</p>
            <a href={wa('Hi, I would like to book a repair.')} target="_blank" rel="noopener noreferrer">Book a repair <span aria-hidden="true">↗</span></a>
          </div>
          <div className="service-list">
            {services.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <a href={wa(`Hi, I would like to know more about your ${title.toLowerCase()} service.`)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${title} on WhatsApp`}>→</a>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div>
            <p className="eyebrow"><span /> About us</p>
            <h2 id="about-title">Technology made simple.</h2>
            <p>Karachi Electronics has been serving customers across Karachi since 2016 with genuine smartphones, laptops, audio and smart devices, backed by an in-house repair team.</p>
            <p>Every product comes with manufacturer warranty, and every repair is quoted transparently before work begins.</p>
          </div>
          <ul>
            <li><strong>Genuine products</strong><span>Sourced from authorised distributors with warranty.</span></li>
            <li><strong>Certified technicians</strong><span>Phone and laptop repairs with quality parts.</span></li>
            <li><strong>Same-day delivery</strong><span>Fast delivery across central Karachi.</span></li>
          </ul>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow"><span /> Get in touch</p>
          <h2 id="contact-title">Visit or contact us</h2>
          <div className="contact-grid">
            <div><h3>WhatsApp &amp; phone</h3><p><a href={wa('Hi!')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a><br /><a href={`tel:+${SITE.whatsapp}`}>{SITE.phoneDisplay}</a></p></div>
            <div><h3>Email</h3><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
            <div><h3>Location &amp; hours</h3><p>{SITE.address}<br />{SITE.hours}</p></div>
          </div>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#shop" aria-label={`${SITE.name} – back to top`}><span className="brand-mark" aria-hidden="true"><span /></span><strong>Karachi<span>Electronics</span></strong></a>
        <nav aria-label="Footer">
          {navItems.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <p className="copyright">© {new Date().getFullYear()} {SITE.name}. All rights reserved. Serving Karachi since 2016.</p>
      </footer>
    </div>
  )
}
