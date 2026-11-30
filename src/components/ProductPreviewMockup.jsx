import { CheckCircle2, CreditCard, MessageCircle, ShoppingCart, Wrench, Bell, Shield } from 'lucide-react';

const MOCKUP_CONTENT = {
  'erm-transactions': {
    header: 'ERM · Live Payment & Transaction Ledger',
    badge: 'Every Rupee Matters',
    rows: [
      { label: 'INV-2048 · Apex Traders · UPI / Bank Transfer', status: 'Paid · ₹42,500' },
      { label: 'INV-2049 · Sri Motors · Partial Settlement', status: 'Due · ₹8,200' },
      { label: 'INV-2050 · Cloud Retail Co. · Subscription Renewal', status: 'Paid · ₹19,999' },
    ],
    footer: 'Real-time payment tracking, dues status & verified ledger entries',
    icon: CreditCard,
  },
  'erm-reports': {
    header: 'ERM · Cashflow & Financial Analytics',
    badge: 'Live Dashboard',
    rows: [
      { label: 'Monthly Collections · 94.6% On-Time Settlement', status: '₹6,84,200' },
      { label: 'Pending Receivables · Automated Follow-Up Active', status: '₹38,900' },
      { label: 'Net Operating Cashflow · Healthy Margin', status: '+24.8% MoM' },
    ],
    footer: 'Complete financial visibility built for fast business decisions',
    icon: Bell,
  },
  'bike-jobs': {
    header: 'Bike Workshop · Active Job Queue',
    badge: '14 Active Bikes',
    rows: [
      { label: 'TN-09-BW-4821 · Royal Enfield Classic 350', status: 'In Service' },
      { label: 'KA-01-XY-9920 · Yamaha R15 V4', status: 'Quality Check' },
      { label: 'TN-11-AB-3310 · Honda Activa 6G', status: 'Ready for Pickup' },
    ],
    footer: 'Real-time mechanic assignment & service history log',
    icon: Wrench,
  },
  'bike-billing': {
    header: 'Billing & Automated Service Reminders',
    badge: 'GST Invoice Ready',
    rows: [
      { label: 'Invoice #BW-1042 · Full Service + Brake Pads', status: 'Paid · ₹2,450' },
      { label: 'SMS/WhatsApp Reminder · Due in 7 Days', status: 'Scheduled' },
      { label: 'Monthly Workshop Revenue Report', status: '+28% Growth' },
    ],
    footer: 'Automated customer reminders & instant digital receipts',
    icon: Bell,
  },
  'hellobro-feed': {
    header: 'Hello Bro · Available Carpool Rides',
    badge: 'Live Matching',
    rows: [
      { label: 'Chennai → Bengaluru · 07:30 AM · 2 Seats Left', status: '₹650 / seat' },
      { label: 'Coimbatore → Salem · 09:15 AM · Verified Driver', status: '₹320 / seat' },
      { label: 'IT Park Daily Commute · AC Sedan · 4.9★', status: 'Instant Book' },
    ],
    footer: 'Smart route matching with transparent per-seat cost splitting',
    icon: MessageCircle,
  },
  'hellobro-mobile': {
    header: 'Hello Bro · Live Trip Safety & Ride Chat',
    badge: 'Trip Active',
    rows: [
      { label: 'Driver & Co-Rider Identity Verification', status: 'Verified' },
      { label: 'Live GPS Route Sharing & SOS Alert', status: 'Protected' },
      { label: 'Pickup Coordination Chat · Arriving in 4 mins', status: 'Connected' },
    ],
    footer: 'Built-in safety, live GPS sharing, and real-time ride messaging',
    icon: Shield,
  },
  'ecom-store': {
    header: 'Ecommerce Storefront · Cart & Razorpay Checkout',
    badge: 'Razorpay Verified',
    rows: [
      { label: 'Dynamic Product Catalog & Category Filters', status: 'Live Store' },
      { label: 'Smart Cart Drawer · Coupon & Tax Calculation', status: 'Active' },
      { label: 'Razorpay Gateway · UPI / Cards / NetBanking', status: 'Secured' },
    ],
    footer: 'Seamless shopping experience built for conversion',
    icon: ShoppingCart,
  },
  'ecom-admin': {
    header: 'Admin & Super Admin Control Portals',
    badge: 'Multi-Role Access',
    rows: [
      { label: 'Order Fulfillment & Customer Directory', status: 'Admin Portal' },
      { label: 'Theme Branding, Logo & SEO Settings', status: 'Custom UI' },
      { label: 'Multi-Store Oversight & Analytics', status: 'Super Admin' },
    ],
    footer: 'Full operational governance without touching code',
    icon: CreditCard,
  },
};

export default function ProductPreviewMockup({ variant }) {
  const data = MOCKUP_CONTENT[variant] || MOCKUP_CONTENT['bike-jobs'];
  const Icon = data.icon;

  return (
    <div className="mockup-canvas">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.95rem' }}>
          <Icon size={18} style={{ color: '#a5b4fc' }} />
          <span>{data.header}</span>
        </div>
        <span className="stage-badge">{data.badge}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.rows.map((row) => (
          <div key={row.label} className="mockup-row">
            <span>{row.label}</span>
            <span className="stage-status-pill">{row.status}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: '#cbd5e1' }}>
        <CheckCircle2 size={14} style={{ color: '#6ee7b7' }} />
        <span>{data.footer}</span>
      </div>
    </div>
  );
}

