export const THEME_OPTIONS = [
  {
    id: 'black-gold',
    label: 'Black + Gold',
    swatch: ['#070a11', '#131929', '#eab308'],
  },
  {
    id: 'navy-purple',
    label: 'Navy + Purple + Blue',
    swatch: ['#ffffff', '#0f172a', '#6366f1'],
  },
  {
    id: 'white-blue',
    label: 'White + Blue',
    swatch: ['#ffffff', '#0c4a6e', '#2563eb'],
  },
];

export const COMPANY_INFO = {
  name: 'RBNextwave',
  tagline: 'IT Services & Software Product Company',
  heroHeading: 'Transforming Ideas Into Powerful Digital Solutions',
  heroDescription:
    'RBNextwave is a technology-driven company focused on building innovative software products and digital solutions. We help businesses simplify their operations, improve productivity, and grow through modern technology.',
  aboutParagraphs: [
    'RBNextwave is an IT services and software product development company focused on delivering practical, scalable, and innovative digital solutions.',
    'We develop business applications, web platforms, and customized software products that help individuals, startups, and organizations manage their business operations more efficiently.',
    'Our focus is on combining technology, creativity, and business understanding to create solutions that deliver real value.',
  ],
  leadership: [
    {
      id: 'ceo-hr',
      title: 'Co-CEO & HR Generalist',
      badge: 'Co-Founder · Partner',
      roleSummary: 'HR Generalist & Co-CEO of RBNextwave',
      bio: 'Leads human resources, talent strategy, organizational culture, and client partnerships at RBNextwave—ensuring every team and client engagement thrives with clarity, accountability, and trust.',
      photo: '/images/ceo-hr.jpg',
      photoPosition: 'center 24%',
      highlights: ['People & HR Leadership', 'Client Success & Operations', 'Strategic Partnerships'],
    },
    {
      id: 'ceo-developer',
      title: 'Co-CEO & Lead Software Developer',
      badge: 'Co-Founder · Partner',
      roleSummary: 'Software Developer & Co-CEO of RBNextwave',
      bio: 'Spearheads product architecture, full-stack software engineering, and scalable digital delivery—turning ambitious business concepts into fast, reliable web, mobile, and SaaS platforms.',
      photo: '/images/ceo-developer.jpg',
      photoPosition: 'center 32%',
      highlights: ['Full-Stack Architecture', 'SaaS & Product Engineering', 'Technology Innovation'],
    },
  ],
  contact: {
    email: 'contact@rbnextwave.com',
    phone: '+91 63799 76620',
    location: 'India · Serving Clients Worldwide',
    businessHours: 'Mon – Sat · 9:30 AM – 6:30 PM IST',
    whatsappNumber: '6379976620',
  },
  socialLinks: [
    { name: 'LinkedIn', href: 'https://linkedin.com', key: 'linkedin' },
    { name: 'GitHub', href: 'https://github.com', key: 'github' },
    { name: 'Instagram', href: 'https://instagram.com', key: 'instagram' },
    { name: 'X / Twitter', href: 'https://x.com', key: 'twitter' },
  ],
};

export const GOALS_DATA = {
  vision:
    'To become a trusted technology company that empowers businesses through innovative digital products and smart software solutions.',
  mission: [
    'Build reliable and user-friendly software products.',
    'Help businesses move towards digital transformation.',
    'Deliver affordable and scalable technology solutions.',
    'Support startups and growing businesses.',
    'Continuously improve our products using modern technologies.',
  ],
  goals: [
    'Develop useful software products for different industries.',
    'Expand our customer base in India and internationally.',
    'Build long-term relationships with customers.',
    'Provide quality IT services and technical support.',
    'Create an ecosystem of connected business solutions.',
  ],
};

