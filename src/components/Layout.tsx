import { ArrowRight, ChevronDown, Menu, Sprout, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { categories, type Category, type Product } from '../data/products'

const primaryLinks = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Import & Export', '/import-export'],
  ['Quality', '/quality-certifications'],
  ['Sustainability', '/sustainability'],
  ['Contact', '/contact'],
]

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Gayatri Agro Seeds home">
      <span className="brand-mark">
        <Sprout size={21} strokeWidth={2.2} />
      </span>
      <span>
        <b>GAYTRI</b>
        <i>AGRO SEEDS</i>
      </span>
    </Link>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />
        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={`main-nav ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
          <div className="nav-products">
            <NavLink to="/products">
              Products <ChevronDown size={15} />
            </NavLink>
            <div className="products-menu">
              <span className="menu-label">Explore categories</span>
              {categories.map((category) => (
                <Link key={category.slug} to={`/products/${category.slug}`}>
                  {category.name}
                  <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          {primaryLinks.slice(2).map(([label, href]) => (
            <NavLink key={href} to={href}>
              {label}
            </NavLink>
          ))}
          <Link
            className="button button-small nav-cta"
            to="/contact?inquiry=quote"
          >
            Request a Quote <ArrowRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand />
          <p>
            Product-focused sourcing and trade coordination for agricultural
            business enquiries.
          </p>
          <span className="footer-note">Business details to be confirmed</span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/products">Product Portfolio</Link>
          <Link to="/import-export">Import & Export</Link>
          <Link to="/sustainability">Sustainability</Link>
        </div>
        <div>
          <h3>Products</h3>
          {categories.map((category) => (
            <Link key={category.slug} to={`/products/${category.slug}`}>
              {category.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p>
            15 Nariman Point, Phase 01, Ratlam, Madhya Pradesh - 457001, India
            <a href="mailto:[Gaytriglobal.exim@gmail.com]">Gaytriglobal.exim@gmail.com</a>
            <a href="tel:+918349826097">+91-8349826097</a><a href="tel:+917000576198">+91-7000576198</a>

            {/* address, and social channels will be added once
            confirmed. */}
          </p>
          <Link className="footer-contact" to="/contact">
            Start a business inquiry <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Gayatri Agro Seeds. All rights reserved.
        </span>
        <Link to="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span></span>
      {children}
    </p>
  )
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  children,
}: {
  eyebrow: string
  title: string
  text: string
  image: string
  children?: ReactNode
}) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(16, 59, 42, .93) 0%, rgba(16, 59, 42, .74) 48%, rgba(16, 59, 42, .25) 100%), url(${image})`,
      }}
    >
      <div className="container page-hero-content">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  )
}

export function Breadcrumbs({
  category,
  current,
}: {
  category?: Category
  current?: string
}) {
  return (
    <div className="container breadcrumbs">
      <Link to="/">Home</Link>
      <span>/</span>
      {category && (
        <>
          <Link to="/products">Products</Link>
          <span>/</span>
          {current && (
            <>
              <Link to={`/products/${category.slug}`}>{category.name}</Link>
              <span>/</span>
            </>
          )}
        </>
      )}
      <span>{current || category?.name}</span>
    </div>
  )
}

export function CTA({
  title = 'Looking for an Agricultural Products Trading Partner?',
  text = 'Tell us about your product requirements, preferred specifications, quantity, and destination market. We can review your enquiry and discuss the next steps.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <Eyebrow>Start a conversation</Eyebrow>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to="/contact?inquiry=quote" className="button button-light">
          Request a Quote <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export function ProductCard({
  category,
  product,
  compact = false,
}: {
  category: Category
  product?: Product
  compact?: boolean
}) {
  const image = product?.image || category.image
  const target = product
    ? `/products/${category.slug}/${product.slug}`
    : `/products/${category.slug}`

  return (
    <article className={`product-card ${compact ? 'compact' : ''}`}>
      <Link className="product-image" to={target}>
        <img
          src={image}
          alt={product ? `${product.name} product` : category.name}
          loading="lazy"
        />
        <span>
          {product ? 'View details' : 'View category'} <ArrowRight size={15} />
        </span>
      </Link>
      <div className="product-body">
        <p className="card-label">
          {product ? category.name : category.eyebrow}
        </p>
        <h3>{product?.name || category.name}</h3>
        <p>{product?.description || category.description}</p>
        <Link className="text-link" to={target}>
          {product ? 'View product details' : `Explore ${category.shortName}`} <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export const SectionTitle = ({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string
  title: string
  text?: string
}) => (
  <div className="section-title">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
)
