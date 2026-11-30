import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Palette, ChevronDown, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, THEME_OPTIONS } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', hash: '#home' },
  { label: 'About Us', hash: '#about' },
  { label: 'Our Goals', hash: '#goals' },
  { label: 'Our Products', hash: '#products' },
  { label: 'Our Services', hash: '#services' },
  { label: 'Why Choose Us', hash: '#why-us' },
  { label: 'Contact Us', hash: '#contact' },
];

export default function Navbar({ theme, setTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavClick = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          to="/"
          className="brand-logo"
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark">RB</span>
          <span>{COMPANY_INFO.name}</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.hash}
              href={`/${item.hash}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.hash);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="theme-switcher" ref={dropdownRef}>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-label="Switch website color theme"
            >
              <Palette size={15} />
              <span>Theme</span>
              <ChevronDown size={14} />
            </button>

            {themeMenuOpen && (
              <div className="theme-dropdown" role="menu">
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`theme-option ${theme === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      setTheme(opt.id);
                      setThemeMenuOpen(false);
                    }}
                  >
                    <span>{opt.label}</span>
                    <span className="theme-swatches">
                      {opt.swatch.map((color, i) => (
                        <span key={i} className="swatch-dot" style={{ backgroundColor: color }} />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="/#contact"
            className="btn btn-primary btn-sm nav-quote-btn"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
          >
            <span>Get Quote</span>
            <ArrowRight size={15} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.hash}
            href={`/${item.hash}`}
            className="mobile-drawer-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.hash);
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="/#contact"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: 8 }}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#contact');
          }}
        >
          <span>Get a Free Quote</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </header>
  );
}

