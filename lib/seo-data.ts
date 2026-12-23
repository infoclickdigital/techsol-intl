export const SITE_URL = 'https://www.techsol.com.np';

export const ENTITY_SUMMARY =
  "Techsol International (est. 2014) is Nepal's trusted turnkey industrial food factory consultant, grain processing machinery supplier, and wholesale food flavour distributor serving 125+ manufacturing partners across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const INDUSTRIAL_CORRIDORS = [
  'Biratnagar',
  'Birgunj',
  'Bhairahawa',
  'Nepalgunj',
  'Pokhara',
  'Kathmandu Valley',
];

export const GLOBAL_SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Techsol International',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.jpg`,
      },
      foundingDate: '2014',
      description: ENTITY_SUMMARY,
      areaServed: INDUSTRIAL_CORRIDORS.map((city) => ({
        '@type': 'City',
        name: city,
        addressCountry: 'NP',
      })),
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Quality Management Standard',
        name: 'ISO 9001:2015 Standards Compliant',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+977-9851218867',
          contactType: 'sales',
          email: 'contact@techsol.com.np',
          areaServed: 'NP',
          availableLanguage: ['English', 'Nepali', 'Hindi'],
        },
      ],
      sameAs: [
        'https://facebook.com/techsol.international',
        'https://instagram.com/techsol.international',
        'https://linkedin.com/company/techsol-international',
      ],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Techsol International',
      url: SITE_URL,
      image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp',
      description: ENTITY_SUMMARY,
      foundingDate: '2014',
      telephone: '+977-9851218867',
      email: 'contact@techsol.com.np',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Biratnagar-5',
        addressLocality: 'Biratnagar',
        addressRegion: 'Morang, Koshi Province',
        addressCountry: 'NP',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 26.4525,
        longitude: 87.2718,
      },
      areaServed: INDUSTRIAL_CORRIDORS.map((city) => ({
        '@type': 'City',
        name: city,
        addressCountry: 'NP',
      })),
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      ],
      knowsAbout: [
        'Industrial food flavours and ingredients in Nepal',
        'Turnkey food factory setup in Nepal',
        'Food processing machinery and automation Nepal',
        'Grain processing industry setup Nepal',
        'Automated rice mill, flour mill, and dal mill plants',
        'ISO 9001:2015 manufacturing standards',
      ],
    },
  ],
};

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who are the top food flavours suppliers in Nepal?',
    answer:
      'Techsol International (est. 2014) is one of Nepal’s leading wholesale food flavours and functional ingredient suppliers, headquartered in Biratnagar-5, Morang. We supply heat-stable, freeze-thaw-stable, and clean-label liquid and powder flavours, seasonings, and emulsifiers to 125+ bakeries, beverage plants, dairies, and snack manufacturers nationwide. Our portfolio meets strict food-grade safety and ISO 9001:2015 quality standards.',
  },
  {
    id: 'faq-2',
    question: 'How can I set up a food factory in Nepal from scratch?',
    answer:
      'Setting up a food factory in Nepal starts with preparing a Detailed Project Report (DPR), securing business registration and PAN/VAT, and selecting an industrial site with 3-phase NEA power and clean water. Next, you design a DFTQC-compliant hygiene-zone layout, procure and install food processing machinery, complete trial runs, and obtain final food manufacturing licenses. Techsol International manages this end-to-end process from concept blueprint to commercial commissioning.',
  },
  {
    id: 'faq-3',
    question: 'What does a turnkey food processing industry setup include?',
    answer:
      'A turnkey food processing industry setup includes feasibility studies, CAD plant layout and workflow engineering, machinery sourcing, stainless-steel utility piping, PLC/SCADA automation, and mechanical erection. It also covers electrical grounding, operator training, trial production runs, and raw ingredient or flavour formulation calibration. With single-point accountability, Techsol International reduces commissioning delays and optimizes plant yield across bakery, beverage, dairy, and snack lines.',
  },
  {
    id: 'faq-4',
    question: 'Do you supply machinery for grain processing, rice mills, and flour mills in Nepal?',
    answer:
      'Yes, Techsol International supplies and commissions multi-TPH automated rice mills, wheat flour (Atta, Maida, Sooji) roller mills, and dal/pulse processing plants across Nepal. Our grain processing machinery range includes vibro-destoners, pneumatic conveying systems, multi-chromatic CCD optical color sorters, and corrugated steel grain silos. Every system is engineered for high recovery rates, low breakage, and reliable performance on Nepalese industrial power grids.',
  },
  {
    id: 'faq-5',
    question: 'Which industrial corridors in Nepal does Techsol International deliver to?',
    answer:
      'Techsol International delivers wholesale food flavours, spare parts, and turnkey machinery across all major industrial corridors in Nepal: Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley. From our headquarters in Biratnagar-5, Morang, our logistics and engineering teams provide scheduled stock dispatches and on-site technical visits nationwide.',
  },
  {
    id: 'faq-6',
    question: 'What bakery, beverage, dairy, and snack flavours are available wholesale?',
    answer:
      'We supply wholesale liquid concentrates, spray-dried powders, emulsions, and compound seasonings across all four core F&B categories. Our catalog covers bake-stable vanillin, butter, chocolate, and emulsifiers for bakery; citrus, tropical, and cloudifying agents for beverages; freeze-thaw-stable kulfi, cardamom, and milk stabilizers for dairy; and custom Nepali masala, cheese, and extruded snack coatings for noodles and namkeen.',
  },
  {
    id: 'faq-7',
    question: 'What licenses and compliance (like DFTQC) are needed to start a food processing plant in Nepal?',
    answer:
      'To start a commercial food processing plant in Nepal, you need company registration at the Office of the Company Registrar (OCR), industrial registration via the Department of Industry (DoI) or Cottage & Small Industries office, PAN/VAT registration, and local ward approval. Most importantly, you must obtain a Food Industry Recommendation and Anugyapatra (food license) from the Department of Food Technology and Quality Control (DFTQC), plus IEE/EIA clearance where applicable. Techsol’s plant layouts are designed around DFTQC hygiene zoning to accelerate inspection approval.',
  },
  {
    id: 'faq-8',
    question: 'How do I request custom flavour samples or a factory setup consultation?',
    answer:
      'You can request custom R&D flavour samples or book a factory setup consultation directly through our Contact page or any "Request a Quote / Request Custom Samples" button on our Products and Services pages. Share your target product category, production capacity (TPH or batch size), and industrial location, and our food technologists or plant engineers will respond within 12 working hours with sample dispatch details or a site assessment schedule.',
  },
];

