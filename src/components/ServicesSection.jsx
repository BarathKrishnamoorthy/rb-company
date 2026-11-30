import {
  Code2,
  Globe,
  LayoutDashboard,
  Smartphone,
  ShoppingBag,
  Layers,
  Workflow,
  ShieldCheck,
  Compass,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';

const ICON_MAP = {
  Code2,
  Globe,
  LayoutDashboard,
  Smartphone,
  ShoppingBag,
  Layers,
  Workflow,
  ShieldCheck,
  Compass,
};

export default function ServicesSection({ onSelectInterest }) {
  const handleEnquireService = (serviceTitle) => {
    onSelectInterest(`Service: ${serviceTitle}`);
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Wrench size={14} />
            <span>Our Services</span>
          </div>
          <h2 className="section-title">Comprehensive IT &amp; Software Services</h2>
          <p className="section-subtitle">
            From custom business applications to full-scale SaaS platforms and ongoing technical care, RBNextwave delivers end-to-end digital execution.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Code2;
            return (
              <article key={service.id} className="service-card">
                <div className="service-icon-box">
                  <IconComponent size={23} />
                </div>
                <span className="service-tag">{service.tag}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <button
                  type="button"
                  className="service-link"
                  onClick={() => handleEnquireService(service.title)}
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

