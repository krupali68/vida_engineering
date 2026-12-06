
import { useEffect, useState } from 'react'
import './App.css'
import { getHomepage } from './sanity'

const materials = [
  { name: 'Carbon Steel', density: 7.85 },
  { name: 'Stainless Steel', density: 8.00 },
  { name: 'Aluminium', density: 2.70 },
  { name: 'Brass', density: 8.50 },
]

function FastenerCalculator() {
  const [diameter, setDiameter] = useState(8)
  const [length, setLength] = useState(50)
  const [quantity, setQuantity] = useState(100)
  const [pricePerKg, setPricePerKg] = useState(250)
  const [material, setMaterial] = useState(materials[0])

  // Approximate cylindrical shank volume, converted from mm³ to cm³.
  const volumeCm3 =
    (Math.PI * Math.pow(diameter / 2, 2) * length) / 1000

  // Density is in grams per cm³, so the result is grams per piece.
  const weightPerPiece = volumeCm3 * material.density
  const totalWeightKg = (weightPerPiece * quantity) / 1000
  const estimatedPrice = totalWeightKg * pricePerKg

  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(value)

  return (
    <div className="calculator-layout">
      <div className="calculator-controls">
        <div className="calculator-heading">
          <span className="eyebrow">SMART ESTIMATION TOOL</span>
          <h3>Calculate your fastener cost.</h3>
          <p>
            Adjust the dimensions and material to estimate the weight
            and price of your fastener order.
          </p>
        </div>

        <div className="control-group">
          <div className="control-label">
            <label htmlFor="diameter">Fastener diameter</label>
            <strong>{diameter} mm</strong>
          </div>
          <input
            id="diameter"
            className="screw-slider"
            type="range"
            min="2"
            max="24"
            step="1"
            value={diameter}
            onChange={(e) => setDiameter(Number(e.target.value))}
          />
          <div className="range-limits">
            <span>2 mm</span>
            <span>24 mm</span>
          </div>
        </div>

        <div className="control-group">
          <div className="control-label">
            <label htmlFor="length">Fastener length</label>
            <strong>{length} mm</strong>
          </div>
          <input
            id="length"
            className="screw-slider"
            type="range"
            min="10"
            max="200"
            step="5"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <div className="range-limits">
            <span>10 mm</span>
            <span>200 mm</span>
          </div>
        </div>

        <div className="control-group">
          <label htmlFor="material">Select material</label>
          <select
            id="material"
            value={material.name}
            onChange={(e) =>
              setMaterial(
                materials.find((item) => item.name === e.target.value)
              )
            }
          >
            {materials.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="calculator-input-grid">
          <div className="control-group">
            <label htmlFor="quantity">Quantity (pieces)</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number(e.target.value) || 1))
              }
            />
          </div>

          <div className="control-group">
            <label htmlFor="price">Price per kg (₹)</label>
            <input
              id="price"
              type="number"
              min="0"
              value={pricePerKg}
              onChange={(e) =>
                setPricePerKg(Math.max(0, Number(e.target.value) || 0))
              }
            />
          </div>
        </div>
      </div>

      <div className="calculator-result">
        <div className="result-top">
          <span className="eyebrow">YOUR ESTIMATED ORDER</span>
          <div className="result-screw">🔩</div>
        </div>

        <div className="result-price">
          <span>Estimated total price</span>
          <strong>{money(estimatedPrice)}</strong>
        </div>

        <div className="result-details">
          <div>
            <span>Weight per piece</span>
            <strong>{weightPerPiece.toFixed(2)} g</strong>
          </div>
          <div>
            <span>Total order weight</span>
            <strong>{totalWeightKg.toFixed(3)} kg</strong>
          </div>
          <div>
            <span>Selected material</span>
            <strong>{material.name}</strong>
          </div>
          <div>
            <span>Order quantity</span>
            <strong>{quantity} pieces</strong>
          </div>
        </div>

        <p className="estimate-note">
          This is a theoretical shank-only estimate using a cylindrical
          shape. It excludes the screw head, threads and other geometry.
          Actual fastener weights and prices may differ. Contact us for
          an accurate quotation.
        </p>

        <a href="#contact" className="calculator-contact">
          Request an accurate quote <span>↗</span>
        </a>
      </div>
    </div>
  )
}

