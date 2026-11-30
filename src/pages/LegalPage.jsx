import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

export default function LegalPage({ type }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [type]);

  const isPrivacy = type === 'privacy';

  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 840 }}>
        <Link to="/" className="breadcrumb">
          <ArrowLeft size={15} />
          <span>Back to Home</span>
        </Link>

        <div className="detail-panel">
          <div className="eyebrow">
            <Shield size={14} />
            <span>Legal Information</span>
          </div>
          <h1 className="section-title" style={{ marginBottom: 10 }}>
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 28 }}>
            Last updated: {CURRENT_YEAR} · {COMPANY_INFO.name}
          </p>

          {isPrivacy ? (
            <div className="about-story">
              <p>
                {COMPANY_INFO.name} respects your privacy and is committed to protecting the personal and business details you share with us when inquiring about our software products or IT services.
              </p>
              <h3 style={{ marginTop: 12 }}>1. Information We Collect</h3>
              <p>
                When you submit an enquiry or demo request, we collect contact information such as your name, email address, phone number, company name, country, and project requirements so our team can respond accurately.
              </p>
              <h3 style={{ marginTop: 12 }}>2. How We Use Information</h3>
              <p>
                Your details are used solely to schedule product demonstrations, prepare business quotations, deliver requested software services, and provide ongoing technical support. We never sell or rent your data to third parties.
              </p>
              <h3 style={{ marginTop: 12 }}>3. Contact Us</h3>
              <p>
                For privacy questions or data removal requests, please contact us at{' '}
                <a href={`mailto:${COMPANY_INFO.contact.email}`} style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                  {COMPANY_INFO.contact.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="about-story">
              <p>
                Welcome to {COMPANY_INFO.name}. By accessing this website or requesting demonstrations and IT services, you agree to the following terms and conditions.
              </p>
              <h3 style={{ marginTop: 12 }}>1. Products &amp; Services</h3>
              <p>
                Product features, live demos, and service timelines presented on this website are for informational and quotation purposes. Final project deliverables, licensing, and support agreements are governed by individual client proposals.
              </p>
              <h3 style={{ marginTop: 12 }}>2. Intellectual Property</h3>
              <p>
                All RBNextwave branding, software product concepts, UI designs, and custom content on this site remain the intellectual property of {COMPANY_INFO.name} unless explicitly transferred under a signed agreement.
              </p>
              <h3 style={{ marginTop: 12 }}>3. Limitation of Liability</h3>
              <p>
                {COMPANY_INFO.name} strives to keep all product information accurate and up to date and reserves the right to enhance or update product specifications at any time.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