export const PRODUCTS_DATA = [
  {
    slug: 'payment-management',
    name: 'ERM – Payment Management',
    category: 'Finance & Payment SaaS',
    badge: 'Main Product · Live',
    tagline: 'Every Rupee Matters (ERM) — a smart payment management platform built to track every transaction, due, and cashflow in real time.',
    shortDescription:
      'Monitor incoming payments, pending customer dues, expenses, and financial analytics from one unified dashboard so every rupee is accounted for.',
    overview:
      'ERM (Every Rupee Matters) is RBNextwave’s flagship payment management software engineered for businesses, startups, and service providers. It eliminates scattered spreadsheets by centralizing payment collections, pending balance tracking, itemized transaction records, and executive financial dashboards.',
    image: '/images/product-payment-management.jpg',
    demoUrl: 'https://frontend-phi-henna-0nw5qh5hd3.vercel.app/dashboard',
    demoLabel: 'Open Live Dashboard',
    demoNote: 'Live hosted ERM – Every Rupee Matters | Payment Management dashboard.',
    features: [
      'Real-time payment & transaction tracking',
      'Pending dues & collection management',
      'Expense & cashflow monitoring',
      'Payment status & settlement records',
      'Live financial dashboard & reports',
    ],
    detailedFeatures: [
      {
        title: 'Every Rupee Tracked in Real Time',
        description:
          'Log and verify incoming payments, partial settlements, and outgoing expenses with crystal-clear audit trails.',
      },
      {
        title: 'Pending Dues & Collections',
        description:
          'Instantly identify overdue balances, track client payment schedules, and follow up before revenue slips through the cracks.',
      },
      {
        title: 'Cashflow & Expense Visibility',
        description:
          'Compare collections against operational expenses across daily, weekly, and monthly views to protect business margins.',
      },
      {
        title: 'Executive Dashboard & Analytics',
        description:
          'Interactive KPI cards, trend charts, and filterable transaction tables designed for fast financial decision-making.',
      },
    ],
    benefits: [
      'Prevents revenue leakage by accounting for every single rupee.',
      'Replaces manual ledgers and spreadsheets with live dashboard clarity.',
      'Speeds up collections with clear visibility into paid and pending dues.',
      'Accessible anytime from desktop or mobile browsers.',
    ],
    gallerySlides: [
      {
        id: 'overview-img',
        title: 'ERM Payment Management Dashboard',
        caption: 'Centralized view of total collections, pending dues, and live cashflow metrics.',
        type: 'image',
        src: '/images/product-payment-management.jpg',
      },
      {
        id: 'transactions',
        title: 'Live Payment & Settlement Ledger',
        caption: 'Filter paid, partial, and pending transactions with instant status updates.',
        type: 'mockup',
        variant: 'erm-transactions',
      },
      {
        id: 'analytics',
        title: 'Cashflow & Monthly Financial Reports',
        caption: 'Track collection velocity, expense ratios, and net balance cleanly.',
        type: 'mockup',
        variant: 'erm-reports',
      },
    ],
  },
  {
    slug: 'bike-workshop-management-system',
    name: 'Bike Workshop Management System',
    category: 'Business & Automotive SaaS',
    badge: 'Flagship Product',
    tagline: 'A complete digital solution for bike service centres and workshops.',
    shortDescription:
      'Streamline customer check-ins, bike service history, automated service reminders, billing, and real-time workshop analytics in one intuitive platform.',
    overview:
      'Built specifically for two-wheeler garages, multi-brand bike workshops, and authorized service centres, the Bike Workshop Management System replaces paper job cards with a fast digital workflow. Workshop owners can track every vehicle from drop-off to invoice settlement while keeping customers informed automatically.',
    image: '/images/product-bike-workshop.jpg',
    demoUrl: '',
    demoLabel: 'Request Live Demo',
    demoNote: 'Interactive walkthrough & custom workshop deployment available on request.',
    features: [
      'Customer management',
      'Bike service history',
      'Service reminders',
      'Payment and billing management',
      'Dashboard and reports',
    ],
    detailedFeatures: [
      {
        title: 'Customer & Vehicle Profiles',
        description:
          'Maintain searchable owner records, bike registration numbers, model details, and contact preferences.',
      },
      {
        title: 'Complete Bike Service History',
        description:
          'Log every inspection, spare part replacement, mechanic note, and past repair timeline per vehicle.',
      },
      {
        title: 'Automated Service Reminders',
        description:
          'Increase repeat visits with scheduled periodic service reminders for oil changes and routine checkups.',
      },
      {
        title: 'Payment & Billing Management',
        description:
          'Generate itemized digital invoices, track paid/pending dues, and manage workshop cashflow cleanly.',
      },
      {
        title: 'Dashboard & Business Reports',
        description:
          'Monitor daily job cards, workshop revenue trends, and technician workload at a glance.',
      },
    ],
    benefits: [
      'Eliminates manual register errors and misplaced paper job cards.',
      'Boosts repeat customer retention through timely service reminders.',
      'Gives workshop owners instant visibility into daily earnings and pending payments.',
      'Speeds up vehicle delivery with structured checklists and instant invoicing.',
    ],
    gallerySlides: [
      {
        id: 'overview-img',
        title: 'Workshop Command Dashboard',
        caption: 'Unified overview of active bike jobs, revenue analytics, and customer records.',
        type: 'image',
        src: '/images/product-bike-workshop.jpg',
      },
      {
        id: 'job-cards',
        title: 'Live Service Queue & Job Cards',
        caption: 'Track every motorcycle across Check-in, Servicing, Quality Check, and Ready for Delivery.',
        type: 'mockup',
        variant: 'bike-jobs',
      },
      {
        id: 'billing',
        title: 'Smart Billing & Service Reminders',
        caption: 'Itemized GST-ready invoices paired with automated next-service alerts.',
        type: 'mockup',
        variant: 'bike-billing',
      },
    ],
  },
  {
    slug: 'hello-bro',
    name: 'Hello Bro',
    category: 'Smart Carpooling Mobile & Web App',
    badge: 'Carpooling Platform',
    tagline: 'A smart carpooling and ride-sharing application connecting drivers and daily commuters traveling along the same route.',
    shortDescription:
      'Publish empty car seats or book verified shared rides effortlessly with smart route matching, transparent fare splitting, live trip tracking, and in-app chat.',
    overview:
      'Hello Bro is RBNextwave’s dedicated carpooling mobile and web application built to make city and intercity travel more affordable, eco-friendly, and social. Drivers heading along a route can share empty seats to offset fuel costs, while verified co-travelers enjoy comfortable, safe, and budget-friendly rides.',
    image: '/images/product-hello-bro.jpg',
    demoUrl: '',
    demoLabel: 'Product Website Coming Soon',
    demoNote: 'Live carpooling app demo & custom white-label rollout available on request.',
    features: [
      'Smart route & seat matching',
      'Verified driver & rider profiles',
      'Transparent per-seat fare splitting',
      'Live ride tracking & trip safety alerts',
      'In-app ride chat & instant booking',
    ],
    detailedFeatures: [
      {
        title: 'Route-Based Ride Publishing & Search',
        description:
          'Drivers post upcoming city or highway trips with available seats in seconds, while passengers discover matching rides by pickup, drop-off, and departure time.',
      },
      {
        title: 'Verified Profiles & Ratings',
        description:
          'Build trust across every shared journey with ID-verified profiles, vehicle details, and post-ride driver/passenger reviews.',
      },
      {
        title: 'Fair Cost Splitting & Instant Booking',
        description:
          'Automated per-seat fare calculation helps commuters save money while helping car owners share fuel and toll expenses cleanly.',
      },
      {
        title: 'Live GPS Tracking & In-App Chat',
        description:
          'Coordinate pickup points smoothly via built-in messaging, live route status, and emergency trip-sharing safety features.',
      },
    ],
    benefits: [
      'Cuts daily commute and intercity travel costs for both drivers and riders.',
      'Reduces traffic congestion and carbon footprint by filling empty car seats.',
      'Delivers safe, verified ride-sharing with transparent ratings and live tracking.',
      'Ready for regional launch or custom enterprise employee-carpooling branding.',
    ],
    gallerySlides: [
      {
        id: 'overview-img',
        title: 'Carpooling Mobile & Web Showcase',
        caption: 'Find or offer verified shared rides with live route maps and seat pricing.',
        type: 'image',
        src: '/images/product-hello-bro.jpg',
      },
      {
        id: 'chat-feed',
        title: 'Live Route Matching & Seat Booking',
        caption: 'Instant ride discovery with driver ratings, available seats, and fare split.',
        type: 'mockup',
        variant: 'hellobro-feed',
      },
      {
        id: 'engagement',
        title: 'Trip Safety, Tracking & Ride Chat',
        caption: 'Real-time trip status, pickup coordination chat, and verified rider trust.',
        type: 'mockup',
        variant: 'hellobro-mobile',
      },
    ],
  },
  {
    slug: 'ecommerce-website',
    name: 'Ecommerce Website',
    category: 'Retail & Multi-Vendor SaaS',
    badge: 'Full Commerce Suite',
    tagline: 'A dynamic ecommerce platform that allows businesses to launch and manage their own online stores.',
    shortDescription:
      'Launch high-converting online storefronts with dynamic product & category management, Razorpay checkout, custom branding, and Admin + Super Admin portals.',
    overview:
      'RBNextwave’s Ecommerce Website platform gives retail brands, wholesalers, and D2C startups everything required to sell online without technical bottlenecks. From rich product catalogs and Razorpay-powered checkouts to multi-tier Admin and Super Admin governance, it scales cleanly with your business.',
    image: '/images/product-ecommerce.jpg',
    demoUrl: '',
    demoLabel: 'Request Live Store Demo',
    demoNote: 'Includes Storefront, Admin Portal & Super Admin Portal walkthrough.',
    features: [
      'Dynamic product management',
      'Category management',
      'Shopping cart and checkout',
      'Razorpay payment integration',
      'Order and customer management',
      'Custom branding and website settings',
      'Admin and super admin portals',
    ],
    detailedFeatures: [
      {
        title: 'Dynamic Product & Category Management',
        description:
          'Create unlimited categories, product variants, pricing rules, inventory counts, and promotional tags.',
      },
      {
        title: 'Shopping Cart & Razorpay Checkout',
        description:
          'Frictionless cart experience with secure Razorpay payments supporting UPI, cards, netbanking, and wallets.',
      },
      {
        title: 'Order & Customer Management',
        description:
          'Track order fulfillment stages, shipping statuses, customer purchase history, and repeat buyers.',
      },
      {
        title: 'Custom Branding & Website Settings',
        description:
          'Personalize logos, store colors, banners, SEO metadata, and storefront layouts without touching code.',
      },
      {
        title: 'Admin & Super Admin Portals',
        description:
          'Role-based dashboards separating day-to-day store operations from global platform configuration.',
      },
    ],
    benefits: [
      'Launch a branded online store in days rather than months.',
      'Accept trusted Indian and international online payments via Razorpay.',
      'Empower non-technical teams to manage inventory, orders, and branding easily.',
      'Scale from a single storefront to a multi-store ecosystem with Super Admin controls.',
    ],
    gallerySlides: [
      {
        id: 'overview-img',
        title: 'Storefront & Admin Analytics Suite',
        caption: 'Modern shopping UI connected directly to real-time admin sales analytics.',
        type: 'image',
        src: '/images/product-ecommerce.jpg',
      },
      {
        id: 'storefront-cart',
        title: 'Catalog, Cart & Razorpay Checkout',
        caption: 'High-conversion product grid with smooth cart drawer and verified payment integration.',
        type: 'mockup',
        variant: 'ecom-store',
      },
      {
        id: 'super-admin',
        title: 'Admin & Super Admin Control Center',
        caption: 'Manage orders, categories, custom branding settings, and store performance.',
        type: 'mockup',
        variant: 'ecom-admin',
      },
    ],
  },
];

