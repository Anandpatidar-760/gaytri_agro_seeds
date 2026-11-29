import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Globe2,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  PackageCheck,
  Phone,
  Scale,
  SearchCheck,
  ShieldCheck,
  Sprout,
  Truck,
  UsersRound,
  X,
  ZoomIn,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Breadcrumbs,
  CTA,
  Eyebrow,
  PageHero,
  ProductCard,
  SectionTitle,
} from '../components/Layout'
import { InquiryForm } from '../components/InquiryForm'
import {
  assetUrl,
  categories,
  categoryBySlug,
  productBySlug,
  type Category,
} from '../data/products'

const siteImage =
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1800&q=88'
const tradeImage =
  'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=85'
const qualityImage =
  'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1600&q=85'

const values = [
  [
    'Product-focused sourcing',
    'We start with a clear understanding of the product and commercial need.',
    SearchCheck,
  ],
  [
    'Buyer specifications',
    'Product, grade, packaging, quantity, and destination requirements shape the discussion.',
    ClipboardCheck,
  ],
  [
    'Clear communication',
    'A straightforward, practical approach keeps all parties aligned.',
    UsersRound,
  ],
  [
    'B2B inquiry handling',
    'We welcome structured inquiries from commercial buyers and partners.',
    Handshake,
  ],
  [
    'Trade coordination',
    'Shipment and documentation needs can be coordinated according to the transaction.',
    Truck,
  ],
  [
    'Long-term focus',
    'We value responsible, constructive business relationships over one-off transactions.',
    Leaf,
  ],
]

export function PageMeta({
  title,
  description,
}: {
  title: string
  description: string
}) {
  useEffect(() => {
    document.title = `${title} | gaytri Agro Seeds`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])

  return null
}

