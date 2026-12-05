export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export type CaseCategory =
  | 'All Cases'
  | 'Whitening & Veneers'
  | 'Clear Aligners'
  | 'Dental Implants'
  | 'Root Canal & Crowns';

export type FaqItem = {
  question: string;
  answer: string;
}

export type ServiceItem = {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export type LocalityItem = {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export type OpeningHoursItem = {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export type SmileCase = {
  id: string;
  tabLabel: string;
  category: Exclude<CaseCategory, 'All Cases'>;
  title: string;
  protocol: string;
  duration: string;
  specs: string[];
  treatment: string;
  beforeImage: string;
  afterImage: string;
  notes: string;
}

export type TreatmentMatrixItem = {
  id: string;
  slug: string;
  problem: string;
  protocol: string;
  timeline: string;
  priceHint: string;
}

export type VideoProofItem = {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  duration: string;
  thumbnail: string;
  summary: string;
}

export type TechProofItem = {
  id: string;
  name: string;
  certification: string;
  benefit: string;
}

export type RatingBarItem = {
  stars: number;
  percentage: number;
  count: number;
}

export type ReviewItem = {
  id: string;
  name: string;
  initials: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export type DoctorProfile = {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export type SiteConfig = {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  tickerText: string;
  hero: {
    badge: string;
    availabilityPill: string;
    headline: string;
    subheadline: string;
    trustItems: string[];
    image: string;
  };
  metrics: { value: string; label: string }[];
  doctor: DoctorProfile;
  techProofs: TechProofItem[];
  smileCases: SmileCase[];
  treatmentMatrix: TreatmentMatrixItem[];
  videoProofs: VideoProofItem[];
  ratingBreakdown: RatingBarItem[];
  honestPromise: {
    headline: string;
    subheadline: string;
    points: string[];
  };
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane Dental',
  subtitle: 'DENTAL CLINIC & IMPLANT CENTRE',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Dental Clinic',
  tagline: 'Verified, measurable dental transformations in Raja Park, Jaipur.',
  description:
    'MDS-led dental clinic in Raja Park, Jaipur by Dr. Aian Khan. Documented Before/After results for zirconia implants, clear aligners, painless single-sitting RCT & laser whitening.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan, Adarsh Nagar)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (By Appointment)',
    },
  ],
  tickerText:
    '2,400+ Documented Smile Transformations in Jaipur • US-FDA Approved Implants & Lasers • 4.9 ★ Google Rated',
  hero: {
    badge: '100% Unedited Clinical Results',
    availabilityPill: 'Same-Day Consultation Available',
    headline: 'Real, measurable results for stained teeth, gaps & missing teeth.',
    subheadline:
      'MDS-led protocols using 3D digital scanning and US-FDA approved implants & lasers. Drag the slider to inspect actual patient transformations.',
    trustItems: ['US-FDA Approved Implants', 'MDS Specialist Led', 'Zero Hidden Costs'],
    image: '/images/hero-studio.jpg',
  },
  metrics: [
    { value: '2,400+', label: 'Documented Before/After Cases' },
    { value: '96%', label: 'Patient Satisfaction Rate' },
    { value: '100%', label: 'MDS Specialist Performed' },
    { value: '0', label: 'Filtered or Stock Photos Used' },
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Chief Implantologist & Cosmetic Dentist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years Clinical Experience',
    locationBadge: 'Raja Park & Adarsh Nagar, Jaipur',
    quote:
      'Har treatment se pehle hum aapko exact session count aur written cost dete hain — bina kisi pressure ya unnecessary upselling ke.',
    bio: 'Dr. Aian Khan leads Arvane Dental Clinic with an evidence-first clinical protocol—combining 3Shape 3D digital scanning, guided zirconia dental implants, painless rotary RCT, and custom porcelain veneers.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology (Gold Medalist)',
      '2,400+ documented implant, aligner & smile makeover cases',
      '7-step Class-B vacuum autoclave sterilisation for every patient',
    ],
  },
  techProofs: [
    {
      id: 'tech-scanner',
      name: '3Shape TRIOS 3D Intraoral Scanner',
      certification: 'CE & US-FDA Cleared',
      benefit:
        'Captures 3,000 frames/sec digital tooth impressions in 60 seconds with zero messy putty.',
    },
    {
      id: 'tech-implants',
      name: 'Swiss Straumann & Nobel Implants',
      certification: 'US-FDA Approved',
      benefit:
        'Biocompatible Grade-4 titanium & zirconia implants engineered for 20+ year structural stability.',
    },
    {
      id: 'tech-laser',
      name: 'Biolase Diode Whitening & Gum Laser',
      certification: 'US-FDA Approved',
      benefit:
        'Delivers 4–6 shades brightening in 45 minutes with desensitising mineral barrier protection.',
    },
    {
      id: 'tech-autoclave',
      name: 'Class-B Vacuum Autoclave (7-Step)',
      certification: 'ISO 13485 Compliant',
      benefit:
        'Sealed-pouch vacuum sterilisation cycle before every procedure for 100% infection-free safety.',
    },
  ],
  smileCases: [
    {
      id: 'case-whitening',
      tabLabel: 'Laser Whitening',
      category: 'Whitening & Veneers',
      title: 'Deep Coffee Stain Removal & 5-Shade Brightening',
      protocol: 'Diode Laser + Desensitising Paste',
      duration: '45 Mins',
      specs: ['1 Session', 'Zero Sensitivity', 'Diode Laser'],
      treatment: 'Laser Teeth Whitening',
      beforeImage: '/images/before-whitening.jpg',
      afterImage: '/images/after-whitening.jpg',
      notes:
        'Removed 6 years of deep tea/coffee staining in a single 45-minute desensitised session.',
    },
    {
      id: 'case-aligners',
      tabLabel: 'Clear Aligners',
      category: 'Clear Aligners',
      title: 'Front Gap Closure & Crowding Correction',
      protocol: '3D Digital Clear Aligner Trays',
      duration: '7 Months',
      specs: ['14 Trays', 'Invisible Fit', '3D Scanned'],
      treatment: 'Clear Aligners',
      beforeImage: '/images/before-aligners.jpg',
      afterImage: '/images/after-aligners.jpg',
      notes: 'Closed 2.5mm midline diastema and aligned lower crowding without metal brackets.',
    },
    {
      id: 'case-implants',
      tabLabel: 'Zirconia Implants',
      category: 'Dental Implants',
      title: 'Single-Tooth Molar Implant & Zirconia Crown',
      protocol: '3D CBCT Guided Keyhole Implant',
      duration: '1-Day Loading',
      specs: ['Keyhole Tech', 'US-FDA Implant', 'Lifetime Warranty'],
      treatment: 'Dental Implants',
      beforeImage: '/images/before-implant.jpg',
      afterImage: '/images/after-implant.jpg',
      notes: 'Replaced fractured molar with a shade-matched monolithic zirconia crown.',
    },
    {
      id: 'case-veneers',
      tabLabel: 'Porcelain Veneers',
      category: 'Whitening & Veneers',
      title: 'Chipped Central Incisors & Enamel Symmetry',
      protocol: 'Ultra-Thin E-Max Porcelain Veneers',
      duration: '2 Visits',
      specs: ['2 Visits', '0.3mm Prep', 'E-Max Ceramic'],
      treatment: 'Smile Makeover & Veneers',
      beforeImage: '/images/before-veneers.jpg',
      afterImage: '/images/after-veneers.jpg',
      notes: 'Restored natural incisal translucency and symmetry across upper 4 teeth.',
    },
    {
      id: 'case-rct',
      tabLabel: 'Single-Sitting RCT',
      category: 'Root Canal & Crowns',
      title: 'Infected Molar Salvage & Full-Contour Crown',
      protocol: 'Apex-Locator Rotary Endodontics',
      duration: '45 Mins',
      specs: ['Single Sitting', 'Pain-Free Gel', 'Zirconia Cap'],
      treatment: 'Painless Root Canal',
      beforeImage: '/images/before-rct.jpg',
      afterImage: '/images/after-rct.jpg',
      notes: 'Complete infection clearance and biocompatible obturation in one comfortable visit.',
    },
    {
      id: 'case-full-arch',
      tabLabel: 'Full Arch Implants',
      category: 'Dental Implants',
      title: 'All-on-4 Fixed Implant Prosthesis',
      protocol: 'Guided Titanium Implant Bridge',
      duration: '72 Hours',
      specs: ['Fixed Teeth', 'CBCT Guided', 'Zero Denture Slip'],
      treatment: 'Dental Implants',
      beforeImage: '/images/before-full-arch.jpg',
      afterImage: '/images/after-full-arch.jpg',
      notes: 'Restored full chewing function with fixed implant-supported teeth in 3 days.',
    },
  ],
  treatmentMatrix: [
    {
      id: 'matrix-implants',
      slug: 'dental-implants-jaipur',
      problem: 'Missing teeth, loose dentures or difficulty chewing hard food',
      protocol: '3D CBCT Guided Keyhole Titanium/Zirconia Implant',
      timeline: 'Immediate loading in 24–72 hrs • Final crown in 8–12 weeks',
      priceHint: '₹22,000 – ₹45,000',
    },
    {
      id: 'matrix-veneers',
      slug: 'smile-makeover-veneers-jaipur',
      problem: 'Front tooth gaps, permanent stains or chipped uneven edges',
      protocol: '3D Digital Smile Design + Ultra-Thin E-Max Porcelain Veneers',
      timeline: 'Complete smile transformation in 2–3 clinic visits',
      priceHint: '₹12,000 – ₹18,000 / tooth',
    },
    {
      id: 'matrix-aligners',
      slug: 'clear-aligners-braces-jaipur',
      problem: 'Crooked teeth, overbite or crowding without visible metal wires',
      protocol: '3Shape Intraoral Scan + Custom Clear Aligner Trays',
      timeline: 'Visible alignment shift in 6–14 months',
      priceHint: '₹45,000 – ₹1,10,000',
    },
    {
      id: 'matrix-rct',
      slug: 'painless-root-canal-jaipur',
      problem: 'Severe toothache, hot/cold sensitivity or deep decay infection',
      protocol: 'Topical Numbing Gel + Apex-Locator Rotary Endodontics',
      timeline: '90% cases completed in a single 45-minute visit',
      priceHint: '₹4,500 – ₹7,500',
    },
    {
      id: 'matrix-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      problem: 'Yellowish enamel from tea, coffee or tobacco staining',
      protocol: 'Biolase Diode Cold-Light Laser + Desensitising Mineral Gel',
      timeline: '4–6 shades brighter in 1 single 45-minute session',
      priceHint: '₹7,500 – ₹12,000',
    },
    {
      id: 'matrix-kids',
      slug: 'kids-preventive-dentistry-jaipur',
      problem: 'Early childhood cavities, molar decay or dental anxiety in kids',
      protocol: 'Tell-Show-Do Gentle Care + Fluoride Varnish & Sealants',
      timeline: '30-minute stress-free preventive visit every 6 months',
      priceHint: '₹800 – ₹2,500',
    },
  ],
  videoProofs: [
    {
      id: 'vid-1',
      patientName: 'Raghavendra S.',
      treatment: 'Single-Sitting RCT',
      quote: 'My toothache vanished in 45 minutes with zero injection pain.',
      duration: '0:24',
      thumbnail: '/images/after-rct.jpg',
      summary:
        'Walk-in emergency molar pain resolved in a single 45-minute rotary endodontic sitting.',
    },
    {
      id: 'vid-2',
      patientName: 'Meera K.',
      treatment: 'Clear Aligners',
      quote: 'Closed my front tooth gap in 7 months without anyone noticing trays.',
      duration: '0:31',
      thumbnail: '/images/after-aligners.jpg',
      summary:
        '14 sequential 3D-printed clear aligner trays monitored bi-monthly by Dr. Aian Khan.',
    },
    {
      id: 'vid-3',
      patientName: 'Ankur A.',
      treatment: 'Zirconia Implant',
      quote: 'My father got his molar implant done smoothly with clear pricing upfront.',
      duration: '0:28',
      thumbnail: '/images/after-implant.jpg',
      summary: 'CBCT-guided keyhole dental implant with zero post-op swelling.',
    },
    {
      id: 'vid-4',
      patientName: 'Priya M.',
      treatment: 'Laser Whitening',
      quote: '5 shades brighter right before my wedding with zero cold sensitivity.',
      duration: '0:19',
      thumbnail: '/images/after-whitening.jpg',
      summary: 'Single-visit Biolase diode whitening with protective gingival barrier.',
    },
  ],
  ratingBreakdown: [
    { stars: 5, percentage: 93, count: 476 },
    { stars: 4, percentage: 5, count: 26 },
    { stars: 3, percentage: 1, count: 5 },
    { stars: 2, percentage: 1, count: 3 },
    { stars: 1, percentage: 0, count: 0 },
  ],
  honestPromise: {
    headline: 'Zero-Pressure Clinical Promise',
    subheadline:
      'Every consultation at Arvane Dental Clinic is built on transparent diagnostics — never sales pressure.',
    points: [
      'No unnecessary procedures or hidden package upselling.',
      'Written session count & total cost breakdown before starting.',
      'Honest expectation setting — if a treatment is not right for you, we say so upfront.',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Raghavendra Singh',
      initials: 'RS',
      treatment: 'Root Canal & Crown',
      rating: 5,
      date: '2 weeks ago',
      text: 'Bahut dar lagta tha dentist se, par Arvane Dental Clinic me single sitting me bilkul painless root canal hua. Clinic bhi bohot clean aur well-managed hai.',
    },
    {
      id: 'rev-2',
      name: 'Meera Khandelwal',
      initials: 'MK',
      treatment: 'Clear Aligners',
      rating: 5,
      date: '1 month ago',
      text: 'Dr. Aian Khan ne clear aligners ke saath mera smile alignment kiya. Results bilkul natural hain aur har visit par minimal waiting time raha.',
    },
    {
      id: 'rev-3',
      name: 'Ankur Agarwal',
      initials: 'AA',
      treatment: 'Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: 'Dr. Aian Khan ne mere father ka dental implant bohot smoothly aur bina pain ke kiya. Pehle hi din clear explanation aur transparent cost bata di gayi thi.',
    },
  ],
  services: [
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Dental Implants',
      category: 'Implants',
      shortDescription:
        'Missing teeth ko permanent, natural-feeling titanium & zirconia implants se replace karein.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid healing and lifelike strength at Arvane Dental Clinic.',
      priceRange: '₹22,000 – ₹45,000',
      duration: 'From 1-Day Loading',
      badge: 'From 1-Day Loading',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & bone density assessment',
        'Painless keyhole placement under local anaesthesia',
        'Custom shade-matched zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'Kya Dental Implant lagwane me dard hota hai?',
          answer:
            'Bilkul nahi. Hum digital keyhole technique aur effective local anaesthesia use karte hain jisse procedure completely comfortable rehta hai.',
        },
        {
          question: 'Implant kitne saal chalta hai?',
          answer:
            'Proper oral hygiene ke saath FDA-approved implants 20+ saal ya lifetime chalte hain.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Smile Makeover & Veneers',
      category: 'Cosmetic',
      shortDescription:
        'Ultra-thin porcelain veneers se gaps, stains aur chipped teeth ko natural symmetry dein.',
      fullDescription:
        'Preview your new smile digitally before we touch a single tooth. Minimally invasive E-max porcelain crafted for natural facial harmony.',
      priceRange: '₹12,000 – ₹18,000 / tooth',
      duration: '2–3 Visits',
      badge: 'Most Requested',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        '3D Digital Smile Design & trial smile preview',
        'Minimal enamel preparation & digital intraoral scan',
        'Precision bonding of handcrafted E-max porcelain veneers',
      ],
      faqs: [
        {
          question: 'Kya veneers natural lagte hain ya fake white?',
          answer:
            'Hum natural enamel translucency aur aapke skin tone ke hisaab se custom shade match karte hain, bilkul natural dikhta hai.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners & Braces',
      category: 'Cosmetic',
      shortDescription: 'Invisible, removable trays se bina metal wires ke teeth align karein.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for working professionals and teens who want discreet orthodontic care.',
      priceRange: '₹45,000 – ₹1,10,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        'Zero-mess 3D intraoral scan & alignment simulation',
        'Custom sequential aligner trays delivered',
        'Bi-monthly progress checks & retainers',
      ],
      faqs: [
        {
          question: 'Kya aligners pehen kar baat karne me dikkat hoti hai?',
          answer:
            'Pehle 2–3 din halka feel hota hai, uske baad bilkul normal speech rehti hai aur trays lagbhag invisible hote hain.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Painless Root Canal',
      category: 'General',
      shortDescription:
        'Save your natural tooth in a single, pain-free visit with rotary endodontics.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with painless numbing gel and biocompatible sealing.',
      priceRange: '₹4,500 – ₹7,500',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & topical numbing gel before anaesthesia',
        'Rotary automated cleaning in a single 45-minute sitting',
        'Protective ceramic/zirconia crown placement',
      ],
      faqs: [
        {
          question: 'Kya Root Canal ek hi sitting me ho jata hai?',
          answer:
            'Haan, 90% cases me hum rotary endodontics ke through single sitting (45 mins) me complete kar dete hain.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Laser Teeth Whitening',
      category: 'Cosmetic',
      shortDescription:
        '45 minutes me 4–6 shades brighter smile, zero enamel sensitivity ke saath.',
      fullDescription:
        'Desensitising-infused Diode laser whitening ideal before weddings, shoots, or special occasions.',
      priceRange: '₹7,500 – ₹12,000',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Shade assessment & gentle ultrasonic scaling/polishing',
        'Gum barrier protection & desensitising gel',
        '3 cycles of cold-light laser activation',
      ],
      faqs: [
        {
          question: 'Whitening ke baad thanda-garam lagta hai kya?',
          answer:
            'Hum desensitising mineral paste apply karte hain jisse sensitivity minimal ya zero rehti hai.',
        },
      ],
    },
    {
      id: 'kids-preventive',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Kids & Preventive Care',
      category: 'General',
      shortDescription:
        'Gentle fluoride protection, painless fillings & cavity-free habits for children.',
      fullDescription:
        'Calm, fear-free paediatric dental visits designed so kids actually enjoy their checkups.',
      priceRange: '₹800 – ₹2,500',
      duration: '30 Mins',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        'Tell-Show-Do gentle introduction for the child',
        'Painless checkup, fluoride varnish or pit-and-fissure sealants',
        'Fun brushing & nutrition guidance for parents',
      ],
      faqs: [
        {
          question: 'Bachche ka pehla dental checkup kab karwana chahiye?',
          answer:
            'Har 6 mahine me preventive checkup best rehta hai taaki cavities shuru hone se pehle hi ruk sakein.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: [
        'Behind Ramada Hotel, Lane No. 1',
        '2 mins from Bees Dukaan',
        'Easy access from M.D. Road & JLN Marg',
      ],
      description:
        'Located at 362/1, Lane No. 1 behind Ramada Hotel in Raja Park, Arvane Dental Clinic brings modern implantology, clear aligners, and painless dental care by Dr. Aian Khan to Jaipur families.',
      highlights: [
        'Led by Dr. Aian Khan (BDS, MDS)',
        'Clear Aligners, Invisalign, Braces & Zirconia Dental Implants',
        'Morning (9:30 AM – 1:30 PM) & Evening (5:30 PM – 8:00 PM) slots + Sunday mornings',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic located in Raja Park?',
          answer:
            'We are located at 362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park Main Market'],
      description:
        'Patients from Adarsh Nagar, Bees Dukaan, Tilak Nagar, and Jawahar Nagar trust Arvane Dental Clinic & Dr. Aian Khan for clear aligners, painless root canals, and permanent dental implants.',
      highlights: [
        'Specialist Implantologist & Cosmetic Care by Dr. Aian Khan',
        'Hospital-grade sterilisation and transparent treatment plans',
        'Zero-wait dedicated appointment slots',
      ],
      faqs: [
        {
          question: 'Do you offer Clear Aligners and Implants near Adarsh Nagar?',
          answer:
            'Yes. Dr. Aian Khan provides invisible clear aligners, ceramic braces, and zirconia dental implants just 2 minutes from Bees Dukaan, Adarsh Nagar.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'Malviya Nagar Corridor'],
      description:
        'Same-day emergency dental care, single-sitting painless RCT, and family preventive dentistry for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Single-sitting painless root canal & immediate pain relief',
        'Direct WhatsApp & phone coordination at 63772732XX',
        'Easy parking right outside our Raja Park studio',
      ],
      faqs: [
        {
          question: 'Can I get a same-day appointment for tooth pain from Tilak Nagar?',
          answer:
            'Yes. Call or WhatsApp 63772732XX for priority same-day emergency dental care at Arvane Dental Clinic.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kitne sessions lagte hain aur total kharcha kitna aata hai?',
      answer:
        'Laser whitening aur painless RCT 1 single 45-minute sitting me complete ho jate hain (₹4,500–₹12,000). Implants aur aligners ka exact written cost aur session plan 3D scan ke baad pehle hi din mil jata hai.',
    },
    {
      question: 'Kya dental laser ya root canal ke baad office/college ja sakte hain (downtime)?',
      answer:
        'Haan, 95% procedures me zero downtime hota hai. Aap single-sitting RCT, scaling, ya whitening ke turant baad apna regular office ya college resume kar sakte hain.',
    },
    {
      question: 'Kya ye Before/After photos real patients ki hain?',
      answer:
        '100% haan. Humara zero-filter policy hai — saare documented cases Dr. Aian Khan dwara Raja Park clinic me treat kiye gaye actual patients ke hain, bina kisi beauty filter ke.',
    },
    {
      question: 'Kya laser whitening ya veneers se natural teeth weak hote hain?',
      answer:
        'Bilkul nahi. Hum US-FDA approved Biolase laser aur desensitising mineral gel use karte hain jo enamel ko protect karta hai, aur E-max veneers sirf 0.3mm conservative prep ke saath lagte hain.',
    },
    {
      question: 'Raja Park clinic timings kya hain aur Sunday ko open rehta hai?',
      answer:
        'Monday se Saturday subah 9:30 AM – 1:30 PM aur shaam 5:30 PM – 8:00 PM tak clinic open rehta hai. Sunday ko 11:00 AM – 1:30 PM tak prior appointment slots available hain.',
    },
    {
      question: 'Kya main WhatsApp par photo bhej kar pehle estimate le sakta hoon?',
      answer:
        'Haan! Aap apni tooth/smile photo WhatsApp par bhej kar preliminary protocol aur approximate cost range jaan sakte hain before visiting.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 510,
  },
};
