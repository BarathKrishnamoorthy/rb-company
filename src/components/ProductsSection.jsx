import { Link } from 'react-router-dom';
import { Package, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/siteData';

export default function ProductsSection({ onSelectInterest }) {
  return (
    <section id="products" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Package size={14} />
            <span>Our Products</span>
          </div>
          <h2 className="section-title">Software Products Built for Real Growth</h2>
          <p className="section-subtitle">
            Explore RBNextwave’s specialized digital products—engineered to simplify operations, engage customers, and scale seamlessly.
          </p>
        </div>

        <div className="products-grid">
          {PRODUCTS_DATA.map((product) => (
            <article key={product.slug} className="product-card">
              <div className="product-media">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="product-badge">{product.badge}</span>
              </div>

              <div className="product-body">
                <div className="product-cat">{product.category}</div>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.tagline}</p>

                <ul className="product-features">
                  {product.features.slice(0, 5).map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-actions">
                  <Link to={`/products/${product.slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    <span>View Product</span>
                    <ArrowRight size={15} />
                  </Link>

                  {product.demoUrl ? (
                    <a
                      href={product.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      title={product.demoLabel}
                    >
                      <ExternalLink size={14} />
                      <span>Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        onSelectInterest(`Product Demo: ${product.name}`);
                        const el = document.querySelector('#contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span>Enquire</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