export function Home() {
  return (
    <>
      <PageMeta
        title="Agricultural Products Import & Export"
        description="Gaytri Agro Seeds connects buyers and suppliers through agricultural product sourcing and trade coordination."
      />
      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(16,59,42,.94) 0%, rgba(16,59,42,.79) 42%, rgba(16,59,42,.2) 100%), url(${siteImage})`,
        }}
      >
        <div className="container home-hero-content">
          <Eyebrow>Agricultural products · international trade</Eyebrow>
          <h1>Connecting global markets through quality agricultural products.</h1>
          <p>
            Gaytri Agro Seeds specializes in the sourcing and international trade of
            spices, fresh fruits, grains, and flowers—bringing product-focused
            coordination to every business enquiry.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/products">
              Explore our products <ArrowRight size={17} />
            </Link>
            <Link className="button button-ghost-light" to="/contact">
              Contact our team
            </Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span></span>Scroll to explore
        </div>
      </section>

      <section className="section intro-section">
        <div className="container split-grid intro-grid">
          <div>
            <Eyebrow>gaytri Agro Seeds</Eyebrow>
            <h2>Your partner in agricultural trade.</h2>
            <p className="lead">
              We help buyers and suppliers begin the right conversation around
              agricultural products.
            </p>
            <p>
              Our focus is on sourcing, product selection, buyer requirements,
              supplier coordination, and the practical steps involved in international
              trade. Every enquiry is different, so product availability,
              specifications, and trade arrangements are discussed according to the
              transaction.
            </p>
            <Link className="text-link" to="/about">
              Learn more about us <ArrowRight size={16} />
            </Link>
          </div>
          <div className="image-portrait">
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1100&q=85"
              alt="Golden grain field"
            />
            <div className="image-caption">
              <Sprout size={21} />
              <span>Focused on the product, the requirements, and the relationship.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionTitle
            eyebrow="Product portfolio"
            title="Our product categories"
            text="A business-facing portfolio designed for sourcing and trade enquiries—not retail checkout."
          />
          <div className="category-grid">
            {categories.map((category) => (
              <ProductCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Why work with us"
            title="Built around quality, trust, and trade"
            text="These are the priorities that guide our conversations with commercial buyers, suppliers, and trading partners."
          />
          <div className="value-grid">
            {values.map(([title, text, Icon]) => {
              const ValueIcon = Icon as typeof SearchCheck
              return (
                <article className="value-card" key={title as string}>
                  <ValueIcon />
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <TradeProcess />

      <section className="section quality-band">
        <div className="container split-grid">
          <div className="image-landscape">
            <img
              src={qualityImage}
              alt="Fresh agricultural produce in a crate"
            />
          </div>
          <div>
            <Eyebrow>Quality & standards</Eyebrow>
            <h2>Quality starts with the right specifications.</h2>
            <p>
              Product grade, packaging, handling, documentation, and applicable
              requirements are all important to a well-prepared trade discussion.
            </p>
            <div className="mini-grid">
              {[
                ['Product Specifications', FileText],
                ['Packaging Requirements', Box],
                ['Quality Documentation', ClipboardCheck],
                ['Shipment Preparation', PackageCheck],
              ].map(([label, Icon]) => {
                const MiniIcon = Icon as typeof FileText
                return (
                  <div key={label as string}>
                    <MiniIcon size={19} />
                    <span>{label as string}</span>
                  </div>
                )
              })}
            </div>
            <Link className="text-link" to="/quality-certifications">
              Explore our quality approach <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section global-section">
        <div className="container global-inner">
          <div>
            <Eyebrow>Global business focus</Eyebrow>
            <h2>Supporting agricultural trade across markets.</h2>
            <p>
              We are interested in connecting agricultural suppliers and buyers across
              international markets. Specific products, documentation requirements,
              and shipping arrangements depend on the product and transaction.
            </p>
            <Link className="button button-outline" to="/import-export">
              Discover trade services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="globe-art">
            <Globe2 size={215} strokeWidth={0.7} />
            <span className="dot dot-one"></span>
            <span className="dot dot-two"></span>
            <span className="dot dot-three"></span>
            <span className="route route-one"></span>
            <span className="route route-two"></span>
          </div>
        </div>
      </section>

      <FAQ />
      <CTA />
    </>
  )
}

function TradeProcess() {
  const steps = [
    'Product Inquiry',
    'Requirement Assessment',
    'Supplier & Product Coordination',
    'Quality & Specification Review',
    'Packaging & Shipment Planning',
    'Documentation & Trade Coordination',
    'Delivery Coordination',
  ]

  return (
    <section className="section trade-process">
      <div className="container">
        <SectionTitle
          eyebrow="How we approach trade"
          title="Connecting agricultural products with global markets"
          text="Services, destinations, documentation needs, and shipping arrangements are discussed according to the product and transaction."
        />
        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step}>
              <div>
                <b>{step}</b>
                <p>
                  {index === 0
                    ? 'You share the product requirements, quantity, and destination market.'
                    : index === 6
                      ? 'Delivery arrangements are coordinated according to agreed terms.'
                      : 'Details are reviewed with the relevant parties as the enquiry progresses.'}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <Link className="button button-outline" to="/import-export">
          Discover our trade services <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function FAQ() {
  const faqs = [
    [
      'Which agricultural products can I inquire about?',
      'You can inquire about spices, fresh fruits, grains and cereals, flowers, or another agricultural product you are looking to source.',
    ],
    [
      'How can I request product specifications?',
      'Use the inquiry form to share the product, form or grade, quantity, packaging preference, and destination market.',
    ],
    [
      'Can I inquire about bulk quantities?',
      'Yes. Include your expected quantity and unit of measurement so the requirement can be assessed.',
    ],
    [
      'Which documents may be required?',
      'Requirements vary by product, origin, destination, and regulations. Relevant documentation can be discussed for each transaction.',
    ],
  ]

  return (
    <section className="section faq-section">
      <div className="container split-grid faq-grid">
        <div>
          <Eyebrow>Helpful information</Eyebrow>
          <h2>Questions from commercial buyers.</h2>
          <p>
            We believe a clear enquiry leads to a more useful conversation. Here are a
            few starting points.
          </p>
          <Link className="text-link" to="/contact">
            Discuss your requirement <ArrowRight size={16} />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const leaders = [
  {
    name: 'Balmukund Patidar',
    role: 'Proprietor & Founder | Gaytri Agro Seeds',
    headline: 'Multi-Speciality Business Leader & Agri-Entrepreneur',
    image: assetUrl('/images/leadership/balmukund-patidar.svg'),
    points: [
      'Founded Gaytri Agro Seeds in 2011, scaling operations across agriculture, renewable energy, and rural infrastructure.',
      'Spearheads a 100-acre commercial guava orchard utilizing residue-free biological crop management.',
      'Leads turnkey polyhouse construction projects, empowering protected horticulture across Central India.',
      'Diversified portfolio spanning Bio-CNG fuel production and rooftop solar EPC installations.',
      'Registered signatory & proprietor driving international B2B fruit and vegetable exports.',
    ],
  },
  {
    name: 'Pintu Patidar',
    role: 'Chief Executive Officer (CEO) | Gaytri Agro Seeds',
    headline: 'Academic Qualifications: B.Tech & M.Tech (Udaipur)',
    image: assetUrl('/images/leadership/pintu-patidar.svg'),
    points: [
      'Holds both Bachelor of Technology (B.Tech) and Master of Technology (M.Tech) degrees from Udaipur.',
      'Applies engineering precision to post-harvest cold chain management, grading, and export packaging.',
      'Oversees NABL lab residue testing, EU MRL compliance protocols, and trade documentation.',
      'Drives operational efficiency across greenhouse structures, solar deployments, and supply chain logistics.',
      'Leads global B2B client partnerships and strategic expansion into European & Middle Eastern markets.',
    ],
  },
]

export function About() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Gaytri Agro Seeds and its approach to agricultural products trade."
      />
      <PageHero
        eyebrow="About the company"
        title="About Gaytri Agro Seeds"
        text="An agricultural products trading company focused on connecting quality-conscious buyers with suitable products and suppliers. A Legacy of Agricultural Innovation, Infrastructure & Sustainable Enterprise Since 2011"
        image="https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1800&q=85"
      />
      <Breadcrumbs current="About Us" />

      <section className="section">
        <div className="container split-grid">
          <div>
            <Eyebrow>Company overview</Eyebrow>
            <h2>A considered approach to agricultural trade.</h2>
            <p>
              Founded in 2011 and headquartered at 15 Nariman Point, Phase 01, Ratlam, Madhya Pradesh, Gaytri Agro Seeds is a growing agribusiness and international trade company specializing in the import and export of spices, fresh fruits, grains, vegetables, and flowers. With a strong focus on quality, reliability, and sustainable business practices, we connect agricultural producers with global markets through efficient sourcing, buyer coordination, product selection, and export solutions.
            </p>
            <p>
            As a vertically integrated agribusiness and clean-energy group, we combine agricultural expertise with modern infrastructure and a commitment to responsible growth. Backed by our 100-acre commercial guava estate, modern polyhouse infrastructure, and direct farm-to-port operations, we strive to deliver fresh, quality-driven agricultural products to customers worldwide.

            </p>
          </div>
          <div className="statement-card">
            <span className="statement-mark">“</span>
            <p>
              Our APEDA-registered EXIM division is dedicated to supplying carefully sourced and lab-tested produce that meets international quality standards and destination-market requirements, including EU MRL compliance. From product grading and packaging to sourcing and international trade coordination, we understand that every buyer has unique requirements and work to build long-term, trusted partnerships across the global agricultural supply chain.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="mission-grid">
            <article>
              <Eyebrow>Our mission</Eyebrow>
              <h2>Facilitate dependable agricultural trade.</h2>
              <p>
                To connect buyers and suppliers through clear communication,
                product-focused sourcing, and responsible business practices.
              </p>
            </article>
            <article>
              <Eyebrow>Our vision</Eyebrow>
              <h2>Build lasting business relationships.</h2>
              <p>
                To develop Gaytri Agro Seeds into a recognized partner for
                agricultural products across international markets.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section leadership-section">
        <div className="container">
          <SectionTitle
            eyebrow="Leadership & Governance"
            title="Leadership & Governance"
            text="Combining Multi-Sector Entrepreneurial Vision with Technical Engineering Excellence"
          />
          <div className="leadership-grid">
            {leaders.map((leader, index) => (
              <article
                className={`leader-card ${index === 1 ? 'leader-card-alt' : ''}`}
                key={leader.name}
              >
                <div className="leader-header">
                  <div className="leader-photo">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3>{leader.name}</h3>
                    <p className="leader-role">{leader.role}</p>
                  </div>
                </div>
                <div className="leader-body">
                  <h4>{leader.headline}</h4>
                  <ul className="leader-points">
                    {leader.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="What guides us" title="Core values" />
          <div className="value-grid">
            {[
              ['Integrity', 'We approach business discussions with honesty and care.'],
              ['Quality focus', 'Requirements and specifications are central to the conversation.'],
              ['Transparency', 'Availability and arrangements should be clearly discussed.'],
              ['Customer commitment', 'We seek to understand the commercial need behind every enquiry.'],
              ['Responsible sourcing', 'We consider product suitability and supply context.'],
              ['Long-term partnerships', 'Constructive business relationships matter.'],
            ].map(([title, text]) => (
              <article className="value-card" key={title}>
                <Scale />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

    

      <section className="section approach-section">
        <div className="container">
          <SectionTitle
            eyebrow="Our business approach"
            title="A structured conversation from enquiry to coordination"
          />
          <div className="number-grid">
            {[
              'Understand customer requirements',
              'Identify suitable products and suppliers',
              'Review specifications and commercial needs',
              'Coordinate packaging and shipment requirements',
              'Maintain communication throughout the transaction',
            ].map((item, i) => (
              <div key={item}>
                <span>0{i + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA
        title="Let’s build a business relationship."
        text="Share your product requirement and we can discuss the information needed for the next step."
      />
    </>
  )
}

export function Products() {
  return (
    <>
      <PageMeta
        title="Product Portfolio"
        description="Explore spices, fresh fruits, grains, cereals, flowers and agricultural sourcing opportunities."
      />
      <PageHero
        eyebrow="Agricultural product portfolio"
        title="Products shaped around business requirements."
        text="Explore agricultural product categories for commercial sourcing, wholesale distribution, and international trade discussions."
        image="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=85"
      >
        <Link className="button" to="/contact">
          Make a product inquiry <ArrowRight size={16} />
        </Link>
      </PageHero>
      <Breadcrumbs current="Products" />
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Explore our portfolio"
            title="Four focused product categories"
            text="Product availability, form, grade, and specifications are discussed and confirmed for each enquiry."
          />
          <div className="category-grid">
            {categories.map((category) => (
              <ProductCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container split-grid">
          <div>
            <Eyebrow>Built for B2B</Eyebrow>
            <h2>A product directory—not a retail shop.</h2>
            <p>
              There are no shopping carts, retail prices, or checkout flows here.
              Instead, we provide a clear starting point for commercial buyers to share
              their requirements.
            </p>
          </div>
          <div className="check-list">
            <p><CheckIcon /> Product and variety</p>
            <p><CheckIcon /> Required quantity</p>
            <p><CheckIcon /> Grade or quality specifications</p>
            <p><CheckIcon /> Packaging preferences</p>
            <p><CheckIcon /> Destination and timing</p>
          </div>
        </div>
      </section>

      <CTA
        title="Need a product not listed here?"
        text="Tell us what you are looking for. Product sourcing opportunities can be discussed subject to availability and suitability."
      />
    </>
  )
}

export function ProductCategory() {
  const { slug } = useParams()
  const category = categoryBySlug(slug)
  if (!category) return <NotFound />
  return <CategoryPage category={category} />
}

function CategoryPage({ category }: { category: Category }) {
  return (
    <>
      <PageMeta title={category.name} description={category.description} />
      <PageHero
        eyebrow={category.eyebrow}
        title={category.title}
        text={category.description}
        image={category.image}
      >
        <Link
          className="button"
          to={`/contact?category=${encodeURIComponent(category.name)}`}
        >
          Request product details <ArrowRight size={16} />
        </Link>
      </PageHero>
      <Breadcrumbs category={category} />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow={`${category.name} portfolio`}
            title="Explore sourcing opportunities"
            text="The products below represent enquiry categories. Actual availability, forms, grades, and specifications must be confirmed for each transaction."
          />
          <div className="portfolio-grid">
            {category.products.map((product) => (
              <ProductCard
                key={product.name}
                category={category}
                product={product}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container split-grid requirement-grid">
          <div>
            <Eyebrow>Getting the details right</Eyebrow>
            <h2>Prepared around your product requirements.</h2>
            <p>
              Commercial discussions are more productive when product, quality,
              quantity, packaging, and destination requirements are clear at the
              outset.
            </p>
            <Link
              to={`/contact?category=${encodeURIComponent(category.name)}`}
              className="button"
            >
              Request product details <ArrowRight size={16} />
            </Link>
          </div>
          <div className="check-list">
            {category.considerations.map((item) => (
              <p key={item}>
                <CheckIcon /> {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Related categories"
            title="Continue exploring"
          />
          <div className="category-grid category-grid-three">
            {categories
              .filter((item) => item.slug !== category.slug)
              .slice(0, 3)
              .map((item) => (
                <ProductCard key={item.slug} category={item} />
              ))}
          </div>
        </div>
      </section>

      <CTA
        title={`Discuss your ${category.name.toLowerCase()} requirement.`}
        text="Share the details you need and our team can review your inquiry for the next step."
      />
    </>
  )
}

export function ProductDetail() {
  const { slug, productSlug } = useParams()
  const match = productBySlug(slug, productSlug)
  const [activeImage, setActiveImage] = useState('')

  useEffect(() => {
    if (match) {
      setActiveImage(match.product.image)
      window.scrollTo(0, 0)
    }
  }, [slug, productSlug])

  if (!match) return <NotFound />

  const { category, product } = match
  const displayImage = activeImage || product.image
  const otherProducts = category.products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4)

  const enquiryUrl = `/contact?${new URLSearchParams({
    inquiry: 'quote',
    category: category.name,
    product: product.name,
  }).toString()}`

  return (
    <>
      <PageMeta
        title={`${product.name} | ${category.name}`}
        description={product.overview}
      />
      <Breadcrumbs category={category} current={product.name} />

      <section className="section product-detail-section">
        <div className="container product-detail-grid">
          <div className="product-gallery">
            <div className="product-gallery-main">
              <img src={displayImage} alt={product.name} />
            </div>
            <div className="product-gallery-thumbs">
              {product.gallery.map((imgUrl, index) => (
                <button
                  key={`${imgUrl}-${index}`}
                  type="button"
                  className={displayImage === imgUrl ? 'thumb active' : 'thumb'}
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={`View ${product.name} image ${index + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} view ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail-info">
            <Eyebrow>{category.name} · Product details</Eyebrow>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>
            <p>{product.overview}</p>

            <div className="product-meta-grid">
              <div className="product-meta-card">
                <span>Available forms</span>
                <p>{product.forms.join(', ')}</p>
              </div>
              <div className="product-meta-card">
                <span>Packaging options</span>
                <p>{product.packaging.join(', ')}</p>
              </div>
              <div className="product-meta-card">
                <span>Seasonality & supply</span>
                <p>{product.seasonality}</p>
              </div>
              <div className="product-meta-card">
                <span>Quality & trade notes</span>
                <p>{product.originNotes}</p>
              </div>
            </div>

            <div className="product-detail-actions">
              <Link className="button" to={enquiryUrl}>
                Proceed to Enquiry Form <ArrowRight size={16} />
              </Link>
              <Link
                className="button button-outline"
                to={`/products/${category.slug}`}
              >
                <ArrowLeft size={16} /> Back to {category.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container split-grid requirement-grid">
          <div>
            <Eyebrow>Sourcing specifications</Eyebrow>
            <h2>
              Prepared around your {product.name.toLowerCase()} requirements.
            </h2>
            <p>
              Share your required grade, packaging format, quantity, and
              destination port so our team can align supply options and export
              documentation.
            </p>
            <Link to={enquiryUrl} className="button">
              Request {product.name} quote <ArrowRight size={16} />
            </Link>
          </div>
          <div className="check-list">
            {category.considerations.map((item) => (
              <p key={item}>
                <CheckIcon /> {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {otherProducts.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow={`More ${category.name.toLowerCase()}`}
              title={`Explore other ${category.name.toLowerCase()} products`}
            />
            <div className="portfolio-grid">
              {otherProducts.map((item) => (
                <ProductCard
                  key={item.slug}
                  category={category}
                  product={item}
                  compact
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA
        title={`Ready to enquire about ${product.name.toLowerCase()}?`}
        text="Proceed to the inquiry form with your product details pre-selected and tell us about your quantity and destination market."
      />
    </>
  )
}

export function ImportExport() {
  const docs = [
    'Commercial Invoice',
    'Packing List',
    'Certificate of Origin',
    'Bill of Lading or Air Waybill',
    'Phytosanitary Certificate, where required',
    'Fumigation Certificate, where required',
    'Applicable inspection or quality documents',
    'Other destination-specific documents',
  ]

  const steps = [
    [
      'Inquiry received',
      'The buyer shares product requirements, expected quantity, and destination.',
    ],
    [
      'Requirement assessment',
      'Product, specification, and commercial requirements are reviewed.',
    ],
    [
      'Availability confirmation',
      'Suitable product options and supplier availability are evaluated.',
    ],
    [
      'Commercial discussion',
      'Pricing, quantity, payment terms, and delivery arrangements are discussed.',
    ],
    [
      'Documentation & preparation',
      'Applicable documentation, packaging, and shipment needs are coordinated.',
    ],
    [
      'Shipment coordination',
      'Shipping and delivery arrangements follow agreed terms.',
    ],
    [
      'Follow-up',
      'Communication continues regarding transaction requirements.',
    ],
  ]

  return (
    <>
      <PageMeta
        title="Import & Export"
        description="Learn how gaytri Agro Seeds approaches agricultural product sourcing and international trade coordination."
      />
      <PageHero
        eyebrow="Trade coordination"
        title="Agricultural trade, coordinated with care."
        text="Gaytri Agro Seeds works to coordinate agricultural product sourcing and trade requirements based on buyer specifications, supplier availability, and destination-market needs."
        image={tradeImage}
      />
      <Breadcrumbs current="Import & Export" />

      <section className="section">
        <div className="container service-grid">
          <article>
            <div className="service-icon">
              <Globe2 />
            </div>
            <Eyebrow>Import services</Eyebrow>
            <h2>Supplier and requirement coordination.</h2>
            <p>
              Potential import-related activities may include product sourcing from
              international suppliers, product specification review, commercial
              documentation coordination, shipment planning, and coordination with
              customs brokers or logistics providers where engaged.
            </p>
            <p className="notice">
              Actual import capabilities and product coverage should be confirmed.
            </p>
          </article>
          <article>
            <div className="service-icon">
              <Truck />
            </div>
            <Eyebrow>Export services</Eyebrow>
            <h2>Buyer-focused trade preparation.</h2>
            <p>
              Potential export-related activities may include buyer inquiry management,
              product availability confirmation, packaging requirement assessment,
              export documentation coordination, and shipment planning with freight or
              logistics partners where engaged.
            </p>
            <p className="notice">
              Services are coordinated according to the transaction; not every logistics
              service is provided directly.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <SectionTitle
            eyebrow="A clear sequence"
            title="How a trade transaction works"
            text="The precise process can change according to the product, commercial terms, and destination-market requirements."
          />
          <div className="timeline">
            {steps.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <Eyebrow>Documentation</Eyebrow>
            <h2>International trade documentation.</h2>
            <p>
              Documents vary according to the product, country of origin, destination,
              commercial terms, and applicable regulations. The following are
              commonly relevant depending on the transaction.
            </p>
          </div>
          <div className="document-list">
            {docs.map((doc) => (
              <p key={doc}>
                <FileText size={18} />
                {doc}
              </p>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Discuss your import or export requirements."
        text="Start with the product, quantity, preferred specifications, and destination market."
      />
    </>
  )
}

const certifications = [
  {
    title: 'APEDA RCMC Registration',
    subtitle: 'Issued by APEDA (Ministry of Commerce & Industry, Govt. of India). Eligible for APEDA export promotion schemes, phytosanitary facilitation & global buyer verification.',
    image: assetUrl('/images/certifications/cert-1.png'),
  },
  {
    title: 'Importer-Exporter Code (IEC)',
    subtitle: 'Authorised for international import and export of fresh agricultural & horticultural commodities.',
    image: assetUrl('/images/certifications/cert-3.jpg'),
  },
  {
    title: 'Registration Certificate of Establishment',
    subtitle: 'Madhya Pradesh Shops and Establishments Act, 1958 (Part - A)',
    image: assetUrl('/images/certifications/cert-2.png'),
  },
  {
    title: 'Quality & Lab Compliance',
    subtitle: 'Product inspection & lab testing reports',
    image: assetUrl('/images/certifications/lab-report.pdf'),
  },
]

export function Quality() {
  const [selectedCert, setSelectedCert] = useState<(typeof certifications)[number] | null>(null)

  const parameters = [
    [
      'Spices & cereals',
      'Moisture content, purity, foreign matter, colour and grade, and microbiological parameters where applicable.',
    ],
    [
      'Fresh fruits',
      'Variety, size and grading, maturity, appearance, packaging, and handling requirements.',
    ],
    [
      'Vegetables',
      'Moisture, variety, foreign matter, size and grading, appearance, packaging, and handling requirements.',
    ],
    [
      'Flowers',
      'Variety, stem length where applicable, appearance, freshness, packaging, and handling requirements.',
    ],
  ]

  return (
    <>
      <PageMeta
        title="Quality & Certifications"
        description="gaytri Agro Seeds considers product specifications, documentation and applicable compliance requirements."
      />
      <PageHero
        eyebrow="Quality & compliance"
        title="Quality, compliance, and transparency."
        text="We recognize the importance of product specifications, appropriate documentation, and applicable regulatory requirements in agricultural trade."
        image="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1800&q=85"
      />
      <Breadcrumbs current="Quality & Certifications" />

      <section className="section">
        <div className="container split-grid">
          <div>
            <Eyebrow>Quality approach</Eyebrow>
            <h2>Built into the trade conversation.</h2>
            <p>
              We consider product specification alignment, supplier and product
              information, grade and variety requirements, packaging and labeling
              needs, documentation coordination, and destination-market compliance
              considerations.
            </p>
          </div>
          <div className="check-list">
            <p><CheckIcon /> Product specification alignment</p>
            <p><CheckIcon /> Grade and variety requirements</p>
            <p><CheckIcon /> Packaging and labeling needs</p>
            <p><CheckIcon /> Documentation coordination</p>
            <p><CheckIcon /> Destination-market considerations</p>
          </div>
        </div>
      </section>

   

      <section className="section certifications-section">
        <div className="container">
          <SectionTitle
            eyebrow="Certifications & Registrations"
            title="Verified documents & trade credentials"
            text="Browse our company registrations and compliance certificates. Click any document to view it in full size."
          />
          <div className="certifications-grid">
            {certifications.map((cert) => {
              const isPdf = cert.image.toLowerCase().endsWith('.pdf')
              return (
                <article className="cert-card" key={cert.title}>
                  <button
                    type="button"
                    className="cert-image-btn"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View ${cert.title} ${isPdf ? 'PDF' : 'certificate'}`}
                  >
                    {isPdf ? (
                      <div className="cert-pdf-preview">
                        <FileText size={44} strokeWidth={1.6} />
                        <span>PDF Document</span>
                        <small>Click to view PDF</small>
                      </div>
                    ) : (
                      <img src={cert.image} alt={cert.title} loading="lazy" />
                    )}
                    <span className="cert-zoom">
                      <ZoomIn size={15} /> {isPdf ? 'Open PDF' : 'View full'}
                    </span>
                  </button>
                  <div className="cert-body">
                    <h3>{cert.title}</h3>
                    <p>{cert.subtitle}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {selectedCert && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="cert-lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cert-lightbox-header">
              <div>
                <h3>{selectedCert.title}</h3>
                <p>{selectedCert.subtitle}</p>
              </div>
              <div className="cert-lightbox-actions">
                <a
                  className="cert-open-link"
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in new tab <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="cert-lightbox-close"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="cert-lightbox-media">
              {selectedCert.image.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  className="cert-lightbox-pdf"
                  src={selectedCert.image}
                  title={selectedCert.title}
                />
              ) : (
                <img src={selectedCert.image} alt={selectedCert.title} />
              )}
            </div>
          </div>
        </div>
      )}

         <section className="section section-cream">
        <div className="container">
          <SectionTitle
            eyebrow="Relevant parameters"
            title="Product quality parameters"
            text="Parameters always depend on the individual product and the buyer’s requirements."
          />
          <div className="parameter-grid">
            {parameters.map(([name, text], i) => (
              <article key={name}>
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section">
        <div className="container certification-box">
          <div className="certification-icon">
            <ShieldCheck />
          </div>
          <div>
            <Eyebrow>Certification & compliance information</Eyebrow>
            <h2>Information should be verified before it is published.</h2>
            <p>
              Applicable registrations, certificates, and product-specific documentation
              can be discussed and confirmed according to each transaction. Verified
              certificate names, issuing authorities, registration numbers, and validity
              dates can be added here after authorization.
            </p>
          </div>
          <Link className="button button-outline" to="/contact">
            Discuss requirements <ArrowRight size={16} />
          </Link>
        </div>
      </section> */}

      <CTA
        title="Bring your quality requirements to the conversation."
        text="Share any specification, documentation, packaging, or destination-market requirements with your enquiry."
      />
    </>
  )
}

export function Sustainability() {
  return (
    <>
      <PageMeta
        title="Sustainability"
        description="Learn about the responsible agricultural trade principles that guide gaytri Agro Seeds."
      />
      <PageHero
        eyebrow="Responsible business principles"
        title="Working toward responsible agricultural trade."
        text="We aim to keep responsibility, product care, and long-term agricultural partnerships in view throughout business discussions."
        image="https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=1800&q=85"
      />
      <Breadcrumbs current="Sustainability" />

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Areas of focus"
            title="Responsible choices, considered over time"
            text="These are business principles and areas of focus—not claims of measured environmental achievements."
          />
          <div className="sustain-grid">
            {[
              [
                'Responsible sourcing considerations',
                'We consider product suitability, supply context, and commercial requirements when discussing sourcing.',
              ],
              [
                'Supplier relationships',
                'Constructive, clear relationships are the foundation of a dependable supply conversation.',
              ],
              [
                'Efficient packaging choices',
                'Packaging preferences can be reviewed in line with product needs and buyer requirements.',
              ],
              [
                'Reducing avoidable packaging waste',
                'We are mindful of opportunities to discuss practical packaging choices.',
              ],
              [
                'Responsible product handling',
                'Product-specific handling and shipment requirements are important trade considerations.',
              ],
              [
                'Long-term agricultural partnerships',
                'We value relationships that help create sustainable business momentum.',
              ],
            ].map(([title, text]) => (
              <article key={title}>
                <Leaf />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sustainability-statement">
        <div className="container split-grid">
          <div className="image-landscape">
            <img
              src="https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1200&q=85"
              alt="Green leaves in natural light"
            />
          </div>
          <div>
            <Eyebrow>Clear and careful</Eyebrow>
            <h2>We avoid claims that cannot be supported.</h2>
            <p>
              Gaytri Agro Seeds does not claim carbon neutrality, zero waste,
              organic sourcing, fair-trade certification, or a fully sustainable supply
              chain without verified information. We welcome conversations with
              partners who have specific sourcing and sustainability requirements.
            </p>
            <Link className="text-link" to="/contact">
              Discuss your sourcing priorities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title="Let’s discuss responsible sourcing requirements."
        text="Tell us about the product, documentation, and responsible business considerations that matter to your organization."
      />
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact gaytri Agro Seeds to discuss agricultural product sourcing, requirements and trade coordination."
      />
      <PageHero
        eyebrow="Business inquiries"
        title="Let’s discuss your agricultural product requirements."
        text="Contact Gaytri Agro Seeds to discuss product availability, specifications, quantities, packaging preferences, and import-export requirements."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85"
      />
      <Breadcrumbs current="Contact Us" />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-panel">
            <Eyebrow>Contact information</Eyebrow>
            <h2>Start with the details that matter.</h2>
            <p>
              Official company contact information will be added here once confirmed.
              Until then, please use the prepared inquiry form as the starting point
              for integration.
            </p>
            <div className="placeholder-list">
              <div className="contact-item">
                <Building2 size={17} />
                <p>
                  <span>Company</span>Gaytri Agro Seeds
                </p>
              </div>
              <div className="contact-item">
                <Mail size={17} />
                <p>
                  <span>Email</span>
                  <a href="mailto:Gaytriglobal.exim@gmail.com">
                    Gaytriglobal.exim@gmail.com
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <Phone size={17} />
                <p>
                  <span>Phone</span>
                  <a href="tel:+918349826097">+91-8349826097</a>,{' '}
                  <a href="tel:+917000576198">+91-7000576198</a>
                </p>
              </div>
              <div className="contact-item">
                <MessageCircle size={17} />
                <p>
                  <span>WhatsApp</span>
                  <a
                    href="https://wa.me/+918349826097"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91-8349826097
                  </a>
                  ,{' '}
                  <a
                    href="https://wa.me/+917000576198"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91-7000576198
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <MapPin size={17} />
                <p>
                  <span>Office</span>15 Nariman Point, Phase 01, Ratlam, Madhya
                  Pradesh - 457001, India
                </p>
              </div>
              <div className="contact-item">
                <Clock size={17} />
                <p>
                  <span>Working Hours</span>Monday - Saturday: 09:00 AM - 6:00 PM
                </p>
              </div>
              <div className="contact-item">
                <Globe2 size={17} />
                <p>
                  <span>Country</span>India
                </p>
              </div>
            </div>
            <div className="contact-notice">
              <MapPinned size={20} />
              <span>
                Contact destinations will remain inactive until official details are
                provided.
              </span>
            </div>
          </div>

          <div className="form-panel">
            <Eyebrow>Send an inquiry</Eyebrow>
            <h2>Tell us what you need.</h2>
            <p>
              Fields marked with an asterisk are required. A form service or backend
              will be needed before messages can be delivered.
            </p>
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy information placeholder for gaytri Agro Seeds."
      />
      <PageHero
        eyebrow="Legal information"
        title="Privacy policy"
        text="A clear privacy policy should be completed with verified legal and contact details before the public website is launched."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=85"
      />
      <Breadcrumbs current="Privacy Policy" />

      <section className="section">
        <div className="container prose">
          <h2>Information to complete before publication</h2>
          <p>
            This draft page is a placeholder and is not legal advice. Before launch,
            gaytri Agro Seeds should publish a policy that identifies the legal business
            entity, privacy contact, data collected through the inquiry form, purpose
            and legal basis of processing, retention period, service providers, user
            rights, and applicable jurisdiction.
          </p>
          <h3>Inquiry form data</h3>
          <p>
            Once a form service is configured, explain how names, company details,
            business email addresses, phone numbers, product requirements, and messages
            are handled and secured.
          </p>
          <h3>Contact</h3>
          <p>[Insert verified privacy contact email and official business information.]</p>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section className="not-found section">
      <div className="container">
        <Eyebrow>Page not found</Eyebrow>
        <h1>We couldn’t find that page.</h1>
        <p>The page may have moved or the address may be incomplete.</p>
        <Link className="button" to="/">
          Return to home <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <span className="check-icon">
      <CheckCircle2 size={17} />
    </span>
  )
}
