import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  CalendarCheck,
  MessageSquare,
  Sparkles,
  X,
  Mail,
} from 'lucide-react';
import { PRODUCTS_DATA, COMPANY_INFO } from '../data/siteData';
import ProductPreviewMockup from '../components/ProductPreviewMockup';

export default function ProductDetailPage({ onSelectInterest }) {
  const { slug } = useParams();
  return <ProductDetailContent key={slug} slug={slug} onSelectInterest={onSelectInterest} />;
}

function ProductDetailContent({ slug, onSelectInterest }) {
  const navigate = useNavigate();
  const product = PRODUCTS_DATA.find((item) => item.slug === slug);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoPhone, setDemoPhone] = useState('');
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <main className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
          <h1 className="section-title">Product Not Found</h1>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            The product page you are looking for does not exist or may have moved.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </main>
    );
  }

  const activeSlide = product.gallerySlides[activeSlideIdx] || product.gallerySlides[0];
  const otherProducts = PRODUCTS_DATA.filter((p) => p.slug !== product.slug);

  const handleGoEnquiry = () => {
    onSelectInterest(`Product: ${product.name}`);
    navigate('/#contact');
  };

  const handleDemoRequestSubmit = (e) => {
    e.preventDefault();
    if (!demoName.trim() || !demoEmail.trim()) return;
    setDemoSubmitted(true);
  };

  return (
    <main>
      <section className="product-hero-band">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#products">Our Products</Link>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{product.name}</span>
          </div>

          <div className="detail-hero-grid">
            <div>
              <div className="eyebrow">
                <Sparkles size={14} />
                <span>{product.category}</span>
              </div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}>
                {product.name}
              </h1>
              <p className="hero-desc" style={{ marginBottom: 18 }}>
                {product.tagline}
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>{product.overview}</p>

              <div className="hero-cta" style={{ marginBottom: 16 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setDemoSubmitted(false);
                    setDemoModalOpen(true);
                  }}
                >
                  <CalendarCheck size={17} />
                  <span>Request a Demo</span>
                </button>

                <button type="button" className="btn btn-secondary" onClick={handleGoEnquiry}>
                  <MessageSquare size={17} />
                  <span>Contact / Enquiry</span>
                </button>

                {product.demoUrl && (
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <ExternalLink size={16} />
                    <span>{product.demoLabel}</span>
                  </a>
                )}
              </div>

              {product.demoNote && (
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Note: {product.demoNote}
                </p>
              )}
            </div>

            {/* Screenshots and Interactive Gallery */}
            <div>
              <div className="gallery-stage">
                <div
                  className={`gallery-main ${
                    activeSlide.type !== 'image' ? 'gallery-main--mockup' : ''
                  }`}
                >
                  {activeSlide.type === 'image' ? (
                    <img src={activeSlide.src} alt={`${product.name} - ${activeSlide.title}`} />
                  ) : (
                    <ProductPreviewMockup variant={activeSlide.variant} />
                  )}
                </div>
                <div className="gallery-caption">
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.92rem' }}>{activeSlide.title}</strong>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{activeSlide.caption}</span>
                  </div>
                  <span className="leader-badge">
                    {activeSlideIdx + 1} / {product.gallerySlides.length}
                  </span>
                </div>
              </div>

              <div className="gallery-thumbs">
                {product.gallerySlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`gallery-thumb-btn ${idx === activeSlideIdx ? 'active' : ''}`}
                    onClick={() => setActiveSlideIdx(idx)}
                  >
                    {slide.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-two-col">
            <div className="detail-panel">
              <div className="eyebrow">Features &amp; Functionality</div>
              <h2 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Core Capabilities</h2>
              <div className="feature-detail-list">
                {product.detailedFeatures.map((feat) => (
                  <div key={feat.title} className="feature-detail-item">
                    <h4>{feat.title}</h4>
                    <p>{feat.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="detail-panel">
                <div className="eyebrow">Customer Value</div>
                <h2 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: 16 }}>
                  Benefits for Customers
                </h2>
                <ul className="product-features" style={{ gap: 14 }}>
                  {product.benefits.map((benefit) => (
                    <li key={benefit} style={{ alignItems: 'flex-start' }}>
                      <CheckCircle2 size={18} style={{ marginTop: 3 }} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-panel" style={{ background: 'var(--bg-dark)', color: '#ffffff' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 10 }}>
                  Interested in {product.name}?
                </h3>
                <p style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.94rem', marginBottom: 20 }}>
                  Book a personalized walkthrough or ask RBNextwave for custom deployment and pricing.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setDemoSubmitted(false);
                      setDemoModalOpen(true);
                    }}
                  >
                    Request a Demo
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={handleGoEnquiry}
                  >
                    Contact / Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Explore Other Products */}
          <div style={{ marginTop: 64 }}>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: 20 }}>
              Explore More RBNextwave Products
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                gap: 20,
              }}
            >
              {otherProducts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  className="detail-panel"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
                >
                  <div>
                    <div className="product-cat" style={{ marginBottom: 4 }}>
                      {item.category}
                    </div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 4 }}>{item.name}</h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item.tagline}</p>
                  </div>
                  <span className="btn btn-secondary btn-sm">View</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request a Demo Modal */}
      {demoModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Request a Demo">
          <div className="modal-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div className="product-cat">Live Walkthrough</div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Request a Demo: {product.name}</h3>
              </div>
              <button
                type="button"
                className="mobile-menu-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {demoSubmitted ? (
              <div className="enquiry-success-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--success)' }}>
                  <CheckCircle2 size={22} />
                  <strong>Demo Request Prepared!</strong>
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  Thanks, <strong>{demoName}</strong>! Click below to send your demo request for{' '}
                  <strong>{product.name}</strong> directly to RBNextwave.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href={`mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
                      `Demo Request: ${product.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${demoName}\nEmail: ${demoEmail}\nPhone: ${demoPhone || 'N/A'}\nProduct: ${product.name}\nPlease schedule a product demonstration.`
                    )}`}
                    className="btn btn-primary btn-sm"
                  >
                    <Mail size={15} />
                    <span>Send Demo Email</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setDemoModalOpen(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDemoRequestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="demoName">
                    Full Name *
                  </label>
                  <input
                    id="demoName"
                    required
                    type="text"
                    className="form-control"
                    placeholder="Your full name"
                    value={demoName}
                    onChange={(e) => setDemoName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="demoEmail">
                    Email Address *
                  </label>
                  <input
                    id="demoEmail"
                    required
                    type="email"
                    className="form-control"
                    placeholder="you@company.com"
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="demoPhone">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="demoPhone"
                    type="tel"
                    className="form-control"
                    placeholder="+91 98765 43210"
                    value={demoPhone}
                    onChange={(e) => setDemoPhone(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
                  Confirm Demo Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