export const SERVICES_DATA = [
  {
    id: 'custom-software',
    icon: 'Code2',
    title: 'Custom Software Development',
    description:
      'Tailor-made desktop, cloud, and enterprise software engineered around your exact business workflows and operational goals.',
    tag: 'Bespoke Engineering',
  },
  {
    id: 'website-dev',
    icon: 'Globe',
    title: 'Website Development',
    description:
      'Fast, SEO-friendly, mobile-responsive corporate websites and landing pages designed to convert visitors into qualified leads.',
    tag: 'Brand & Web Presence',
  },
  {
    id: 'web-app-dev',
    icon: 'LayoutDashboard',
    title: 'Web Application Development',
    description:
      'Interactive, scalable browser-based platforms, customer portals, and business dashboards built with modern React architectures.',
    tag: 'Interactive Platforms',
  },
  {
    id: 'mobile-app-dev',
    icon: 'Smartphone',
    title: 'Mobile Application Development',
    description:
      'Intuitive Android and cross-platform mobile apps delivering smooth performance and engaging user experiences on the go.',
    tag: 'iOS & Android',
  },
  {
    id: 'ecommerce-dev',
    icon: 'ShoppingBag',
    title: 'Ecommerce Development',
    description:
      'End-to-end online stores with dynamic catalogs, payment gateway integrations like Razorpay, order tracking, and admin control.',
    tag: 'Online Retail',
  },
  {
    id: 'saas-dev',
    icon: 'Layers',
    title: 'SaaS Product Development',
    description:
      'Multi-tenant cloud software products built from MVP to full commercial launch with subscription-ready architecture.',
    tag: 'Cloud Products',
  },
  {
    id: 'api-integration',
    icon: 'Workflow',
    title: 'API Development and Integration',
    description:
      'Secure REST APIs and third-party integrations connecting payment gateways, CRMs, messaging services, and ERP tools.',
    tag: 'Connected Systems',
  },
  {
    id: 'maintenance-support',
    icon: 'ShieldCheck',
    title: 'Software Maintenance and Support',
    description:
      'Proactive monitoring, bug fixes, security updates, and performance tuning to keep your mission-critical systems running smoothly.',
    tag: '24/7 Reliability',
  },
  {
    id: 'it-consulting',
    icon: 'Compass',
    title: 'IT Consulting',
    description:
      'Strategic technology roadmaps, architecture reviews, and digital transformation guidance for startups and growing enterprises.',
    tag: 'Tech Strategy',
  },
];

export const WHY_CHOOSE_DATA = [
  {
    icon: 'Cpu',
    title: 'Innovative Technology',
    description:
      'We build with modern frameworks, clean architectures, and forward-looking UI/UX practices so your software stays ahead of the curve.',
  },
  {
    icon: 'Briefcase',
    title: 'Business-Focused Solutions',
    description:
      'Every feature is designed to solve real operational bottlenecks, reduce manual effort, and generate measurable ROI.',
  },
  {
    icon: 'Wallet',
    title: 'Affordable Development',
    description:
      'Transparent, cost-effective pricing tailored for startups, SMEs, and growing businesses across India and global markets.',
  },
  {
    icon: 'TrendingUp',
    title: 'Scalable Applications',
    description:
      'Modular systems built to grow effortlessly as your users, products, transactions, and team expand over time.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Customer-Centric Approach',
    description:
      'We listen closely, iterate transparently, and treat every client project as a long-term partnership.',
  },
  {
    icon: 'Headphones',
    title: 'Reliable Technical Support',
    description:
      'Dedicated post-launch assistance, onboarding help, and responsive technical care whenever your business needs us.',
  },
];

