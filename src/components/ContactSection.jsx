import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS_DATA, SERVICES_DATA } from '../data/siteData';

const INTEREST_OPTIONS = [
  ...PRODUCTS_DATA.map((p) => `Product: ${p.name}`),
  ...PRODUCTS_DATA.map((p) => `Product Demo: ${p.name}`),
  ...SERVICES_DATA.map((s) => `Service: ${s.title}`),
  'General Business Enquiry / Custom Quote',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  country: 'India',
  interest: 'Product: Bike Workshop Management System',
  message: '',
};

export default function ContactSection({ selectedInterest, onSelectInterest }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  const currentInterest =
    selectedInterest && INTEREST_OPTIONS.includes(selectedInterest)
      ? selectedInterest
      : form.interest;

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.country.trim()) nextErrors.country = 'Country is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'interest' && onSelectInterest) {
      onSelectInterest(value);
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceId = `RBN-${Date.now().toString().slice(-6)}`;
    const payload = {
      ...form,
      interest: currentInterest,
      referenceId,
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('rbnextwave_enquiries') || '[]');
      localStorage.setItem('rbnextwave_enquiries', JSON.stringify([payload, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues in static preview
    }

    setSubmittedEnquiry(payload);
  };

  const buildSummaryText = (item) =>
    [
      `RBNextwave Business Enquiry (${item.referenceId})`,
      `Name: ${item.fullName}`,
      `Email: ${item.email}`,
      `Phone: ${item.phone}`,
      `Company: ${item.companyName || 'N/A'}`,
      `Country: ${item.country}`,
      `Interested In: ${item.interest}`,
      `Message: ${item.message}`,
    ].join('\n');

  const handleCopy = async () => {
    if (!submittedEnquiry) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedEnquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const mailtoUrl = submittedEnquiry
    ? `mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
        `[${submittedEnquiry.referenceId}] ${submittedEnquiry.interest}`
      )}&body=${encodeURIComponent(buildSummaryText(submittedEnquiry))}`
    : '#';

  const whatsappUrl = submittedEnquiry
    ? `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
        buildSummaryText(submittedEnquiry)
      )}`
    : '#';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <MessageSquare size={14} />
            <span>Contact Us</span>
          </div>
          <h2 className="section-title">Start a Conversation With RBNextwave</h2>
          <p className="section-subtitle">
            Request a live product demo, discuss a custom software project, or ask for a business quotation for India or international delivery.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-panel">
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 10 }}>
                Let’s Build Something Impactful
              </h3>
              <p style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.95rem' }}>
                Whether you need Bike Workshop Management System, Hello Bro, our Ecommerce platform, or bespoke IT engineering—our team is ready to help.
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <Mail size={19} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-on-dark-muted)' }}>Email Us</div>
                <a href={`mailto:${COMPANY_INFO.contact.email}`} style={{ fontWeight: 600 }}>
                  {COMPANY_INFO.contact.email}
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <Phone size={19} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-on-dark-muted)' }}>Phone / WhatsApp</div>
                <div style={{ fontWeight: 600 }}>{COMPANY_INFO.contact.phone}</div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <MapPin size={19} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-on-dark-muted)' }}>Service Regions</div>
                <div style={{ fontWeight: 600 }}>{COMPANY_INFO.contact.location}</div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-icon">
                <Clock size={19} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-on-dark-muted)' }}>Business Hours</div>
                <div style={{ fontWeight: 600 }}>{COMPANY_INFO.contact.businessHours}</div>
              </div>
            </div>
          </aside>

          <div className="contact-form-card">
            {submittedEnquiry ? (
              <div className="enquiry-success-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--success)' }}>
                  <CheckCircle2 size={26} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Enquiry Prepared Successfully!</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Thank you, <strong>{submittedEnquiry.fullName}</strong>. Your enquiry reference is{' '}
                  <strong>{submittedEnquiry.referenceId}</strong> for{' '}
                  <strong>{submittedEnquiry.interest}</strong>.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                  Send your prepared enquiry directly via Email or WhatsApp below, or copy the details:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
                  <a href={mailtoUrl} className="btn btn-primary btn-sm">
                    <Mail size={15} />
                    <span>Send via Email</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <MessageSquare size={15} />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setSubmittedEnquiry(null);
                      setForm(INITIAL_FORM);
                    }}
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fullName">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-control"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="companyName">
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      className="form-control"
                      placeholder="Your business or startup"
                      value={form.companyName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="country">
                      Country *
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      className="form-control"
                      placeholder="India, UAE, USA, UK..."
                      value={form.country}
                      onChange={handleChange}
                    />
                    {errors.country && <span className="form-error">{errors.country}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="interest">
                      Interested Product / Service *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      className="form-control"
                      value={currentInterest}
                      onChange={handleChange}
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group full">
                    <label className="form-label" htmlFor="message">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="form-control"
                      placeholder="Tell us about your project requirements, timeline, or demo request..."
                      value={form.message}
                      onChange={handleChange}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div className="form-group full" style={{ marginTop: 4 }}>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      <Send size={17} />
                      <span>Submit Business Enquiry</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