function App() {
  const [homepage, setHomepage] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    getHomepage()
      .then((data) => {
        if (data) {
          setHomepage(data)
        } else {
          setLoadError(true)
        }
      })
      .catch((error) => {
        console.error('Error fetching homepage:', error)
        setLoadError(true)
      })
  }, [])

  if (loadError) {
    return (
      <div className="loading-screen">
        <h2>Unable to load website content.</h2>
        <p>Please check your Sanity connection and try again.</p>
      </div>
    )
  }

  if (!homepage) {
    return (
      <div className="loading-screen">
        <span className="loading-mark">V.</span>
        <p>Preparing something precise...</p>
      </div>
    )
  }

  const products = [
    {
      number: '01',
      title: 'Precision Bolts',
      description: 'Reliable fastening for demanding applications.',
      image:
        'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=85',
    },
    {
      number: '02',
      title: 'Industrial Screws',
      description: 'Engineered connections with dependable performance.',
      image:
        'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=85',
    },
    {
      number: '03',
      title: 'Nuts & Washers',
      description: 'Essential components for secure assemblies.',
      image:
        'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=900&q=85',
    },
  ]

  const services = homepage.services || []

  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand">
          <span className="brand-icon">V.</span>
          <span>{homepage.companyName || 'Vida Engineering'}</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
          {[
            ['Home', '#home'],
            ['About', '#about'],
            ['Products', '#products'],
            ['Services', '#services'],
            ['Calculator', '#calculator'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-cta">
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">
              ENGINEERED FOR STRENGTH. BUILT FOR PRECISION.
            </span>

            <h1>
              {homepage.heroHeading || 'Precision in Every Thread.'}
            </h1>

            <p>
              {homepage.heroTagline ||
                'Reliable fastening solutions for a stronger tomorrow.'}
            </p>

            <div className="hero-actions">
              <a href="#products" className="primary-btn">
                Explore Products <span>↗</span>
              </a>
              <a href="#about" className="text-btn">
                Discover Vida <span>↓</span>
              </a>
            </div>

            <div className="hero-caption">
              <span className="caption-line" />
              <span>PRECISION ENGINEERING · QUALITY FIRST</span>
            </div>
          </div>

          <div className="hero-side-label">VIDA / ENGINEERING</div>
        </section>

        <section className="trust-strip">
          <div>
            <span className="trust-icon">✳</span>
            <p>Precision focused</p>
          </div>
          <div>
            <span className="trust-icon">◈</span>
            <p>Quality driven</p>
          </div>
          <div>
            <span className="trust-icon">⌁</span>
            <p>Built for reliability</p>
          </div>
          <div>
            <span className="trust-icon">◎</span>
            <p>Customer focused</p>
          </div>
        </section>

        <section id="about" className="about-section section-padding">
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1100&q=85"
              alt="Industrial engineering workspace"
            />
            <div className="image-stamp">
              <strong>V.</strong>
              <span>ENGINEERED<br />WITH PURPOSE</span>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">01 / WHO WE ARE</span>
            <h2>{homepage.aboutHeading || 'Engineering with purpose.'}</h2>
            <div className="section-rule" />
            <p>
              {homepage.aboutDescription ||
                'We believe every connection matters. Our focus is on precision, quality and dependable engineering solutions.'}
            </p>

            <div className="about-highlight">
              <span>✳</span>
              <div>
                <strong>{homepage.aboutVisualTopline || 'BUILDING THE FUTURE'}</strong>
                <p>{homepage.aboutVisualTitle || 'VIDA ENGINEERING'}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="products-section section-padding">
          <div className="section-heading">
            <div>
              <span className="eyebrow">02 / OUR PRODUCTS</span>
              <h2>Small components.<br />Big responsibility.</h2>
            </div>
            <p>
              Explore fastening solutions designed to bring strength,
              reliability and precision to every connection.
            </p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} loading="lazy" />
                  <span className="product-number">{product.number}</span>
                  <span className="product-arrow">↗</span>
                </div>
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="product-disclaimer">
            Product categories shown are illustrative. Confirm the actual
            product range with Vida Engineering before publishing.
          </p>
        </section>

        <section id="services" className="services-section section-padding">
          <div className="section-heading">
            <div>
              <span className="eyebrow">03 / WHAT WE DO</span>
              <h2>{homepage.servicesHeading || 'Solutions that connect.'}</h2>
            </div>
            <p>
              Practical engineering support and dependable solutions
              for your fastening requirements.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service._key || index}>
                <span className="service-number">
                  0{index + 1}
                </span>
                <div className="service-icon">{service.icon || '✳'}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-bottom-line" />
              </article>
            ))}
          </div>
        </section>

        <section id="calculator" className="calculator-section section-padding">
          <div className="calculator-intro">
            <span className="eyebrow">04 / INTERACTIVE TOOL</span>
            <h2>Know your weight.<br />Estimate your cost.</h2>
            <p>
              Use our fastener estimator to explore approximate material
              weight and order cost using metric measurements.
            </p>
            <div className="calculator-badge">
              <span>↗</span> METRIC UNITS · ₹ / KG
            </div>
          </div>

          <FastenerCalculator />
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-content">
            <span className="eyebrow">05 / LET'S CONNECT</span>
            <h2>{homepage.contactHeading || "Let's build something stronger."}</h2>
            <p>
              {homepage.contactDescription ||
                'Have a project or fastening requirement? Get in touch with our team.'}
            </p>
            <a
              href={`mailto:${homepage.contactEmail || 'info@vidaengineering.com'}`}
              className="primary-btn"
            >
              Start a Conversation <span>↗</span>
            </a>
          </div>
          <div className="contact-decoration">V.</div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">VIDA<span>.</span></a>
        <p>{homepage.footerText || '© 2026 Vida Engineering. All rights reserved.'}</p>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App