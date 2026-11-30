import { Building2, Users, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-layout">
          <div>
            <div className="eyebrow">
              <Building2 size={14} />
              <span>About Us</span>
            </div>
            <h2 className="section-title">About RBNextwave</h2>
            <div className="about-story">
              {COMPANY_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <div className="about-highlights">
              <div className="about-pill-card">
                <strong>Practical &amp; Scalable</strong>
                <span>Built for individuals, startups, and growing enterprises.</span>
              </div>
              <div className="about-pill-card">
                <strong>Product + Service DNA</strong>
                <span>Own SaaS products alongside bespoke software engineering.</span>
              </div>
              <div className="about-pill-card">
                <strong>India &amp; Global Reach</strong>
                <span>Serving domestic businesses and international partners.</span>
              </div>
              <div className="about-pill-card">
                <strong>Real Business Value</strong>
                <span>Combining modern technology, creativity, and domain insight.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Co-CEOs & Partners Leadership Section */}
        <div className="leadership-wrapper">
          <div className="leadership-header">
            <div>
              <div className="eyebrow">
                <Users size={14} />
                <span>Leadership &amp; Partners</span>
              </div>
              <h3 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: 6 }}>
                Meet Our Co-CEOs &amp; Partners
              </h3>
              <p className="section-subtitle" style={{ fontSize: '0.98rem' }}>
                Driven by a balanced partnership uniting people leadership and software engineering excellence.
              </p>
            </div>
          </div>

          <div className="leadership-grid">
            {COMPANY_INFO.leadership.map((leader) => (
              <article key={leader.id} className="leader-card">
                <div className="leader-photo-wrap">
                  <img
                    src={leader.photo}
                    alt={`${leader.title} - RBNextwave Partner`}
                    className="leader-photo"
                    style={{ objectPosition: leader.photoPosition || 'center center' }}
                    loading="lazy"
                  />
                </div>
                <div className="leader-body">
                  <span className="leader-badge">
                    <Sparkles size={12} style={{ marginRight: 5 }} />
                    {leader.badge}
                  </span>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{leader.title}</h4>
                  <div className="leader-role-sub">{leader.roleSummary}</div>
                  <p className="leader-bio">{leader.bio}</p>
                  <div className="leader-tags">
                    {leader.highlights.map((item) => (
                      <span key={item} className="leader-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

