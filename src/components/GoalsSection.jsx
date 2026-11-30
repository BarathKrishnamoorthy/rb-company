import { Compass, Target, Rocket, CheckCircle2 } from 'lucide-react';
import { GOALS_DATA } from '../data/siteData';

export default function GoalsSection() {
  return (
    <section id="goals" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Target size={14} />
            <span>Our Goals &amp; Direction</span>
          </div>
          <h2 className="section-title">Vision, Mission &amp; Long-Term Goals</h2>
          <p className="section-subtitle">
            Every product we launch and every service we deliver is guided by a clear commitment to empowering businesses digitally.
          </p>
        </div>

        <div className="goals-grid">
          <article className="goal-card vision-highlight">
            <div className="goal-icon">
              <Compass size={24} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Our Vision</h3>
            <p style={{ fontSize: '1.03rem', color: 'var(--text-on-dark)', lineHeight: 1.7 }}>
              {GOALS_DATA.vision}
            </p>
          </article>

          <article className="goal-card">
            <div className="goal-icon">
              <Rocket size={24} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Our Mission</h3>
            <ul className="goal-list">
              {GOALS_DATA.mission.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="goal-card">
            <div className="goal-icon">
              <Target size={24} />
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Our Goals</h3>
            <ul className="goal-list">
              {GOALS_DATA.goals.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

