import {
  Cpu,
  Briefcase,
  Wallet,
  TrendingUp,
  HeartHandshake,
  Headphones,
  Award,
} from 'lucide-react';
import { WHY_CHOOSE_DATA } from '../data/siteData';

const WHY_ICONS = {
  Cpu,
  Briefcase,
  Wallet,
  TrendingUp,
  HeartHandshake,
  Headphones,
};

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Award size={14} />
            <span>Why Choose Us?</span>
          </div>
          <h2 className="section-title">Why Choose RBNextwave?</h2>
          <p className="section-subtitle">
            Businesses in India and across the globe partner with us for engineering clarity, speed, affordability, and dependable support.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const Icon = WHY_ICONS[item.icon] || Cpu;
            return (
              <article key={item.title} className="why-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="service-icon-box">
                    <Icon size={22} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: 'var(--text-muted)',
                      opacity: 0.65,
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="service-title">{item.title}</h3>
                <p className="service-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

