// ============================================================
// BUSINESS CONFIG — 3800 PLACE
// ============================================================

const CONFIG = {
  theme: "professional",
  business: {
    name: "3800 Place",
    shortName: "3800",
    tagline: "Professional Property Management",
    description:
      "3800 Place is a property management company in Troy, Michigan, providing comprehensive oversight and maintenance of residential and commercial real estate including tenant screening, rent collection, and financial reporting.",
    type: "service",
    founded: "",
  },
  branding: {
    primaryColor: "#1e293b",
    secondaryColor: "#334155",
    accentColor: "#f59e0b",
    textDark: "#0f172a",
    textLight: "#f8fafc",
    bgLight: "#f1f5f9",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },
  contact: {
    phone: "(248) 555-0300",
    phoneRaw: "2485550300",
    email: "info@3800place.com",
    address: {
      street: "3780 Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 5:00 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "Closed" },
  ],
  assets: { heroVideo: "" },
  preloader: { text: "Loading property solutions...", logoText: "3800" },
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],
  hero: {
    taglineWords: ["Professional", "Property", "Management"],
    title: "3800 Place",
    titleEmoji: "🏢",
    description:
      "Comprehensive property management services for residential and commercial real estate. We handle the day-to-day operations so you can focus on what matters.",
    stats: [
      { number: 50, label: "Properties Managed" },
      { number: 100, label: "Satisfied Clients" },
    ],
    primaryBtn: { label: "Contact Us", href: "#contact" },
    secondaryBtn: { label: "Our Services", href: "#services" },
    scrollText: "Scroll to learn more",
  },
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Full-Service Property Management",
    description:
      "We handle every aspect of property management so you don't have to.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",
    items: [
      {
        name: "Tenant Screening",
        description:
          "Thorough background checks and placement to find the right tenants.",
        badge: "Core Service",
      },
      {
        name: "Rent Collection",
        description:
          "Streamlined rent collection and financial reporting for property owners.",
        badge: "",
      },
      {
        name: "Maintenance Coordination",
        description:
          "Prompt response to maintenance requests and property upkeep.",
        badge: "",
      },
      {
        name: "Lease Administration",
        description: "Complete lease management from drafting to renewals.",
        badge: "Full Service",
      },
    ],
  },
  experience: {
    enabled: true,
    subtitle: "Our Approach",
    heading: "Why Choose 3800 Place",
    badgeNumber: "01",
    badgeText: "Experienced Management",
    imageAlt: "Property management office",
    features: [
      {
        icon: "📋",
        title: "Detailed Reporting",
        description:
          "Regular financial reports and property updates for owners.",
      },
      {
        icon: "👥",
        title: "Tenant Relations",
        description:
          "Professional tenant communication and responsive service.",
      },
      {
        icon: "🔧",
        title: "Maintenance",
        description:
          "Coordinated maintenance and repairs to protect your investment.",
      },
      {
        icon: "📊",
        title: "Financial Oversight",
        description: "Transparent accounting and budgeting for every property.",
      },
    ],
  },
  story: {
    enabled: true,
    subtitle: "About Us",
    heading: "Your Property Management Partner",
    paragraphs: [
      "3800 Place provides professional property management services to the Troy metropolitan Detroit area. We handle the operational responsibilities so property investors and owners can leverage their assets without direct involvement.",
      "Our team brings expertise in tenant relations, maintenance coordination, and financial management to maximize the value of your real estate investment.",
    ],
    quote:
      '"Great property management is the foundation of successful real estate investment."',
    quoteTranslation: "We protect your investment so it works for you.",
    pullQuote:
      "We don't just manage properties—we maximize their potential and protect your investment.",
    pullQuoteAuthor: "3800 Place Team",
    ctaLabel: "Manage With Us",
    ctaHref: "#contact",
  },
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Management Services",
    cards: [
      {
        emoji: "🏠",
        title: "Residential Management",
        body: "Complete oversight for residential properties, from tenant placement to maintenance.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🏢",
        title: "Commercial Management",
        body: "Professional management for commercial properties and office spaces.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "📊",
        title: "Financial Reporting",
        body: "Transparent accounting, budgeting, and regular financial reports for owners.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },
  pressQuote: {
    enabled: true,
    quote:
      "3800 Place takes the stress out of property ownership. Professional, reliable, and thorough.",
    source: "Property Owner",
    stars: 5,
  },
  specials: { enabled: false, emoji: "💲", items: [] },
  footer: {
    tagline: "3800 Place — Professional Property Management",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
