export const BRAND = {
  companyName: 'Havila Consultant',
  tagline: 'Right Location, Right Investment',
  category: 'Real Estate and Property Investment',
  phoneDisplay: '07069254293',
  phoneHref: 'tel:+2347069254293',
  whatsappUrl: 'https://wa.me/2347069254293',
  whatsappFloatingUrl:
    'https://wa.me/2347069254293?text=Hello%20Havila%20Consultant%2C%20I%20am%20interested%20in%20learning%20more%20about%20Green%20Real%20Estate.%20Please%20provide%20more%20information.',
  socialHandle: 'Havila Consult',
  facebookUrl: 'https://www.facebook.com/search/top?q=Havila%20Consult',
  instagramUrl: 'https://www.instagram.com/',
  location: 'Richard City, Kwande, Benue State, Nigeria',
  shortLocation: 'Richard City, Kwande, Benue State',
  formspreeEndpoint: 'https://formspree.io/f/xnpvdpeb',
} as const;

export const PROPERTY_INTEREST_OPTIONS = [
  'Green Real Estate – 5 Bedroom Fully Furnished Duplex + BQ',
  'General Property Enquiry',
  'Other Enquiries',
] as const;

export type PropertyInterestOption = (typeof PROPERTY_INTEREST_OPTIONS)[number];

export const ENQUIRY_VALIDATION = {
  fullNameMin: 2,
  fullNameMax: 120,
  phoneMin: 7,
  phoneMax: 30,
  phonePattern: /^[0-9+\-\s()]{7,30}$/,
  emailMax: 160,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  subjectMin: 2,
  subjectMax: 150,
  messageMin: 5,
  messageMax: 2000,
} as const;

export const FEATURED_PROPERTY = {
  name: 'GREEN REAL ESTATE',
  location: 'Richard City, Kwande, Benue State, Nigeria',
  description:
    "Experience luxury and comfort with this 5-bedroom fully furnished duplex with a Boys' Quarters (BQ), situated in Richard City, Kwande, Benue State.",
  details: [
    { label: 'Property Type', value: 'Luxury Duplex' },
    { label: 'Bedrooms', value: '5 Bedrooms' },
    { label: 'Furnishing', value: 'Fully Furnished' },
    { label: 'Additional Accommodation', value: "Boys' Quarters (BQ)" },
    { label: 'Location', value: 'Richard City, Kwande, Benue State' },
    { label: 'Flexible Payment Duration', value: '15 Months' },
  ],
  pricing: {
    outright: '₦150,000,000',
    outrightShort: '₦150 Million',
    initialDeposit: '₦10,000,000',
    initialDepositShort: '₦10 Million',
    paymentStructure: 'Flexible Payment Structure – 15 Months',
    duration: '15 Months',
  },
} as const;

