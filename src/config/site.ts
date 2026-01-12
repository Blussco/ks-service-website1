export const siteConfig = {
  // Unternehmensdaten
  companyName: 'KS Service GmbH',
  shortName: 'KS Service',
  legalForm: 'GmbH',
  
  // Standort
  city: 'Flörsheim am Main',
  region: 'Rhein-Main',
  state: 'Hessen',
  country: 'Deutschland',
  
  // Kontaktdaten
  address: {
    street: 'Steinmühlenweg 16',
    zip: '65439',
    city: 'Flörsheim am Main',
  },
  phone: '+4915120008181',
  phoneDisplay: '0151 200 08 181',
  email: 'info@ks-service24.de',
  
  // Geschäftszeiten
  businessHours: {
    weekdays: 'Mo-Fr: 08:00 - 18:00 Uhr',
    saturday: 'Sa: nach Vereinbarung',
    sunday: 'So: geschlossen',
    securityNote: 'Sicherheitsdienst: 24/7 erreichbar',
  },
  
  // Website
  baseUrl: 'https://ks-service24.de',
  
  // Impressum-Daten
  impressum: {
    geschaeftsfuehrer: 'Amer Sino',
    registergericht: 'Amtsgericht Wiesbaden',
    handelsregister: 'HRB 35726',
    ustIdNr: 'DE454300490',
  },
  
  // Social Media - OPTIONAL
  social: {
    linkedin: '', // z.B. 'https://linkedin.com/company/ks-service'
    xing: '',
    facebook: '',
    instagram: '',
  },
  
  // Analytics & Tracking
  // Google Analytics Mess-ID (z.B. 'G-XXXXXXXXXX')
  // Leer lassen = Analytics deaktiviert
  googleAnalyticsId: '',
  
  // SEO Defaults
  defaultTitle: 'KS Service GmbH – Sicherheitsdienst & Reinigungsfirma Flörsheim am Main',
  defaultDescription: 'KS Service GmbH: Ihr zuverlässiger Partner für Sicherheitsdienst und professionelle Reinigung in Flörsheim am Main und der Rhein-Main-Region. Objektschutz, Veranstaltungssicherheit, Büroreinigung und mehr.',
  
  // Keywords für die Region
  serviceAreas: [
    'Flörsheim am Main',
    'Frankfurt am Main',
    'Offenbach am Main',
    'Wiesbaden',
    'Mainz',
    'Rüsselsheim am Main',
    'Hochheim am Main',
    'Hattersheim am Main',
    'Kelsterbach',
    'Darmstadt',
  ],
}

export const serviceCategories = {
  security: {
    name: 'Sicherheitsdienst',
    slug: 'sicherheitsdienst',
    description: 'Professioneller Objektschutz, Veranstaltungssicherheit und Sicherheitspersonal für die Rhein-Main-Region.',
  },
  cleaning: {
    name: 'Reinigungsdienst',
    slug: 'reinigung',
    description: 'Zuverlässige Gebäudereinigung, Unterhaltsreinigung und Spezialreinigungen für Gewerbe und Industrie.',
  },
}

export const securityServices = [
  {
    name: 'Objektschutz',
    slug: 'objektschutz',
    shortDescription: 'Professioneller Schutz für Ihre Immobilien und Anlagen rund um die Uhr.',
    icon: 'shield',
  },
  {
    name: 'Veranstaltungssicherheit',
    slug: 'veranstaltungssicherheit',
    shortDescription: 'Sichere Events durch erfahrenes Sicherheitspersonal und durchdachte Konzepte.',
    icon: 'users',
  },
  {
    name: 'Empfangs- und Pförtnerdienst',
    slug: 'empfang-pfoertner',
    shortDescription: 'Repräsentativer Empfang und zuverlässige Zutrittskontrolle.',
    icon: 'door',
  },
  {
    name: 'Streifendienst & Revierfahrt',
    slug: 'streifendienst',
    shortDescription: 'Mobile Sicherheit durch regelmäßige Kontrollfahrten und Bestreifung.',
    icon: 'car',
  },
]

export const cleaningServices = [
  {
    name: 'Unterhaltsreinigung',
    slug: 'unterhaltsreinigung',
    shortDescription: 'Regelmäßige Reinigung für dauerhaft saubere Räumlichkeiten.',
    icon: 'sparkles',
  },
  {
    name: 'Büroreinigung',
    slug: 'bueroreinigung',
    shortDescription: 'Professionelle Reinigung für ein hygienisches Arbeitsumfeld.',
    icon: 'building',
  },
  {
    name: 'Fensterreinigung',
    slug: 'fensterreinigung',
    shortDescription: 'Streifenfreie Sauberkeit für Glasflächen aller Art.',
    icon: 'window',
  },
  {
    name: 'Grundreinigung & Baureinigung',
    slug: 'grundreinigung-baureinigung',
    shortDescription: 'Intensive Reinigung nach Bauarbeiten oder zur Grundsanierung.',
    icon: 'hammer',
  },
]

export const locations = [
  {
    name: 'Flörsheim am Main',
    slug: 'floersheim-am-main',
    isHeadquarters: true,
    region: 'Main-Taunus-Kreis',
    description: 'Unser Firmensitz – von hier aus betreuen wir die gesamte Rhein-Main-Region.',
  },
  {
    name: 'Frankfurt am Main',
    slug: 'frankfurt-am-main',
    isHeadquarters: false,
    region: 'Frankfurt',
    description: 'Die Finanzmetropole im Herzen unseres Einsatzgebiets.',
  },
  {
    name: 'Offenbach am Main',
    slug: 'offenbach-am-main',
    isHeadquarters: false,
    region: 'Offenbach',
    description: 'Dynamische Stadt mit vielfältigen Anforderungen an Sicherheit und Reinigung.',
  },
  {
    name: 'Wiesbaden',
    slug: 'wiesbaden',
    isHeadquarters: false,
    region: 'Landeshauptstadt Hessen',
    description: 'Die hessische Landeshauptstadt gehört zu unserem erweiterten Servicegebiet.',
  },
  {
    name: 'Mainz',
    slug: 'mainz',
    isHeadquarters: false,
    region: 'Rheinland-Pfalz',
    description: 'Auch linksrheinisch sind wir für Sie im Einsatz.',
  },
  {
    name: 'Rüsselsheim am Main',
    slug: 'ruesselsheim-am-main',
    isHeadquarters: false,
    region: 'Groß-Gerau',
    description: 'Industriestandort mit hohem Bedarf an professionellen Dienstleistungen.',
  },
  {
    name: 'Hochheim am Main',
    slug: 'hochheim-am-main',
    isHeadquarters: false,
    region: 'Main-Taunus-Kreis',
    description: 'Direkt benachbart zu unserem Standort in Flörsheim.',
  },
  {
    name: 'Hattersheim am Main',
    slug: 'hattersheim-am-main',
    isHeadquarters: false,
    region: 'Main-Taunus-Kreis',
    description: 'Teil unseres Kerngebiets im Main-Taunus-Kreis.',
  },
  {
    name: 'Kelsterbach',
    slug: 'kelsterbach',
    isHeadquarters: false,
    region: 'Groß-Gerau',
    description: 'Flughafennahe Stadt mit besonderen Sicherheitsanforderungen.',
  },
  {
    name: 'Darmstadt',
    slug: 'darmstadt',
    isHeadquarters: false,
    region: 'Südhessen',
    description: 'Die Wissenschaftsstadt im Süden unseres Einsatzgebiets.',
  },
]
