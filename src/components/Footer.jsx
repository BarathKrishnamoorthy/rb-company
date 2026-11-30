import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_DATA, SERVICES_DATA } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

function SocialIcon({ kind }) {
  switch (kind) {
    case 'linkedin':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'github':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
  }
}

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goHash = (hash) => {
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ color: '#ffffff', marginBottom: 14 }}>
              <span className="brand-mark">RB</span>
              <span>{COMPANY_INFO.name}</span>
            </Link>
            <p style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.92rem', maxWidth: 320 }}>
              RBNextwave is an IT services and software product company transforming ideas into scalable web, mobile, and SaaS digital solutions for Indian and international businesses.
            </p>
            <div className="social-row">
              {COMPANY_INFO.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label={social.name}
                >
                  <SocialIcon kind={social.key} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {[
                { label: 'Home', hash: '#home' },
                { label: 'About Us', hash: '#about' },
                { label: 'Our Goals', hash: '#goals' },
                { label: 'Why Choose Us', hash: '#why-us' },
                { label: 'Contact Us', hash: '#contact' },
              ].map((link) => (
                <li key={link.hash}>
                  <a
                    href={`/${link.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goHash(link.hash);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Our Products &amp; Services</h4>
            <ul className="footer-links">
              {PRODUCTS_DATA.map((product) => (
                <li key={product.slug}>
                  <Link to={`/products/${product.slug}`}>{product.name}</Link>
                </li>
              ))}
              {SERVICES_DATA.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <a
                    href="/#services"
                    onClick={(e) => {
                      e.preventDefault();
                      goHash('#services');
                    }}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact Details</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Mail size={15} style={{ flexShrink: 0, color: '#a5b4fc' }} />
                <a href={`mailto:${COMPANY_INFO.contact.email}`}>{COMPANY_INFO.contact.email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Phone size={15} style={{ flexShrink: 0, color: '#a5b4fc' }} />
                <span>{COMPANY_INFO.contact.phone}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <MapPin size={15} style={{ flexShrink: 0, color: '#a5b4fc' }} />
                <span>{COMPANY_INFO.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {CURRENT_YEAR} RBNextwave. All rights reserved.</div>
          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