export const AMENITIES = [
  {
    id: 'security',
    title: '24/7 Security – Military Backed',
    description: 'Round-the-clock estate security backed by military presence for complete peace of mind.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'roads',
    title: 'Well-Paved Internal Roads',
    description: 'Smooth, durable internal road networks built for effortless vehicular access across the estate.',
    iconName: 'Navigation',
  },
  {
    id: 'lighting',
    title: 'Street Lighting',
    description: 'Illuminated roadways and walkways ensuring visibility and safety throughout the night.',
    iconName: 'Lightbulb',
  },
  {
    id: 'electricity',
    title: 'Steady Electricity',
    description: 'Reliable power infrastructure designed to keep daily living uninterrupted and comfortable.',
    iconName: 'Zap',
  },
  {
    id: 'water',
    title: 'Water Supply',
    description: 'Dependable, clean water supply integrated across the residential compound.',
    iconName: 'Droplets',
  },
  {
    id: 'drainage',
    title: 'Drainage System',
    description: 'Engineered estate drainage channels protecting roads and compounds in every season.',
    iconName: 'Waves',
  },
  {
    id: 'environment',
    title: 'Serene Environment',
    description: 'Calm, thoughtfully planned residential surroundings away from urban congestion.',
    iconName: 'Trees',
  },
  {
    id: 'gated',
    title: 'Gated House',
    description: 'Controlled compound entry and private perimeter enclosure for every residence.',
    iconName: 'Lock',
  },
  {
    id: 'park',
    title: 'Recreational Park',
    description: 'Dedicated green leisure space within the estate for relaxation and outdoor family time.',
    iconName: 'TreePine',
  },
  {
    id: 'mall',
    title: 'Shopping Mall',
    description: 'Convenient access to retail and everyday essentials right within the community.',
    iconName: 'ShoppingBag',
  },
] as const;

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Strategic Property Location',
    description:
      'Situated in Richard City, Kwande, Benue State—combining peaceful living with purposeful long-term location value.',
    iconName: 'MapPin',
  },
  {
    number: '02',
    title: 'Flexible Payment Structure',
    description:
      'Start with a ₦10,000,000 initial deposit and spread the balance across a structured 15-month payment duration.',
    iconName: 'CalendarClock',
  },
  {
    number: '03',
    title: 'Modern Luxury Accommodation',
    description:
      "Move-in ready 5-bedroom fully furnished duplex complemented by a private Boys' Quarters (BQ) for staff or guests.",
    iconName: 'Building2',
  },
  {
    number: '04',
    title: 'Security-Focused Environment',
    description:
      'Gated compound design within an estate supported by 24/7 military-backed security and street lighting.',
    iconName: 'Shield',
  },
  {
    number: '05',
    title: 'Essential Infrastructure',
    description:
      'Equipped with well-paved internal roads, steady electricity, clean water supply, and an engineered drainage system.',
    iconName: 'Compass',
  },
  {
    number: '06',
    title: 'Comfort and Convenience',
    description:
      'A serene residential atmosphere paired with an on-site recreational park and shopping mall for daily ease.',
    iconName: 'Sparkles',
  },
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Exterior & Estate' | 'Interiors';
  caption: string;
  visualNote: string;
  imageUrl: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'front-exterior',
    title: 'Front Exterior View',
    category: 'Exterior & Estate',
    caption: 'Green Real Estate · 5-Bedroom Duplex Facade',
    visualNote: 'Illustrative architectural visualization matching the Green Real Estate duplex concept',
    imageUrl: '/src/assets/images/hero_luxury_duplex_1797163257510.jpg',
    alt: 'Front exterior architectural view of a modern 5-bedroom luxury duplex with glass balconies and interlocking driveway',
  },
  {
    id: 'architectural-design',
    title: 'Modern Architectural Design',
    category: 'Exterior & Estate',
    caption: 'Cantilevered Balconies & Gated Perimeter',
    visualNote: 'Illustrative architectural perspective showcasing facade lines and gated compound entry',
    imageUrl: '/src/assets/images/about_architecture_detail_1797163258952.jpg',
    alt: 'Three-quarter architectural perspective of a gated modern duplex with warm exterior lighting and paved street',
  },
  {
    id: 'living-room',
    title: 'Living Room Interior',
    category: 'Interiors',
    caption: 'Spacious Fully Furnished Main Lounge',
    visualNote: 'Illustrative interior design concept for the fully furnished duplex living space',
    imageUrl: '/src/assets/images/interior_living_room_1797163258678.jpg',
    alt: 'Illustrative luxury duplex living room with recessed ceiling lighting, cream sofa, and forest green accent chairs',
  },
  {
    id: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    category: 'Interiors',
    caption: 'Furnished Master Suite',
    visualNote: 'Illustrative interior design concept for one of the 5 furnished bedrooms',
    imageUrl: '/src/assets/images/interior_master_bedroom_1797163259387.jpg',
    alt: 'Illustrative luxury master bedroom suite with walnut paneling, golden accent bedding, and sunlit corner windows',
  },
  {
    id: 'kitchen',
    title: 'Modern Kitchen',
    category: 'Interiors',
    caption: 'Fitted Island & Contemporary Cabinetry',
    visualNote: 'Illustrative interior design concept for the fully furnished duplex kitchen',
    imageUrl: '/src/assets/images/interior_modern_kitchen_1797163259038.jpg',
    alt: 'Illustrative modern luxury kitchen with deep green and cream cabinetry, quartz waterfall island, and brushed gold fixtures',
  },
  {
    id: 'surroundings-bq',
    title: "Building Surroundings & BQ",
    category: 'Exterior & Estate',
    caption: "Paved Estate Roads, Park & Boys' Quarters Wing",
    visualNote: 'Illustrative estate setting showing internal paved roads, recreational green space, and detached BQ layout',
    imageUrl: '/src/assets/images/estate_surroundings_bq_1797163258337.jpg',
    alt: 'Illustrative estate surroundings showing well-paved roads, street lights, recreational park, and detached guest quarters',
  },
];
