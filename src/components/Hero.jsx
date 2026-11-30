import { ArrowRight, Sparkles, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_DATA } from '../data/siteData';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <Sparkles size={15} />
            <span>IT Services &amp; Software Product Company</span>
          </div>

          <h1 className="hero-title">
            Transforming Ideas Into <span className="gradient-text">Powerful Digital Solutions</span>
          </h1>

          <p className="hero-desc">{COMPANY_INFO.heroDescription}</p>

          <div className="hero-cta">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollTo('#products')}
            >
              <span>Explore Our Products</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollTo('#contact')}
            >
              <span>Contact Us</span>
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">4+ SaaS</div>
              <div className="hero-stat-label">Industry-Ready Products</div>
            </div>
            <div>
              <div className="hero-stat-value">9 Services</div>
              <div className="hero-stat-label">End-to-End IT Delivery</div>
            </div>
            <div>
              <div className="hero-stat-value">Global</div>
              <div className="hero-stat-label">India &amp; International Clients</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="saas-stage">
            <div className="stage-topbar">
              <div className="window-dots">
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#10b981' }} />
              </div>
              <span className="stage-badge">RBNextwave Digital Ecosystem</span>
            </div>

            <div className="stage-grid">
              <div className="stage-metric-card">
                <div className="stage-metric-label">Active Product Suite</div>
                <div className="stage-metric-value">4 Live Platforms</div>
              </div>
              <div className="stage-metric-card">
                <div className="stage-metric-label">Client Reliability</div>
                <div className="stage-metric-value">99.9% Uptime</div>
              </div>
            </div>

            <div className="stage-bars" aria-hidden="true">
              <div className="stage-bar" style={{ height: '42%' }} />
              <div className="stage-bar" style={{ height: '65%', animationDelay: '0.2s' }} />
              <div className="stage-bar" style={{ height: '54%', animationDelay: '0.4s' }} />
              <div className="stage-bar" style={{ height: '78%', animationDelay: '0.6s' }} />
              <div className="stage-bar" style={{ height: '68%', animationDelay: '0.8s' }} />
              <div className="stage-bar" style={{ height: '92%', animationDelay: '1s' }} />
              <div className="stage-bar" style={{ height: '85%', animationDelay: '1.2s' }} />
            </div>

            <div className="stage-products-strip">
              {PRODUCTS_DATA.map((prod) => (
                <div key={prod.slug} className="stage-product-row">
                  <span style={{ fontWeight: 600 }}>{prod.name}</span>
                  <span className="stage-status-pill">{prod.category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="floating-chip top">
            <Layers size={18} style={{ color: 'var(--accent-primary)' }} />
            <div>
              <div style={{ fontSize: '0.78rem' }}>Scalable Architecture</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Web · Mobile · Cloud</div>
            </div>
          </div>

          <div className="floating-chip bottom">
            <ShieldCheck size={18} style={{ color: 'var(--success)' }} />
            <div>
              <div style={{ fontSize: '0.78rem' }}>Trusted Engineering</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={11} /> India &amp; Global Delivery
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