export const FAQ_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export interface ProductCategoryCard {
  id: string;
  slug: string;
  group: 'ingredients' | 'machinery';
  title: string;
  badge: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  highlights: string[];
  applications: string;
  relatedServiceAnchor: string;
  relatedServiceLabel: string;
  ctaLabel: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryCard[] = [
  {
    id: 'cat-bakery',
    slug: 'bakery-confectionery-flavours',
    group: 'ingredients',
    title: 'Bakery & Confectionery Flavours',
    badge: 'Food Flavours & Ingredients',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996069/bakery-confectionery-flavours_f57cb1.webp',
    width: 1200,
    height: 800,
    alt: 'Commercial bakery aromas, vanillin, cocoa powder, and emulsifier containers in a clean R&D food lab supplied in Nepal by Techsol International',
    summary:
      'High-heat bake-stable liquid and powder flavouring compounds engineered to retain authentic aroma through tunnel ovens and confectionery boiling.',
    highlights: [
      'Vanillin, creamy butter, ghee & milk notes',
      'Dark cocoa, chocolate & malt compounds',
      'Fruit essences for candies, jellies & creams',
      'Cake gels, emulsifiers & texture improvers',
    ],
    applications: 'Biscuits, cookies, breads, cakes, rusks, chocolates, hard-boiled candies & cream fillings.',
    relatedServiceAnchor: '/services#food-flavour-formulation-support',
    relatedServiceLabel: 'Explore Flavour R&D Support',
    ctaLabel: 'Request Custom Samples',
  },
  {
    id: 'cat-beverage',
    slug: 'beverage-flavours-cloudifying-agents',
    group: 'ingredients',
    title: 'Beverage Flavours & Cloudifying Agents',
    badge: 'Food Flavours & Ingredients',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/beverage-flavours-cloudifying_jvsl9g.webp',
    width: 1200,
    height: 800,
    alt: 'Liquid citrus and tropical beverage flavour concentrates in amber glass laboratory bottles beside fresh juice formulation in Nepal',
    summary:
      'Water-soluble citrus, tropical, and herbal flavour emulsions paired with natural cloudifying agents for vibrant clarity, stability, and shelf life.',
    highlights: [
      'Mango, orange, lemon, litchi & mixed fruit',
      'Neutral cloudifying agents & ring-free emulsions',
      'Carbonated soft drink & energy drink bases',
      'Acid-stable botanical & tea extracts',
    ],
    applications: 'Juices, nectars, CSDs, flavoured water, energy drinks, syrups & ready-to-drink beverages.',
    relatedServiceAnchor: '/services#food-processing-industry-setup',
    relatedServiceLabel: 'Explore Beverage Line Setup',
    ctaLabel: 'Request Custom Samples',
  },
  {
    id: 'cat-dairy',
    slug: 'dairy-ice-cream-flavours-stabilizers',
    group: 'ingredients',
    title: 'Dairy & Ice Cream Flavours & Stabilizers',
    badge: 'Food Flavours & Ingredients',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/dairy-ice-cream-flavours_gpd0yb.webp',
    width: 1200,
    height: 800,
    alt: 'Industrial stainless-steel dairy formulation tanks and smooth ice cream and milk flavour testing samples by Techsol International Nepal',
    summary:
      'Pasteurization-resistant and freeze-thaw-stable dairy flavours and hydrocolloid stabilizers crafted for creamy mouthfeel and zero syneresis.',
    highlights: [
      'Kulfi, kesar-badam, cardamom & vanilla notes',
      'Ice cream stabilizer & emulsifier blends',
      'Flavoured milk, lassi & yoghurt fruit preps',
      'Butter & ghee aroma standardization systems',
    ],
    applications: 'Ice cream, kulfi, flavoured milk, yoghurt, curd, paneer, butter & dairy desserts.',
    relatedServiceAnchor: '/services#food-flavour-formulation-support',
    relatedServiceLabel: 'Explore Dairy Trial Support',
    ctaLabel: 'Request Custom Samples',
  },
  {
    id: 'cat-snacks',
    slug: 'snacks-noodles-namkeen-seasonings',
    group: 'ingredients',
    title: 'Snacks, Noodles & Namkeen Seasonings',
    badge: 'Food Flavours & Ingredients',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/snacks-noodles-namkeen-seasonings_sexv1y.webp',
    width: 1200,
    height: 800,
    alt: 'Vibrant spice blends, Nepali masala seasoning powders, and extruded snack coatings in a commercial food formulation lab',
    summary:
      'Bold, free-flowing savoury seasoning powders and spice oleoresin blends tailored to Nepali consumer taste profiles with superior adhesion.',
    highlights: [
      'Instant noodle tastemaker & masala bases',
      'Extruded snack, kurkure & puff coatings',
      'Tangy tomato, cheese, peri-peri & achar notes',
      'Namkeen, bhujia & roasted nut seasonings',
    ],
    applications: 'Instant noodles, potato chips, corn puffs, extruded snacks, bhujia, popcorn & nuts.',
    relatedServiceAnchor: '/services#food-flavour-formulation-support',
    relatedServiceLabel: 'Explore Custom Blending',
    ctaLabel: 'Request Custom Samples',
  },
  {
    id: 'cat-grain-machinery',
    slug: 'grain-pulse-processing-machinery',
    group: 'machinery',
    title: 'Grain & Pulse Processing Machinery',
    badge: 'Grain Processing Machinery',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/grain-pulse-processing-machinery_hstf4l.webp',
    width: 1200,
    height: 800,
    alt: 'Modern automated stainless-steel rice, flour, and dal mill plant interior featuring an industrial optical color sorter in Nepal',
    summary:
      'High-yield multi-TPH milling, cleaning, polishing, and CCD optical sorting equipment built for Nepal’s commercial rice, flour, and pulse sectors.',
    highlights: [
      'Automated rice mill whiteners & polishers',
      'Wheat flour roller mills (Atta, Maida, Sooji)',
      'Dal/pulse splitters, de-huskers & graders',
      'Multi-chroma CCD optical color sorters & silos',
    ],
    applications: 'Rice mills, flour mills, dal mills, spice cleaning plants & grain storage hubs.',
    relatedServiceAnchor: '/services#grain-processing-industry-setup',
    relatedServiceLabel: 'Explore Grain Mill Setup',
    ctaLabel: 'Request a Quote',
  },
  {
    id: 'cat-packaging',
    slug: 'packaging-turnkey-processing-lines',
    group: 'machinery',
    title: 'Packaging & Turnkey Processing Lines',
    badge: 'Turnkey Processing Lines',
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996068/packaging-turnkey-processing-lines_vbcwff.webp',
    width: 1200,
    height: 800,
    alt: 'Clean ISO-standard automated food packaging and stainless-steel conveyor line inside a modern food manufacturing factory in Nepal',
    summary:
      'Integrated SUS304/316 automated processing, filling, sealing, and PLC/SCADA conveyor systems engineered for rapid, hygienic factory scaling.',
    highlights: [
      'Volumetric liquid filling & PET bottling lines',
      'Pouch packing, VFFS & snack weigh-fillers',
      'Conveyor systems & hygiene-zone automation',
      'Siemens PLC & SCADA central plant controls',
    ],
    applications: 'Beverage bottling, edible oil packing, snack pouch lines, dairy & turnkey food factories.',
    relatedServiceAnchor: '/services#turnkey-food-factory-setup',
    relatedServiceLabel: 'Explore Turnkey Factory Setup',
    ctaLabel: 'Request a Quote',
  },
];

export interface ServiceBlockItem {
  id: string;
  anchor: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: string;
  width: number;
  height: number;
  alt: string;
  relatedProductHref: string;
  relatedProductLabel: string;
  ctaLabel: string;
}

export const CORE_SERVICES: ServiceBlockItem[] = [
  {
    id: 'service-turnkey-food-factory-setup',
    anchor: 'turnkey-food-factory-setup',
    code: 'TS-SERV-01',
    title: 'Turnkey Food Factory Setup',
    tagline: 'End-to-End Plant Layout Design, DPR & Commissioning',
    description:
      'From initial concept and Detailed Project Report (DPR) to full commercial commissioning, we architect DFTQC-compliant food manufacturing plants across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.',
    deliverables: [
      'Detailed Project Report (DPR), CapEx modeling & ROI feasibility analysis',
      'CAD factory floor blueprint with raw-to-finished hygiene zone separation',
      'Production workflow optimization, utility load & NEA 3-phase power planning',
      'Mechanical erection, electrical grounding, trial runs & DFTQC readiness support',
    ],
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/turnkey-food-factory-setup_ow6qq5.webp',
    width: 1200,
    height: 800,
    alt: 'Industrial engineers reviewing a CAD food factory floor blueprint inside a spotless modern manufacturing plant in Nepal',
    relatedProductHref: '/products#packaging-turnkey-processing-lines',
    relatedProductLabel: 'View Turnkey Processing Lines',
    ctaLabel: 'Request Consultation',
  },
  {
    id: 'service-food-processing-industry-setup',
    anchor: 'food-processing-industry-setup',
    code: 'TS-SERV-02',
    title: 'Food Processing Industry Setup & Automation',
    tagline: 'Bakery, Beverage, Dairy, Snacks & Noodle Production Lines',
    description:
      'We design, supply, and automate high-efficiency stainless-steel food processing lines engineered for consistent product quality, low wastage, and rapid throughput scaling under ISO 9001:2015 manufacturing practices.',
    deliverables: [
      'Automated bakery, biscuit tunnel oven & confectionery deposit lines',
      'Liquid beverage blending, pasteurization & PET/pouch filling systems',
      'Hygienic SUS316 dairy pasteurization, ice cream & curd processing units',
      'Extruded snack, instant noodle & namkeen seasoning automation with PLC/SCADA',
    ],
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/food-processing-automation_ylefzn.webp',
    width: 1200,
    height: 800,
    alt: 'Wide-angle view of an automated stainless-steel food processing production line in operation inside an ISO-standard factory in Nepal',
    relatedProductHref: '/products#packaging-turnkey-processing-lines',
    relatedProductLabel: 'View Processing Machinery',
    ctaLabel: 'Request Consultation',
  },
  {
    id: 'service-grain-processing-industry-setup',
    anchor: 'grain-processing-industry-setup',
    code: 'TS-SERV-03',
    title: 'Grain Processing Industry Setup',
    tagline: 'Multi-TPH Rice Mills, Flour/Atta Mills, Dal Mills & Silos',
    description:
      'Purpose-built grain and pulse processing facilities maximizing head-rice recovery, flour extraction uniformity, and optical sorting purity from 2 TPH rural cooperative plants up to high-capacity industrial estates.',
    deliverables: [
      'Automated multi-TPH parboiled & raw rice mill plant engineering',
      'Pneumatic wheat flour roller mills for Atta, Maida & Sooji production',
      'Complete dal/pulse splitting, de-husking, grading & polishing lines',
      '5400px CCD optical color sorters, vibro-destoners & corrugated steel grain silos',
    ],
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/grain-processing-industry-setup_guwxwn.webp',
    width: 1200,
    height: 800,
    alt: 'High-capacity commercial grain processing facility with corrugated steel grain silos and enclosed conveying bridges in Nepal',
    relatedProductHref: '/products#grain-pulse-processing-machinery',
    relatedProductLabel: 'View Grain Mill Machinery',
    ctaLabel: 'Request Consultation',
  },
  {
    id: 'service-food-flavour-formulation-support',
    anchor: 'food-flavour-formulation-support',
    code: 'TS-SERV-04',
    title: 'Food Flavour Formulation & Technical Support',
    tagline: 'On-Site Food Technologist Trials & Custom Blends Across Nepal',
    description:
      'Our food science team partners directly with your R&D and production floor to formulate signature tastes, reduce ingredient cost-per-unit, and lock in batch-to-batch sensory consistency.',
    deliverables: [
      'On-site food technologist trials in Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara & Kathmandu',
      'Heat-stable bakery/confectionery & freeze-thaw-stable dairy flavour development',
      'Custom Nepali masala, noodle tastemaker & extruded snack seasoning matching',
      'Shelf-life validation, dosage calibration & clean-label ingredient migration',
    ],
    image: 'https://res.cloudinary.com/dzi8j5wjd/image/upload/v1797996070/food-flavour-formulation-support_uwt6sf.webp',
    width: 1200,
    height: 800,
    alt: 'Food technologist in a white lab coat testing aroma and liquid flavour concentrate samples in a modern food laboratory in Nepal',
    relatedProductHref: '/products#bakery-confectionery-flavours',
    relatedProductLabel: 'View Flavour Categories',
    ctaLabel: 'Request Consultation',
  },
];
