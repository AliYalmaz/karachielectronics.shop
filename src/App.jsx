import { useMemo, useState } from 'react'

const categories = [
  { name: 'Smartphones', count: '48 products', icon: '▰', tone: 'mint' },
  { name: 'Computing', count: '36 products', icon: '▣', tone: 'blue' },
  { name: 'Audio', count: '24 products', icon: '◉', tone: 'peach' },
  { name: 'Smart Home', count: '18 products', icon: '⌂', tone: 'lavender' },
]

const products = [
  { name: 'Nova X12 Pro', detail: '256 GB · Titanium', price: 'Rs. 189,999', badge: 'Best seller', icon: '◫', tone: 'black' },
  { name: 'AirBuds Pro', detail: 'Spatial audio · ANC', price: 'Rs. 24,499', badge: 'New', icon: '◉', tone: 'cream' },
  { name: 'StudioBook 14', detail: 'Core i7 · 16 GB RAM', price: 'Rs. 279,000', badge: 'Limited', icon: '▣', tone: 'silver' },
  { name: 'Smart Watch S4', detail: 'AMOLED · 7-day battery', price: 'Rs. 31,900', badge: 'Popular', icon: '◌', tone: 'orange' },
]

const services = [
  ['01', 'Phone repair', 'Screen, battery and board-level repairs'],
  ['02', 'Laptop service', 'Diagnostics, upgrades and cooling fixes'],
  ['03', 'Fast delivery', 'Same-day delivery across central Karachi'],
]

function Icon({ children, size = 20 }) {
  return <span className="icon" style={{ width: size, height: size }}>{children}</span>
}

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase()
    return term ? products.filter((p) => `${p.name} ${p.detail}`.toLowerCase().includes(term)) : products
  }, [query])

  const addToCart = (name) => {
    setCartCount((count) => count + 1)
  }

  return (
    <div className="site-shell">
      <header className="header">
        <button className="brand" aria-label="Home">
          <span className="brand-mark"><span /></span>
          <span>Karachi<span>Electronics</span></span>
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a className="active" href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
            <Icon>⌕</Icon>
          </button>
          <button className="icon-button" aria-label="Shopping bag">
            <Icon>♧</Icon>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <Icon>⌕</Icon>
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." />
            <button onClick={() => { setQuery(''); setSearchOpen(false) }}>Close</button>
          </div>
        )}
      </header>

      <main>
        <section className="hero" id="shop">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Karachi's trusted tech store</p>
            <h1>Upgrade your world.</h1>
            <p className="hero-description">Premium devices, genuine accessories and expert care — all under one roof.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#featured">Explore collection <span>→</span></a>
              <a className="text-button" href="#services">Book a service <span>↗</span></a>
            </div>
            <div className="hero-stats">
              <div><strong>10+</strong><span>Years in Karachi</span></div>
              <div><strong>24h</strong><span>Repair turnaround</span></div>
              <div><strong>100%</strong><span>Genuine products</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Featured headphones and smartwatch">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="product-glow" />
            <div className="headphone">
              <div className="headband" />
              <div className="earcup left"><span /></div>
              <div className="earcup right"><span /></div>
            </div>
            <div className="floating-watch">
              <div className="watch-face"><span>10:09</span><i /></div>
            </div>
            <div className="floating-card"><span>✦</span><div><strong>New arrival</strong><small>Studio Collection</small></div></div>
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Shop by category</p><h2>Find your next upgrade</h2></div>
            <a href="#featured">View all <span>→</span></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.name}>
                <div className={`category-art ${category.tone}`}><span>{category.icon}</span></div>
                <div className="category-info"><div><h3>{category.name}</h3><p>{category.count}</p></div><button aria-label={`Shop ${category.name}`}>→</button></div>
              </article>
            ))}
          </div>
        </section>

        <section className="featured" id="featured">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Editor's picks</p><h2>Trending this week</h2></div>
            <div className="slider-controls"><button aria-label="Previous">←</button><button aria-label="Next">→</button></div>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.name}>
                <div className={`product-art ${product.tone}`}>
                  <span className="product-badge">{product.badge}</span>
                  <div className="device-icon">{product.icon}</div>
                  <button className="heart" aria-label={`Save ${product.name}`}>♡</button>
                </div>
                <div className="product-info">
                  <div><h3>{product.name}</h3><p>{product.detail}</p></div>
                  <div className="product-bottom"><strong>{product.price}</strong><button onClick={() => addToCart(product.name)} aria-label={`Add ${product.name} to bag`}>+</button></div>
                </div>
              </article>
            ))}
          </div>
          {filteredProducts.length === 0 && <p className="empty-state">No products match “{query}”. Try another search.</p>}
        </section>

        <section className="services" id="services">
          <div className="service-intro">
            <p className="eyebrow light"><span /> Expert care</p>
            <h2>We keep your tech<br />running at its best.</h2>
            <p>Certified technicians, transparent pricing and genuine replacement parts.</p>
            <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer">Book a repair <span>↗</span></a>
          </div>
          <div className="service-list">
            {services.map(([number, title, text]) => (
              <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><button aria-label={`Learn about ${title}`}>→</button></article>
            ))}
          </div>
        </section>
      </main>

      <footer id="about">
        <div className="footer-brand"><span className="brand-mark"><span /></span><strong>Karachi<span>Electronics</span></strong></div>
        <p>Technology made simple. Serving Karachi since 2016.</p>
        <a href="mailto:hello@karachielectronics.shop">hello@karachielectronics.shop</a>
      </footer>
    </div>
  )
}
