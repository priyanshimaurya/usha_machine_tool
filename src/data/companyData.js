// Authentic company, machinery, conveyor, service, and contact data
// sourced directly from Usha Machine Tools & FAGU Packaging India Pvt. Ltd. documents.

export const COMPANY = {
  name: 'Usha Machine Tools',
  shortName: 'UMT',
  tagline: 'Delivers the Packaging Solution You Need',
  heroTagline: 'Trusted Engineering Since 1984',
  flagshipBrand: 'FAGU Packaging India Pvt. Ltd.',
  foundedYear: 1984,
  faguFoundedYear: 2013,
  founder: 'Ramkrishna V. Nayak',
  leadership: [
    {
      name: 'Mr. Gurudas Nayak',
      role: 'Proprietor & Managing Leader',
      phone: '+91 9930 931031',
      phoneHref: 'tel:+919930931031',
      email: 'gurudas@umtpackaging.com',
      bio: 'Leading Usha Machine Tools and founding FAGU Packaging India Pvt. Ltd. in 2013 to establish a dedicated brand for precision Indian packaging machinery.'
    },
    {
      name: 'Mr. Tanmay Nayak',
      role: 'Operations & Business Development',
      phone: '+91 83800 96690',
      phoneHref: 'tel:+918380096690',
      email: 'tanmay@umtpackaging.com',
      bio: 'Third-generation leadership driving high-speed automation, vision-based orientation systems, and global client partnerships.'
    }
  ],
  salesEmail: 'sales@umtpackaging.com',
  whatsappHref: 'https://wa.me/918380096690?text=Hello%20Usha%20Machine%20Tools%2C%20I%20would%20like%20to%20inquire%20about%20your%20packaging%20machines.',
  address: {
    line1: 'Gala No. 1C, Building No. 3, Rajprabha Landmark Ind. Estate',
    line2: 'Sativali Rd, Bhoidapada, Vasai East',
    city: 'Vasai-Virar, Maharashtra 401208, India',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Rajprabha+Landmark+Industrial+Estate+Bhoidapada+Vasai+East+401208&output=embed'
  },
  social: {
    youtube: 'https://www.youtube.com/@USHA_MACHINE_TOOLS',
    linkedin: 'https://www.linkedin.com/company/usha-machine-tools-packaging/home/'
  },
  docs: {
    companyProfile: '/docs/UMT-Company-Profile-2024.pdf',
    unscramblerBrochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf',
    stringFoldingBrochure: '/docs/String-Folding-Solutions-Brochure.pdf',
    soapBilletingBrochure: '/docs/Soap-Billeting-Brochure.pdf'
  },
  stats: [
    { value: '35+', label: 'Years of Experience', sub: 'Precision engineering since 1984' },
    { value: '350 BPM', label: 'Bottle Handling Speed', sub: 'Scratch-free linear unscrambling' },
    { value: '510 TPM', label: 'Soap Billeting Output', sub: '6-lane servo flying shear cutting' },
    { value: '450+', label: 'Machines Installed', sub: 'Trusted by global FMCG leaders' }
  ]
};

export const CORE_VALUES = [
  {
    id: 'tailored',
    title: 'Tailored Solutions',
    description:
      'Every production line has unique bottle geometries, speeds, and space constraints. We engineer personalized machines built around your exact SKUs.'
  },
  {
    id: 'onestop',
    title: 'One-Stop-Shop',
    description:
      'From primary bottle handling and vision orientation to secondary string folding, soap billeting, and end-of-line conveying — all under one roof.'
  },
  {
    id: 'quality',
    title: 'Quality & Innovation',
    description:
      'Cutting-edge PLC, servo motion control, and vision camera integration paired with rugged S.S. 304 construction for reliable round-the-clock uptime.'
  },
  {
    id: 'cost',
    title: 'Cost Effective',
    description:
      'High-speed automation engineered in India for global performance standards, delivering outstanding ROI and minimal maintenance costs.'
  },
  {
    id: 'service',
    title: 'Customer Service',
    description:
      'Our skilled technical team remains accessible from initial line consultation and factory trials through installation and lifelong support.'
  },
  {
    id: 'reliability',
    title: 'Reliability',
    description:
      'Built with globally respected components (Schneider, Delta, SMC, Festo, Bonfiglioli, Baumer, Siemens) to ensure long-term durability.'
  }
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Share Requirements',
    description: 'Send us your container samples, target BPM/PPM speeds, SKU dimensions, and line layout constraints.'
  },
  {
    step: '02',
    title: 'Expert Consultation',
    description: 'Our engineers analyze product stability, neck geometry, and upstream/downstream integration points.'
  },
  {
    step: '03',
    title: 'Custom Engineering',
    description: 'CAD layouts, conveyor pairings, and orientation modules are tailored specifically to your facility.'
  },
  {
    step: '04',
    title: 'Precision Manufacturing',
    description: 'In-house fabrication in S.S. 304, electrical wiring, PLC programming, and rigorous FAT trials.'
  },
  {
    step: '05',
    title: 'Installation & Startup',
    description: 'On-site erection, operator training, quick-changeover demos, and smooth line commissioning.'
  },
  {
    step: '06',
    title: 'After-Sales Support',
    description: 'Prompt maintenance, genuine spare parts, retrofits, upgrades, and ongoing production optimization.'
  }
];

export const INDUSTRIES = [
  {
    id: 'personal-care',
    name: 'Personal Care & Cosmetics',
    icon: 'sparkles',
    description: 'Shampoos, conditioners, transparent soaps, face bleach, creams, body lotions, shaving lotions, and hair gels.'
  },
  {
    id: 'home-care',
    name: 'Home Care & Detergents',
    icon: 'home',
    description: 'High-efficiency handling for detergents, dishwashing liquids, floor cleaners, spray disinfectants, and soaps.'
  },
  {
    id: 'pharmaceutical',
    name: 'Pharmaceutical',
    icon: 'flask',
    description: 'Clean, hygienic, ultra-compact bottle unscramblers and orientation solutions for strict pharma production lines.'
  },
  {
    id: 'automotive',
    name: 'Automotive Oil & Lubricants',
    icon: 'droplet',
    description: 'Heavy-duty UNS-1500 & SOR-2 systems engineered for off-centre neck motor oil bottles and 5L jerry cans.'
  },
  {
    id: 'beverages',
    name: 'Beverages & Packaged Water',
    icon: 'cup',
    description: 'High-speed scratch-free unscrambling paired with air and vacuum conveyors for juices, water, and smoothies.'
  },
  {
    id: 'liquor',
    name: 'Liquor & Spirits',
    icon: 'wine',
    description: 'Stand-alone and high-speed linear machines handling wines, spirits, pocket packs, and specialty bottles.'
  },
  {
    id: 'adhesives',
    name: 'Adhesives & Chemicals',
    icon: 'layers',
    description: 'Precision orientation and inline conveying for white adhesives, sealants, and industrial chemical containers.'
  },
  {
    id: 'food-spices',
    name: 'Food & Cooking Spices',
    icon: 'utensils',
    description: 'High-speed sachet string folding & collation systems for spice strings, condiments, and FMCG pouch formats.'
  }
];

export const CLIENTS = [
  { name: 'Nestlé', logo: '/assets/clients/nestle.png', sector: 'Food & Beverage', group: 'Food & Beverages' },
  { name: 'Unilever', logo: '/assets/clients/unilever.png', sector: 'FMCG & Personal Care', group: 'FMCG & Personal Care' },
  { name: 'Marico', logo: '/assets/clients/marico.png', sector: 'Personal Care', group: 'FMCG & Personal Care' },
  { name: 'Dabur', logo: '/assets/clients/dabur.png', sector: 'Personal Care & Ayurveda', group: 'FMCG & Personal Care' },
  { name: 'Johnson & Johnson', logo: '/assets/clients/jnj.png', sector: 'Personal Care & Healthcare', group: 'FMCG & Personal Care' },
  { name: 'Diageo', logo: '/assets/clients/diageo.png', sector: 'Liquor & Spirits', group: 'Food & Beverages' },
  { name: 'Pidilite', logo: '/assets/clients/pidilite.png', sector: 'Adhesives', group: 'Industrial & Pharma' },
  { name: 'Idemitsu', logo: '/assets/clients/idemitsu.png', sector: 'Automotive Lubricants', group: 'Automotive & Oils' },
  { name: 'Eastern', logo: '/assets/clients/eastern.png', sector: 'Food & Spices', group: 'Food & Beverages' },
  { name: '3M', logo: '/assets/clients/3m.png', sector: 'Industrial & Consumer', group: 'Industrial & Pharma' },
  { name: 'Vistony', logo: '/assets/clients/vistony.png', sector: 'Lubricants', group: 'Automotive & Oils' },
  { name: 'APAR', logo: null, sector: 'Specialty Oils & Lubricants', group: 'Automotive & Oils' },
  { name: 'Kemwell', logo: null, sector: 'Pharmaceuticals', group: 'Industrial & Pharma' }
];

export const CATEGORIES = [
  {
    id: 'bottle-unscramblers',
    name: 'Linear Bottle Un-Scramblers',
    shortName: 'Linear Bottle Un-Scramblers',
    seriesTag: 'UNS Series',
    eyebrow: 'Primary Packaging',
    headline: 'Continuous High-Speed Bottle Orientation (15ml to 5L)',
    description:
      'Engineered to handle plastic bottles and jerry cans from 15ml up to 5L at speeds up to 350 BPM. By combining continuous and integrated orientation with scratch-free S.S. 304 contact parts and colour touch-screen controls, UMT linear unscramblers deliver unmatched reliability and rapid SKU changeovers.',
    heroImage: '/assets/machines/uns-1200.webp',
    brochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf',
    localVideo: '/assets/video/uns-1500-demo.mp4',
    videoPoster: '/assets/factory/bottles-line-2.jpg',
    videoLabel: 'Watch Bottle Un-Scrambler Run (4:16)',
    models: ['uns-750', 'uns-1200', 'uns-1200-airjet', 'uns-1500'],
    speedHighlight: 'Up to 350 BPM',
    workPrinciple: [
      { title: 'Loading', text: 'Bottles are fed in bulk quantities from a high-capacity S.S. 304 storage hopper with low-level sensors.' },
      { title: 'Distribution', text: 'As the rotary disc spins, bottles move to the outer rim guided by non-contact air jets into precision slots.' },
      { title: 'Selection', text: 'Compressed air confirms orientation; improperly placed containers are returned gently to the disc.' },
      { title: 'Descent', text: 'Containers glide through shaped selector funnels under gravity so they emerge upright regardless of neck direction.' },
      { title: 'Outfeed', text: 'Upright bottles are gripped gently on a synchronized belt conveyor for wobble-free transfer.' },
      { title: 'Discharge', text: 'Flexible discharge via Air Conveyor, Vacuum Conveyor, Pucking System, or Secondary Orientor.' }
    ],
    standardFeatures: [
      '7" Colour Touch Screen HMI',
      'PLC Controlled System',
      'Pneumatically Controlled Orientation',
      'Auto Rejection for Toppled Bottles',
      'Suitable for All Bottle Shapes',
      'Ultra-Clean Version (Optional)',
      'Micro Adjustable Conveyors',
      'Higher Capacity Storage Hopper',
      'Ceiling Mount Electrical Panel',
      'Completely Scratch-Resistant Surface',
      'Industry 4.0 Compliant (Optional)',
      'Vision-Based Secondary Orientation'
    ]
  },
  {
    id: 'jar-unscrambler',
    name: 'Jar Un-Scrambler',
    shortName: 'Jar Un-Scrambler',
    seriesTag: 'UNJ-300',
    eyebrow: 'Primary Packaging',
    headline: 'Specialized Rotary Orientation for Wide-Mouth Jars & Cups',
    description:
      'Purpose-built for small jars, cosmetic pots, and cups where container diameter exceeds height. The UNJ-300 combines a bulk hopper, rotary re-feeder bowl, adjustable mechanical slide chute, and exit turntable for smooth upright feeding at up to 320 BPM.',
    heroImage: '/assets/factory/unj-300-real.jpg',
    brochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf',
    models: ['unj-300'],
    speedHighlight: 'Up to 320 BPM',
    workPrinciple: [
      { title: 'Hopper Loading', text: 'Jars and cups are loaded randomly into the 15 cu. ft. S.S. 304 bulk storage hopper.' },
      { title: 'Rotary Bowl Feeding', text: 'Containers single-file cleanly around the rotating feeder disc without surface scuffing.' },
      { title: 'Chute Orientation', text: 'An adjustable mechanical slide chute flips inverted jars smoothly into the upright position.' },
      { title: 'Turntable Discharge', text: 'Oriented jars exit via a synchronized rotary turntable straight onto your filling conveyor.' }
    ],
    standardFeatures: [
      'Designed for Diameter > Height Jars',
      'Precision Mechanical Orientation Chute',
      'Integrated Rotary Outfeed Turntable',
      'Low Air Requirement (1 Bar)',
      '15 Cu. Ft. Storage Hopper',
      'All Contact Parts in S.S. 304',
      'PLC Controlled with Safety Interlocks',
      'Smooth Upstream Line Integration'
    ]
  },
  {
    id: 'rotary-bottle-unscrambler',
    name: 'Rotary Bottle Un-Scrambler',
    shortName: 'Rotary Bottle Un-Scrambler',
    seriesTag: 'Rotary',
    eyebrow: 'Primary Packaging',
    headline: 'High-Speed Rotary Starwheel & Disc Bottle Handling',
    description:
      'Custom-engineered rotary bottle unscrambling solutions built for continuous high-speed bottling lines, unstable containers, and specialty neck geometries. Using precision rotary discs, infeed screws, and starwheel transfer mechanisms, UMT ensures gentle, scratch-free upright feeding directly into rotary or linear filling lines.',
    heroImage: '/assets/factory/sorter-disc.jpg',
    brochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf',
    localVideo: '/assets/video/fagu-showcase.mp4',
    videoPoster: '/assets/factory/sorter-disc.jpg',
    videoLabel: 'Watch FAGU Machinery Reel (0:52)',
    models: ['rotary-unscrambler'],
    speedHighlight: 'Custom High-Speed',
    workPrinciple: [
      { title: 'Bulk Hopper Feed', text: 'Empty plastic bottles are elevated smoothly from the bulk hopper to maintain continuous disc supply.' },
      { title: 'Rotary Sorting Disc', text: 'A high-speed rotary disc arranges containers around its perimeter using low-friction guides and air jets.' },
      { title: 'Starwheel Transfer', text: 'Precision infeed screws and starwheels stabilize containers during high-speed pitch transfer.' },
      { title: 'Synchronized Discharge', text: 'Upright bottles transfer seamlessly onto air, vacuum, or slat conveyors linked to the downstream filler.' }
    ],
    standardFeatures: [
      'Custom Rotary Disc & Starwheel Design',
      'Ideal for High-Speed & Unstable Bottles',
      'All Contact Parts in S.S. 304',
      'Scratch-Free Container Handling',
      'PLC Controlled with 7" Colour HMI',
      'Optional Camera-Based Orientation',
      'Interlocked Safety Guard Doors',
      'Seamless Line Synchronization'
    ]
  },
  {
    id: 'string-folding',
    name: 'String Folding Solutions',
    shortName: 'String Folding Solutions',
    seriesTag: 'SFM Series',
    eyebrow: 'Secondary Packaging',
    headline: 'Servo Z-Fold & Collation Systems Up to 330 PPM',
    description:
      'High-speed String Folding Machines (Z-Fold / V-Fold) automatically receive incoming sachet strings from VFFS or flow-wrap machines, reject faulty string lengths, fold into exact matrix formats (1×5, 2×5, 4×3, 5×5), and optionally collate with alternate 180° turns for effortless CLD packing.',
    heroImage: '/assets/machines/fz-330-1.webp',
    brochure: '/docs/String-Folding-Solutions-Brochure.pdf',
    localVideo: '/assets/video/fz-330-demo.mp4',
    videoPoster: '/assets/factory/fz-330-live.png',
    videoLabel: 'Watch FZ-330-1 Live Run (2:44)',
    models: ['fz-240-1', 'fz-330-1'],
    speedHighlight: 'Up to 330 PPM',
    formats: [
      'Flat Sachet 4 Side Seal',
      'Top Spout Flat Sachet',
      'Top Spout Doypack',
      'Doypack',
      'Doypack Hanger Hole'
    ],
    workPrinciple: [
      { title: 'In-Feed Sensing', text: 'Height-adjustable conveyor transfers strings past dual retro-reflective length verification sensors.' },
      { title: 'Auto Rejection', text: 'Any short or oversized incoming string is automatically diverted into a dedicated reject bin.' },
      { title: 'Servo Z-Folding', text: 'Synchronized servo rollers (FZ-240-1) or servo arms (FZ-330-1) form crisp, accurate folds.' },
      { title: 'Collation & Stacking', text: 'Optional collation unit stacks folded strings with alternate 180° rotation for stable spouted packs.' }
    ],
    standardFeatures: [
      '7" Colour Touch Screen HMI',
      'PLC Controlled System',
      'Servo-Controlled Accurate Folding',
      'Auto Rejection System for Strings',
      'Suitable for All Sachet Types',
      'Multiple Matrix Recipes',
      'Optional Collation / Stacking Unit',
      'Extra Long String Folding (Optional)',
      'Ultra-Clean Version (Optional)',
      'Industry 4.0 Compliant (Optional)'
    ]
  },
  {
    id: 'soap-billeting',
    name: 'Soap Billeting Solutions',
    shortName: 'Soap Billeting Solutions',
    seriesTag: 'SBM Series',
    eyebrow: 'Process & Cutting',
    headline: 'Flying Shear Precision Cutting for Transparent Soap Bars',
    description:
      'Purpose-built for multinational glycerine and transparent soap lines fed by schist coolers. Synchronized Lexium servo motors execute flying shear cuts with ±0.3 mm thickness tolerance and no-soap-no-cut safety across 2, 3, 4, or 6 simultaneous lanes up to 510 TPM.',
    heroImage: '/assets/machines/sbm.png',
    brochure: '/docs/Soap-Billeting-Brochure.pdf',
    localVideo: '/assets/video/fagu-showcase.mp4',
    videoPoster: '/assets/factory/soap-billeting-real.jpg',
    videoLabel: 'Watch FAGU Line & Soap Cutting Reel (0:52)',
    models: ['sbm-2', 'sbm-3', 'sbm-4', 'sbm-6'],
    speedHighlight: 'Up to 510 TPM',
    formats: ['Round', 'Oval', 'Rectangular / Square', 'Special Shaped'],
    workPrinciple: [
      { title: 'Multi-Lane Loading', text: 'Pre-formed glycerine soap bars enter parallel timing-belt tracks with positional width indicators.' },
      { title: 'No-Soap No-Cut', text: 'Precision photo sensors verify bar presence on each lane to prevent unnecessary blade cycling.' },
      { title: 'Flying Shear Cutting', text: 'High-precision servo vertical drive performs clean 90° cuts within 10 microns of belt surface.' },
      { title: 'Interlocked Outfeed', text: 'Billeted tablets transfer smoothly onto the inspection conveyor interlocked with the in-line stamper.' }
    ],
    standardFeatures: [
      '7" Colour Touch Screen HMI',
      'Motion Controller System',
      'Flying Shear Mechanism',
      'Thickness Tolerance ±0.3 mm',
      'Cam & Timing Pulley Drive',
      'No-Change Parts for Height Shifts',
      'No-Soap No-Cut Protection',
      '360° Safety Guarding & Double Earthing',
      '24V DC Operating Switches & LOTO',
      'UL / CE Compliant (Optional)',
      'Industry 4.0 Compliant (Optional)'
    ]
  },
  {
    id: 'vision-orientation',
    name: 'Vision Based Orientation',
    shortName: 'Vision Based Orientation',
    seriesTag: 'SOR Series',
    eyebrow: 'Smart Vision & AI',
    headline: 'High-Speed Camera Detection & Servo 180° Re-Orientation',
    description:
      'Asymmetrical, off-centre neck, and embossed containers require precise directional orientation before filling or labelling. UMT’s SOR-1 and SOR-2 machines integrate industrial vision cameras with high-speed servo rotation belts to detect and re-orient bottles seamlessly at full line speed.',
    heroImage: '/assets/machines/sor-1.webp',
    brochure: '/docs/UMT-Company-Profile-2024.pdf',
    models: ['sor-1', 'sor-2'],
    speedHighlight: '15ml–5L Range',
    workPrinciple: [
      { title: 'Belt Capture', text: 'Incoming containers are smoothly stabilized by micro-adjustable synchronized side belts.' },
      { title: 'Vision Inspection', text: 'Industrial camera captures container profile and verifies facing direction against recipe stored in IPC.' },
      { title: 'Servo Re-Orientation', text: 'Misoriented containers are rotated exactly 180° on the fly without stopping or scratching.' },
      { title: 'Verified Outfeed', text: 'Every bottle exits aligned for capping, filling, induction sealing, or precision front/back labelling.' }
    ],
    standardFeatures: [
      '7" Colour Touch Screen HMI',
      'Industrial Vision Camera System',
      'Display on Industrial PC',
      'Servo-Controlled 180° Rotation',
      'Multiple Camera Recipes',
      'Micro Adjustable Conveyors',
      'Compact Standalone Panel',
      'PLC Controlled System',
      'Industry 4.0 Compliant'
    ]
  },
  {
    id: 'filling-solution',
    code: '3E',
    name: 'Filling Solution',
    shortName: 'Filling Solution',
    seriesTag: 'Custom Build',
    eyebrow: 'Primary Filling',
    headline: 'Custom Filling Systems for Your Container & Line',
    description:
      'Engineered to integrate smoothly downstream of UMT Bottle Un-Scramblers, Airjet Cleaners, and Conveyors — tailored around your product viscosity, container material, fill volume, and target line speed.',
    heroImage: '/assets/factory/bottles-line-3.jpg',
    isPhoto: true,
    isComingSoon: true,
    brochure: '/docs/UMT-Company-Profile-2024.pdf',
    models: [],
    speedHighlight: 'Custom-Engineered',
    systemOptionsTitle: 'Filling Configurations',
    systemOptionsSubtitle: 'Selected after evaluating your liquid viscosity, foaming tendency, and container geometry.',
    systemOptions: [
      {
        tag: 'FREE-FLOWING',
        title: 'Gravity / Time-Gravity',
        text: 'Ideal for water, thin beverages, mild cleaners, and free-flowing liquids requiring gentle, consistent dosing.'
      },
      {
        tag: 'VISCOUS',
        title: 'Servo Piston / Volumetric',
        text: 'Accurate displacement dosing suited for shampoos, lotions, creams, edible oils, lubricants, and adhesives.'
      },
      {
        tag: 'PRECISION',
        title: 'Flow-Meter Filling',
        text: 'Non-contact metering with recipe-driven volume adjustment for rapid SKU changeovers and hygienic lines.'
      },
      {
        tag: 'LEVEL FILL',
        title: 'Overflow / Vacuum',
        text: 'Uniform visual fill height across transparent cosmetic, beverage, and spirit bottles with foam control.'
      }
    ],
    capabilities: [
      {
        title: 'Container Compatibility',
        text: 'Configured for PET, HDPE, PP, glass bottles, wide-mouth jars, and jerry cans handled upstream by UMT unscramblers.'
      },
      {
        title: 'Product Evaluation',
        text: 'Nozzle design and dosing method matched to viscosity, foaming, particulate size, and fill accuracy targets.'
      },
      {
        title: 'Hygienic S.S. 304 Build',
        text: 'Stainless steel contact surfaces, drip-free nozzle assemblies, easy-wash framing, and clear safety guarding.'
      },
      {
        title: 'PLC & Line Interlocks',
        text: 'Synchronized with upstream unscrambler and downstream capper using no-bottle-no-fill sensing and HMI recipes.'
      }
    ],
    automationHighlights: [
      'No-Bottle, No-Fill Sensing',
      'S.S. 304 Contact Parts',
      'Drip-Free Nozzle Options',
      'PLC + Touch Screen HMI',
      'Safety Guard Interlocks',
      'Quick SKU Changeover'
    ],
    sectors: ['Beverages & Water', 'Personal Care & Cosmetics', 'Home Care & Detergents', 'Automotive Oils & Lubricants', 'Pharmaceuticals', 'Liquor & Spirits'],
    quoteChecklist: [
      'Sample bottles or CAD container drawings',
      'Product type, viscosity & fill volume range',
      'Target line output & shift operating hours',
      'Available floor space & upstream/downstream layout'
    ],
    relatedLinks: [
      { label: 'Bottle Un-Scramblers', to: '/solutions/bottle-unscramblers', desc: 'Scratch-free feeding upstream of your filler.' },
      { label: 'UNS-1200 Airjet Cleaner', to: '/machine/uns-1200-airjet', desc: 'Dry ionized rinsing before filling.' },
      { label: 'Conveyor Solutions', to: '/conveyors', desc: 'Air, vacuum, slat & belt transfer systems.' }
    ]
  },
  {
    id: 'capping-solution',
    code: '3F',
    name: 'Capping Solution',
    shortName: 'Capping Solution',
    seriesTag: 'Custom Build',
    eyebrow: 'Closure Sealing',
    headline: 'Precision Capping Systems for Consistent Seals',
    description:
      'Synchronized downstream of filling machines with gentle cap feeding, repeatable torque control, and rapid format changeovers — engineered around your exact bottle and closure samples.',
    heroImage: '/assets/factory/bottles-line-2.jpg',
    isPhoto: true,
    isComingSoon: true,
    brochure: '/docs/UMT-Company-Profile-2024.pdf',
    models: [],
    speedHighlight: 'Custom-Engineered',
    systemOptionsTitle: 'Closure & Capping Types',
    systemOptionsSubtitle: 'Configured to match your cap style, thread profile, and cosmetic surface finish.',
    systemOptions: [
      {
        tag: 'THREADED',
        title: 'Screw Capping',
        text: 'Consistent torque tightening for plastic screw caps across FMCG, lubricants, beverages, and chemicals.'
      },
      {
        tag: 'SNAP / PRESS',
        title: 'Flip-Top & Press-On',
        text: 'Gentle pick-and-press closure seating built to avoid scuffing delicate cosmetic caps and glossy finishes.'
      },
      {
        tag: 'DISPENSERS',
        title: 'Pump & Trigger Capping',
        text: 'Guided placement and orientation for lotion pumps, spray triggers, and angled dispenser closures.'
      },
      {
        tag: 'SPECIALTY',
        title: 'ROPP / Lug Closures',
        text: 'Application-specific heads evaluated for tamper-evident seals, pharma bottles, and glass spirit containers.'
      }
    ],
    capabilities: [
      {
        title: 'Gentle Cap Handling',
        text: 'Automated cap elevation, sorting chutes, and low-friction guides protect printed and glossy closures.'
      },
      {
        title: 'Repeatable Torque Control',
        text: 'Engineered for leak-free seal consistency across shifts without over-tightening or thread stripping.'
      },
      {
        title: 'Safety & Auto-Interlocks',
        text: 'No-bottle-no-cap logic, interlocked polycarbonate safety doors, and optional inline cap-presence checks.'
      },
      {
        title: 'Rapid SKU Changeover',
        text: 'Indexed guide rails and recipe-ready PLC settings reduce downtime during frequent multi-SKU production.'
      }
    ],
    automationHighlights: [
      'No-Bottle, No-Cap Logic',
      'Automated Cap Elevator Option',
      'Torque Consistency Focus',
      'Scratch-Free Cap Guides',
      'PLC + HMI Control Panel',
      'Inline Rejection Ready'
    ],
    sectors: ['Personal Care & Cosmetics', 'Home Care & Detergents', 'Automotive Oils & Lubricants', 'Pharmaceuticals', 'Food & Condiments', 'Beverages & Spirits'],
    quoteChecklist: [
      'Sample bottles with matching caps / closures',
      'Closure style (screw, flip-top, pump, press-on, ROPP)',
      'Target output speed & conveyor height / direction',
      'Inline inspection or induction-seal integration needs'
    ],
    relatedLinks: [
      { label: 'Filling Solution', to: '/solutions/filling-solution', desc: 'Pair filling and capping in one synchronized line.' },
      { label: 'Vision Orientation', to: '/solutions/vision-orientation', desc: 'Align off-centre necks before capping.' },
      { label: 'Conveyor Solutions', to: '/conveyors', desc: 'Wobble-free slat, belt & vacuum transfer.' }
    ]
  },
  {
    id: 'turnkey-solution',
    code: '3G',
    name: 'Turnkey Solution',
    shortName: 'Turnkey Solution',
    seriesTag: 'End-to-End',
    eyebrow: 'Complete Lines',
    headline: 'Complete End-to-End Packaging Line Integration',
    description:
      'From bulk bottle unscrambling and ionized airjet cleaning through filling, capping, vision orientation, secondary packaging, and conveyors — planned, synchronized, and supported by one accountable team.',
    heroImage: '/assets/factory/turnkey-line.jpg',
    isPhoto: true,
    isComingSoon: true,
    localVideo: '/assets/video/fagu-showcase.mp4',
    videoPoster: '/assets/factory/turnkey-line.jpg',
    videoLabel: 'Watch FAGU / UMT Showcase Reel (0:52)',
    brochure: '/docs/UMT-Company-Profile-2024.pdf',
    models: [],
    speedHighlight: 'Concept to Startup',
    systemOptionsTitle: 'Typical Turnkey Line Applications',
    systemOptionsSubtitle: 'Complete layouts engineered around your floor space, container mix, and growth roadmap.',
    systemOptions: [
      {
        tag: 'AUTOMOTIVE',
        title: 'Lubricant & Oil Lines',
        text: 'Heavy-duty UNS-1500 unscrambling, SOR-2 vision orientation for off-centre necks, filling, capping & slat conveying.'
      },
      {
        tag: 'PERSONAL CARE',
        title: 'Cosmetics & Shampoo Lines',
        text: 'Scratch-free bottle handling, ionized airjet rinsing, filling, flip-top/pump capping & compact accumulation.'
      },
      {
        tag: 'BEVERAGES',
        title: 'Water & Beverage Lines',
        text: 'High-speed PET unscrambling paired with air/vacuum conveyors, hygienic filling, capping & synchronized line flow.'
      },
      {
        tag: 'SPECIALTY FMCG',
        title: 'Home Care & Secondary Lines',
        text: 'Detergent/cleaner bottling lines plus high-speed FZ-240-1 / FZ-330-1 sachet string folding & collation.'
      }
    ],
    lineStages: [
      { stage: '01', name: 'Un-Scrambling & Cleaning', desc: 'UNS / UNJ / Rotary + ionized airjet', to: '/solutions/bottle-unscramblers' },
      { stage: '02', name: 'Filling Stage', desc: 'Custom liquid / viscous filling', to: '/solutions/filling-solution' },
      { stage: '03', name: 'Capping Stage', desc: 'Torque-controlled closure sealing', to: '/solutions/capping-solution' },
      { stage: '04', name: 'Vision Orientation', desc: 'SOR camera 180° re-orientation', to: '/solutions/vision-orientation' },
      { stage: '05', name: 'Conveying', desc: 'Air, vacuum, slat & belt sync', to: '/conveyors' },
      { stage: '06', name: 'Startup & Support', desc: 'FAT, commissioning & spares', to: '/services' }
    ],
    capabilities: [
      {
        title: 'CAD Plant Layout Design',
        text: 'Complete line flow mapped to your floor dimensions, operator aisles, utility points, and future expansion space.'
      },
      {
        title: 'Unified PLC Line Sync',
        text: 'Accumulation buffering, upstream/downstream interlocks, and centralized fault status to reduce line bottlenecks.'
      },
      {
        title: 'Factory Acceptance Trials',
        text: 'Machines tested with your actual bottle and closure samples at our Vasai East facility prior to dispatch.'
      },
      {
        title: 'Installation & Lifecycle Care',
        text: 'On-site erection, operator training, quick-changeover demos, genuine spare parts, and retrofit support.'
      }
    ],
    automationHighlights: [
      'Single-Partner Accountability',
      'Custom CAD Line Layouts',
      'Vasai East FAT Trials',
      'Unified PLC Synchronization',
      'Operator Training Included',
      'Genuine Spares & Retrofits'
    ],
    sectors: ['FMCG & Personal Care', 'Home Care & Detergents', 'Automotive Oil & Lubricants', 'Beverages & Water', 'Pharmaceuticals', 'Liquor & Spirits'],
    quoteChecklist: [
      'Complete SKU list with min/max container dimensions',
      'Target output per minute & shift operating schedule',
      'Plant floor CAD drawing & ceiling clearance details',
      'Scope (new greenfield line vs. existing line upgrade)'
    ],
    relatedLinks: [
      { label: 'Bottle Un-Scramblers', to: '/solutions/bottle-unscramblers', desc: 'Explore our flagship primary feeding range.' },
      { label: 'String Folding', to: '/solutions/string-folding', desc: 'Secondary sachet Z-fold & collation lines.' },
      { label: 'Conveyor Solutions', to: '/conveyors', desc: 'Air, vacuum, slat, roller & belt transfer.' }
    ]
  }
];

export const MACHINES = [
  // ===================== BOTTLE UNSCRAMBLERS =====================
  {
    id: 'uns-750',
    model: 'UNS-750',
    name: 'Linear Bottle Un-Scrambler UNS-750',
    category: 'bottle-unscramblers',
    categoryLabel: 'Linear Bottle Un-Scrambler',
    tagline: 'Compact footprint for low-volume bottles up to 135mm height',
    speedBadge: '80–250 BPM',
    rangeBadge: '15ml – 200ml',
    youtubeId: 'cInuaN22dVY',
    localVideo: '/assets/video/uns-750-demo.mp4',
    videoPoster: '/assets/machines/uns-750-assembly.jpg',
    image: '/assets/machines/uns-750.webp',
    layoutImage: '/assets/layouts/uns-750.jpg',
    gallery: [
      { src: '/assets/machines/uns-750.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/machines/uns-750-assembly.jpg', label: 'Assembly View', isPhoto: true },
      { src: '/assets/factory/sorter-disc.jpg', label: 'Sorter Disc', isPhoto: true },
      { src: '/assets/factory/bottles-conveyor.jpg', label: 'Outfeed Line', isPhoto: true }
    ],
    description:
      'UNS-750 Linear Bottle Un-Scrambler is specially designed for lower-volume bottles up to 135mm in height. Its compact footprint enables effortless installation in pharmaceutical and FMCG plants with tight floor space while maintaining high-speed, scratch-free bottle orientation.',
    features: [
      'Compact Space-Saving Design',
      'Pneumatic Orientation Unit',
      'PLC Controlled System',
      'Quick SKU Changeover',
      'VFD Controlled Sorter',
      'Low Bottle Level Sensor',
      'Double Earthing Protection',
      'All Contact Parts in S.S. 304'
    ],
    assemblies: [
      {
        title: 'Sorter Unit',
        text: 'Transfers bottles in a single line onto a series of conveyors using special low-friction MOC for scratch-free handling with VFD micro-speed control.'
      },
      {
        title: 'Orientation Unit',
        text: 'Pneumatically operated orientation ensures upright positioning at high speeds without relying on wear-prone mechanical springs.'
      },
      {
        title: 'Quick Changeover',
        text: 'Flexible mechanical guides combined with pre-fed HMI recipes allow operators to switch SKUs with minimal downtime.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Machine Dimensions (L×W×H)', '1950mm × 1100mm × 1622mm'],
      ['Bottle Shapes', 'All Shapes (Round, Oval, Square, Triangular)'],
      ['Bottle Diameter (Range)', '20mm – 60mm'],
      ['Bottle Height (Range)', '20mm – 135mm'],
      ['Bottle Volume', '15ml – 200ml'],
      ['Machine Speed', '80 BPM – 250 BPM*'],
      ['Hopper Capacity', '9 Cu. Ft.'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '3 HP | 2.25 kW'],
      ['Air Pressure', '2 Bar'],
      ['Machine Weight', '500 kg'],
      ['Noise Level', '80 dB']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Delta (Optional: Schneider / Allen-Bradley)'],
      ['Pneumatics', 'SMC (Optional: Festo)'],
      ['Motors', 'Hindustan'],
      ['Gearboxes', 'Bonfiglioli'],
      ['Sensors', 'Baumer (Optional: Sick)'],
      ['Cables', 'Polycab'],
      ['Switchgears', 'Siemens / L&T']
    ],
    sampleProjects: [
      { title: 'UNS-750 Tailored Solutions Brochure', url: '/docs/UNS-750-Tailored-Solutions.pdf' },
      { title: 'UNS-750 with In-Line Vacuum Conveyor', url: '/docs/UNS-750-Vacuum-Conveyor.pdf' }
    ],
    applications: [
      { name: 'Dabur Gulabari', img: '/assets/products/dabur-gulabari.jpg' },
      { name: 'Fevicol MR', img: '/assets/products/fevicol.png' },
      { name: 'Nihar Oil', img: '/assets/products/nihar-oil.png' }
    ],
    brochure: '/docs/UNS-750-Tailored-Solutions.pdf'
  },
  {
    id: 'uns-1200',
    model: 'UNS-1200',
    name: 'Linear Bottle Un-Scrambler UNS-1200',
    category: 'bottle-unscramblers',
    categoryLabel: 'Linear Bottle Un-Scrambler',
    tagline: 'Versatile flagship unscrambler up to 340–350 BPM (15ml to 1L)',
    speedBadge: '100–340 BPM',
    rangeBadge: '15ml – 1L',
    youtubeId: 'QBIxYt_8vhE',
    image: '/assets/machines/uns-1200.webp',
    layoutImage: '/assets/layouts/uns-1200.jpg',
    gallery: [
      { src: '/assets/machines/uns-1200.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/factory/sorter-disc.jpg', label: 'Sorter Disc', isPhoto: true },
      { src: '/assets/factory/plc-panel.jpg', label: 'Electrical Cabinet', isPhoto: true },
      { src: '/assets/factory/bottles-line-2.jpg', label: 'Production Line', isPhoto: true }
    ],
    description:
      'UNS-1200 is engineered for low-to-medium volume containers up to 270mm tall (15ml to 1L). Delivering rapid speeds up to 340–350 BPM with a spacious 23 cu. ft. hopper, it integrates smoothly into cosmetics, FMCG, pharmaceutical, liquor, and beverage bottling lines.',
    features: [
      'High-Speed Output Up to 340–350 BPM',
      'Large 23 Cu. Ft. Hopper Storage',
      'Sturdy Industrial S.S. 304 Frame',
      'Pneumatic Scratch-Free Orientation',
      'PLC Controlled with 7" HMI',
      'Optional Air / Vacuum Conveyor Discharge',
      'Quick Tool-Less Changeover',
      'Safety Door Switches & Relays'
    ],
    assemblies: [
      {
        title: 'High-Capacity Hopper',
        text: 'Constructed with S.S. 304 contact surfaces to buffer bulk bottle loads with automated low-level alerts for operators.'
      },
      {
        title: 'Orientation Unit',
        text: 'Continuous pneumatic orientation handles round, oval, square, triangular, and pocket-pack bottles cleanly.'
      },
      {
        title: 'Changeover & Integration',
        text: 'Pre-stored HMI recipes paired with micro-adjustable side guides enable rapid SKU switches across full bottling lines.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Machine Dimensions (L×W×H)', '3094mm × 1215mm × 1622mm'],
      ['Bottle Shapes', 'All Shapes'],
      ['Bottle Diameter (Range)', '20mm – 90mm'],
      ['Bottle Height (Range)', '20mm – 270mm'],
      ['Bottle Volume', '15ml – 1L'],
      ['Machine Speed', '100 BPM – 340 BPM (up to 350 BPM)*'],
      ['Hopper Capacity', '23 Cu. Ft.'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '4 HP | 3 kW'],
      ['Air Pressure', '2 Bar'],
      ['Machine Weight', '800 kg'],
      ['Noise Level', '80 dB']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Delta (Optional: Schneider / Allen-Bradley)'],
      ['Pneumatics', 'SMC (Optional: Festo)'],
      ['Motors', 'Hindustan'],
      ['Gearboxes', 'Bonfiglioli'],
      ['Sensors', 'Baumer (Optional: Sick)'],
      ['Cables', 'Polycab'],
      ['Switchgears', 'Siemens / L&T']
    ],
    sampleProjects: [
      { title: 'UNS-1200 Tailored Solutions Brochure', url: '/docs/UNS-1200-Tailored-Solutions.pdf' },
      { title: 'UNS-1200 with Air Conveyor', url: '/docs/UNS-1200-Air-Conveyor.pdf' },
      { title: 'UNS-1200 with Secondary Orientor', url: '/docs/UNS-1200-Secondary-Orientor.pdf' }
    ],
    applications: [
      { name: 'Nihar Oil 500ml', img: '/assets/products/nihar-oil.png' },
      { name: 'Royal Challenge Hipster', img: '/assets/products/hipster.jpg' },
      { name: 'Dabur Gulabari', img: '/assets/products/dabur-gulabari.jpg' }
    ],
    brochure: '/docs/UNS-1200-Tailored-Solutions.pdf'
  },
  {
    id: 'uns-1200-airjet',
    model: 'UNS-1200 AIRJET',
    name: 'UNS-1200 with Inverted Ionized Airjet Cleaning',
    category: 'bottle-unscramblers',
    categoryLabel: 'Linear Bottle Un-Scrambler',
    tagline: 'Integrated bottle unscrambling with inverted ionized airjet rinsing & vacuum dust extraction',
    speedBadge: 'Up to 300–340 BPM',
    rangeBadge: '15ml – 1L',
    youtubeId: 'QBIxYt_8vhE',
    image: '/assets/machines/uns-1200.webp',
    layoutImage: '/assets/layouts/uns-1200.jpg',
    gallery: [
      { src: '/assets/machines/uns-1200.webp', label: 'UNS-1200 Integrated Unit', isPhoto: false },
      { src: '/assets/factory/bottles-conveyor.jpg', label: 'Clean Bottle Outfeed', isPhoto: true },
      { src: '/assets/factory/plc-panel.jpg', label: 'PLC Control Cabinet', isPhoto: true }
    ],
    description:
      'Combines our flagship UNS-1200 Linear Bottle Un-Scrambler with an inline Inverted Ionized Airjet Bottle Cleaning system. Bottles are oriented upright, inverted cleanly to dislodge static-bound dust particles using ionized compressed air, vacuum-extracted, and returned upright directly to your filling line in a single compact footprint.',
    features: [
      'Integrated Un-Scrambling + Airjet Cleaning',
      'Static-Neutralizing Ionized Air Nozzles',
      'Inverted Cleaning with Vacuum Extraction',
      'Zero Water Usage (Dry Air Cleaning)',
      'Ideal for Pharma, Personal Care & FMCG',
      'All Contact Parts in S.S. 304',
      'PLC Controlled with 7" Colour HMI',
      'Quick Tool-Less SKU Changeover'
    ],
    assemblies: [
      {
        title: 'UNS-1200 Un-Scrambler Module',
        text: 'High-speed continuous bottle orientation with 23 cu. ft. S.S. 304 hopper and scratch-free transfer.'
      },
      {
        title: 'Ionized Airjet Cleaning Head',
        text: 'Ionizing nozzles neutralize static charges inside inverted bottles while high-velocity dry air dislodges dust and particulates.'
      },
      {
        title: 'Vacuum Exhaust & Collection',
        text: 'Dedicated suction removes dislodged debris cleanly before returning pristine containers upright onto the filler conveyor.'
      }
    ],
    specs: [
      ['Configuration', 'UNS-1200 + Inverted Ionized Airjet Cleaner'],
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Bottle Volume', '15ml – 1L (base UNS-1200 range)'],
      ['Cleaning Method', 'Ionized Dry Airjet + Vacuum Extraction'],
      ['Orientation Speed', 'Confirmed after bottle sample evaluation*'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Safety Features', 'Interlocked Doors, Pressure Gauges, Safety Relays']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Delta (Optional: Schneider / Allen-Bradley)'],
      ['Pneumatics & Ionizer', 'SMC / Festo / Reputed Ionizing Unit'],
      ['Motors & Gearboxes', 'Hindustan / Bonfiglioli'],
      ['Sensors & Switchgears', 'Baumer (Sick) / Siemens / L&T']
    ],
    sampleProjects: [
      { title: 'UNS-1200 Tailored Solutions Brochure', url: '/docs/UNS-1200-Tailored-Solutions.pdf' },
      { title: 'Linear Bottle Un-Scrambler Brochure', url: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf' }
    ],
    applications: [
      { name: 'Dabur Gulabari', img: '/assets/products/dabur-gulabari.jpg' },
      { name: 'Nihar Oil', img: '/assets/products/nihar-oil.png' }
    ],
    brochure: '/docs/UNS-1200-Tailored-Solutions.pdf'
  },
  {
    id: 'uns-1500',
    model: 'UNS-1500',
    name: 'Heavy-Duty Bottle Un-Scrambler UNS-1500',
    category: 'bottle-unscramblers',
    categoryLabel: 'Linear Bottle Un-Scrambler',
    tagline: 'Heavy-duty orientation for 500ml to 5L jerry cans & lube bottles',
    speedBadge: '60–180 BPM',
    rangeBadge: '500ml – 5L',
    youtubeId: '7c97lJyUJVY',
    localVideo: '/assets/video/uns-1500-demo.mp4',
    videoPoster: '/assets/factory/bottles-line-3.jpg',
    image: '/assets/machines/uns-1500.webp',
    layoutImage: '/assets/layouts/uns-1500.jpg',
    gallery: [
      { src: '/assets/machines/uns-1500.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/factory/wiring-cabinet.jpg', label: 'Control Wiring', isPhoto: true },
      { src: '/assets/factory/bottles-line-3.jpg', label: 'Conveyor Handling', isPhoto: true }
    ],
    description:
      'Purpose-built heavy-duty Linear Bottle Un-Scrambler engineered for large-volume containers and jerry cans from 500ml up to 5L (heights up to 280–290mm). Ideal for automotive oil, lubricants, home care, and industrial FMCG plants requiring high uptime and optional secondary vision orientation.',
    features: [
      'Massive 32 Cu. Ft. Bulk Hopper',
      'Handles Jerry Cans Up to 5L',
      'Servo Motor & Drive Integration',
      'Optional Baumer Vision Secondary Orientor',
      'Heavy-Duty S.S. 304 Construction',
      'Auto Rejection for Toppled Cans',
      'Overload & Double Earthing Protection',
      'Seamless Accumulation Conveyor Sync'
    ],
    assemblies: [
      {
        title: 'Heavy-Duty Elevator & Hopper',
        text: 'Reinforced 32 cu. ft. hopper and wide cleated elevator handle bulky 1L–5L automotive and lubricant cans continuously.'
      },
      {
        title: 'Integrated Secondary Orientation',
        text: 'Compatible with servo + camera orientors to rotate asymmetrical off-centre neck lubricant bottles precisely 180°.'
      },
      {
        title: 'Robust Control Architecture',
        text: 'Built around Schneider / Delta PLC & servo drives with Polycab cabling and Siemens/L&T switchgear.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Machine Dimensions (L×W×H)', '5875mm × 2400mm × 1850mm'],
      ['Bottle Shapes', 'Round | Rectangular | Square | Jerry Cans'],
      ['Bottle Diameter (Range)', '60mm – 75mm | 225mm × 80mm'],
      ['Bottle Height (Range)', '120mm – 280mm (up to 290mm)'],
      ['Bottle Volume', '500ml – 5L'],
      ['Machine Speed', '60 BPM – 180 BPM*'],
      ['Hopper Capacity', '32 Cu. Ft.'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '8 HP | 6 kW'],
      ['Air Pressure', '3 Bar'],
      ['Machine Weight', '1500 kg'],
      ['Noise Level', '85 dB']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Schneider (Optional: Delta)'],
      ['Servo Motor & Drive', 'Schneider (Optional: Delta)'],
      ['Vision Camera (Optional)', 'Baumer / Reputed Make'],
      ['Pneumatics', 'SMC (Optional: Festo)'],
      ['Motors', 'Hindustan'],
      ['Gearboxes', 'Bonfiglioli'],
      ['Sensors', 'Baumer (Optional: Sick)'],
      ['Cables', 'Polycab'],
      ['Switchgears', 'Siemens / L&T']
    ],
    sampleProjects: [
      { title: 'UNS-1500 Tailored Solutions Brochure', url: '/docs/UNS-1500-Tailored-Solutions.pdf' },
      { title: 'UNS-1500 with Accumulation Conveyor', url: '/docs/UNS-1500-Accumulation-Conveyor.pdf' }
    ],
    applications: [],
    brochure: '/docs/UNS-1500-Tailored-Solutions.pdf'
  },
  {
    id: 'unj-300',
    model: 'UNJ-300',
    name: 'Special Purpose Jar Un-Scrambler UNJ-300',
    category: 'jar-unscrambler',
    categoryLabel: 'Jar Un-Scrambler',
    tagline: 'Specialized rotary unscrambler for jars with diameter > height',
    speedBadge: '100–320 BPM',
    rangeBadge: '10g – 50g Jars',
    youtubeId: '_DtHaexjhXg',
    image: '/assets/factory/unj-300-real.jpg',
    layoutImage: '/assets/layouts/unj-300.jpg',
    gallery: [
      { src: '/assets/factory/unj-300-real.jpg', label: 'Factory View', isPhoto: true },
      { src: '/assets/factory/sorter-disc.jpg', label: 'Rotary Feeding', isPhoto: true },
      { src: '/assets/machines/unj-300.webp', label: '3D CAD Render', isPhoto: false }
    ],
    description:
      'UNJ-300 is a special-purpose unscrambler crafted specifically for small cosmetic jars, cups, and wide-mouth containers where diameter exceeds height. A precision-engineered mechanical chute orients containers upright onto a rotary turntable feeding directly into your filling line at up to 320 BPM.',
    features: [
      'Designed for Diameter > Height Jars',
      'Precision Mechanical Orientation Chute',
      'Integrated Rotary Outfeed Turntable',
      'Low Air Requirement (1 Bar)',
      '15 Cu. Ft. Storage Hopper',
      'All Contact Parts in S.S. 304',
      'PLC Controlled with Safety Interlocks',
      'Smooth Upstream Line Integration'
    ],
    assemblies: [
      {
        title: 'Rotary Re-Feeder Bowl',
        text: 'Containers drawn from the supply hopper are single-filed gently around a precision-machined rotary bowl.'
      },
      {
        title: 'Adjustable Slide Chute',
        text: 'Mechanical orientation chute flips inverted jars smoothly without scuffing delicate cosmetic finishes.'
      },
      {
        title: 'Exit Turntable',
        text: 'Delivers upright jars continuously onto the take-away conveyor synchronized with your downstream filler.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Bottle / Jar Shapes', 'Round Wide-Mouth Jars & Cups'],
      ['Jar Diameter', '40mm – 75mm'],
      ['Jar Height', '20mm – 65mm'],
      ['Jar Volume', '10g – 50g'],
      ['Machine Speed', '100 BPM – 320 BPM*'],
      ['Hopper Capacity', '15 Cu. Ft.'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '3 HP | 2.25 kW'],
      ['Air Pressure', '1 Bar'],
      ['Machine Weight', '500 kg'],
      ['Noise Level', '85 dB']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Delta (Optional: Schneider / AB)'],
      ['Pneumatics', 'SMC (Optional: Festo)'],
      ['Motors', 'Hindustan'],
      ['Gearboxes', 'Bonfiglioli'],
      ['Sensors', 'Baumer (Optional: Sick)'],
      ['Switchgears', 'Siemens / L&T']
    ],
    sampleProjects: [{ title: 'Linear Bottle & Jar Unscrambler Brochure', url: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf' }],
    applications: [],
    brochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf'
  },

  // ===================== ROTARY BOTTLE UNSCRAMBLER =====================
  {
    id: 'rotary-unscrambler',
    model: 'ROTARY',
    name: 'Rotary Bottle Un-Scrambler',
    category: 'rotary-bottle-unscrambler',
    categoryLabel: 'Rotary Bottle Un-Scrambler',
    tagline: 'Custom-built rotary disc & starwheel unscrambling for high-speed bottling lines',
    speedBadge: 'Custom Output',
    rangeBadge: 'Custom Sizes',
    youtubeId: null,
    localVideo: '/assets/video/fagu-showcase.mp4',
    videoPoster: '/assets/factory/sorter-disc.jpg',
    image: '/assets/factory/sorter-disc.jpg',
    layoutImage: null,
    gallery: [
      { src: '/assets/factory/rotary-bottles-real.jpg', label: 'Rotary Sorter In Action', isPhoto: true },
      { src: '/assets/factory/sorter-disc.jpg', label: 'Rotary Sorter Disc', isPhoto: true },
      { src: '/assets/factory/golden-bottles-feed.jpg', label: 'Golden Bottle Feed Line', isPhoto: true },
      { src: '/assets/factory/bottles-conveyor.jpg', label: 'Inline Outfeed Transfer', isPhoto: true }
    ],
    description:
      'UMT’s Rotary Bottle Un-Scrambler is custom-engineered for unstable containers, special shapes, and high-speed bottling plants requiring rotary disc sorting and starwheel transfer. Share your physical bottle samples with our Vasai East engineering team for speed confirmation, custom CAD layout, and quotation.',
    features: [
      'Custom Rotary Disc & Starwheel Design',
      'Handles Unstable & Specialty Bottles',
      'All Contact Parts in S.S. 304',
      'Scratch-Free Container Transfer',
      'PLC Controlled with 7" Colour HMI',
      'Optional Camera Secondary Orientation',
      'Interlocked Guard Doors & Relays',
      'Air / Vacuum / Slat Conveyor Sync'
    ],
    assemblies: [
      {
        title: 'Rotary Sorting Disc',
        text: 'Low-friction rotary disc gently aligns bulk bottles around the perimeter using precision guides and compressed air jets.'
      },
      {
        title: 'Infeed Screw & Starwheel',
        text: 'Positive container control stabilizes delicate or tall bottles during high-speed transfer onto discharge conveyors.'
      },
      {
        title: 'Custom Controls Panel',
        text: 'Integrated electrical cabinet with PLC, VFD speed tuning, and safety interlocks tailored to your plant layout.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Bottle Shapes', 'Round, Oval, Square & Custom Profiles'],
      ['Container Range', 'Custom-engineered per sample evaluation'],
      ['Machine Speed', 'Confirmed after bottle sample testing*'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Discharge Options', 'Air Conveyor, Vacuum Conveyor, Slat Conveyor, Starwheel'],
      ['Orientation Options', 'Pneumatic / Optional Vision-Based Camera']
    ],
    electricalSpecs: [
      ['PLC, HMI, VFD', 'Delta / Schneider / Allen-Bradley'],
      ['Pneumatics', 'SMC / Festo'],
      ['Motors', 'Hindustan'],
      ['Gearboxes', 'Bonfiglioli'],
      ['Sensors', 'Baumer / Sick'],
      ['Switchgears', 'Siemens / L&T']
    ],
    sampleProjects: [{ title: 'Bottle Un-Scrambler Series Brochure', url: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf' }],
    applications: [],
    brochure: '/docs/Linear-Bottle-Unscrambler-Brochure.pdf'
  },

  // ===================== STRING FOLDING =====================
  {
    id: 'fz-240-1',
    model: 'FZ-240-1',
    name: 'String Folding Machine FZ-240-1',
    category: 'string-folding',
    categoryLabel: 'String Folding Solution',
    tagline: 'Compact servo roller Z-folding machine up to 240 PPM',
    speedBadge: 'Up to 240 PPM',
    rangeBadge: '10g – 30g Sachets',
    youtubeId: '83E_PoHIr4M',
    localVideo: '/assets/video/fz-240-demo.mp4',
    videoPoster: '/assets/factory/fz-240-live.png',
    image: '/assets/machines/fz-240-1.webp',
    layoutImage: '/assets/layouts/fz-240-1.jpg',
    gallery: [
      { src: '/assets/machines/fz-240-1.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/factory/fz-240-live.png', label: 'Machine In Action', isPhoto: true },
      { src: '/assets/products/sachet-formats.png', label: 'Sachet Formats', isPhoto: false }
    ],
    description:
      'FZ-240-1 uses synchronized silicone-molded rollers and conveyors driven by precision servos and sensors to fold incoming sachet strings into crisp Z-fold matrixes at up to 240 PPM. Compact, low-power, and oil-free (zero air needed for folding), it pairs seamlessly with an optional alternate 180° collation unit.',
    features: [
      'Servo-Roller Folding Up to 240 PPM',
      'No Air Pressure Required (Folder Unit)',
      'Auto Rejection for Wrong String Length',
      'Multiple Matrix Recipes (4×3, 5×2, Custom)',
      'Optional Alternate 180° Collation Unit',
      'Low Power Draw (2 HP)',
      'Rigid Powder-Coated / S.S. 304 Frame',
      'Low Noise Level (75 dB)'
    ],
    assemblies: [
      {
        title: 'Folding Station',
        text: 'Twin silicone-rubber pulling rollers synchronize with the servo Z-fold conveyor to create exact folds without tearing.'
      },
      {
        title: 'Rejection Station',
        text: 'Retro-reflective sensors verify exact string length and eject oversized or incomplete strings automatically.'
      },
      {
        title: 'Optional Collation Unit',
        text: 'Stacks folded strings in 3 (1 inverted) or 5 (2 inverted) formats ready for effortless CLD carton packing.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Machine Dimensions (L×W×H)', '2571mm × 1329mm × 1916mm'],
      ['Sachet Weight', '10g – 30g'],
      ['Sachet Width', '50mm – 100mm'],
      ['Sachet Thickness', '5mm – 20mm'],
      ['Maximum Matrix Height', 'Up to 45mm'],
      ['String Length', 'Up to 1300mm (Customizable)'],
      ['Folding Formats', '4×3, 5×2 (Customizable)'],
      ['Machine Speed', 'Up to 240 PPM'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '2 HP (Collator: +1.5 HP)'],
      ['Air Pressure', 'Nil (Collator: 2 CFM)'],
      ['Machine Weight', '500 kg (Collator: 300 kg)'],
      ['Noise Level', '75 dB']
    ],
    electricalSpecs: [
      ['Control System', 'PLC + 7" Colour Touch Screen HMI'],
      ['Servo Drives', 'High-Precision Synchronized Servo System'],
      ['Detection Sensors', 'Dual Retro-Reflective Length Sensors'],
      ['Safety Features', 'Overload Protection, Interlocked Guard Doors']
    ],
    sampleProjects: [{ title: 'String Folding Solutions Brochure', url: '/docs/String-Folding-Solutions-Brochure.pdf' }],
    applications: [],
    brochure: '/docs/String-Folding-Solutions-Brochure.pdf'
  },
  {
    id: 'fz-330-1',
    model: 'FZ-330-1',
    name: 'String Folding Machine FZ-330-1',
    category: 'string-folding',
    categoryLabel: 'String Folding Solution',
    tagline: 'High-speed robotic servo-arm Z-folding & collation up to 330 PPM',
    speedBadge: 'Up to 330 PPM',
    rangeBadge: '10g – 100g Sachets',
    youtubeId: 'BR2fC5_b_hg',
    localVideo: '/assets/video/fz-330-demo.mp4',
    videoPoster: '/assets/factory/fz-330-live.png',
    image: '/assets/machines/fz-330-1.webp',
    layoutImage: '/assets/layouts/fz-330-1.jpg',
    gallery: [
      { src: '/assets/machines/fz-330-1.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/factory/fz-330-live.png', label: 'Live Run View 1', isPhoto: true },
      { src: '/assets/factory/fz-330-live-2.png', label: 'Live Run View 2', isPhoto: true },
      { src: '/assets/machines/sfm-330-assembly.jpg', label: 'Assembly Detail', isPhoto: true }
    ],
    description:
      'FZ-330-1 mimics a human arm motion using dual top-and-bottom holding conveyors mounted on a high-speed servo reciprocating arm. Handling heavier sachets (10g–100g) and extra-long strings up to 2400mm at 330 PPM, it is built for India’s fastest FMCG, cosmetic, and spice lines.',
    features: [
      'Servo-Arm Folding Up to 330 PPM',
      'Extra-Long Strings Up to 2400mm',
      'Supports Heavy Sachets (10g – 100g)',
      'Formats: 3×4, 4×3, 5×2, 5×5 & Custom',
      'Integrated Height-Adjustable In-Feed',
      'Auto Faulty String Length Rejection',
      'Optional Alternate 180° Collator',
      'Industry 4.0 Ready (Optional)'
    ],
    assemblies: [
      {
        title: 'Reciprocating Servo Arm',
        text: 'Dual gripping conveyors cradle the string and fold it smoothly like a skilled operator at speeds up to 330 PPM.'
      },
      {
        title: 'Curved In-Feed Conveyor',
        text: 'Height-adjustable transfer mates cleanly with upstream flow-wrap or VFFS machine outfeeds.'
      },
      {
        title: 'String Collator Module',
        text: 'Gripper-and-cylinder stacker delivers alternate 180° turned stacks for compact, stable CLD loading.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304 / M.S. (Powder Coated)'],
      ['Sachet Weight', '10g – 100g'],
      ['Sachet Width', '50mm – 100mm'],
      ['Sachet Thickness', '5mm – 20mm'],
      ['Maximum Matrix Height', 'Up to 60mm'],
      ['String Length', 'Up to 2400mm (Customizable)'],
      ['Folding Formats', '3×4, 4×3, 5×2, 5×5 (Customizable)'],
      ['Machine Speed', 'Up to 330 PPM'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '2.5 HP (Collator: +1.5 HP)'],
      ['Air Pressure', 'Nil (Collator: 2 CFM)'],
      ['Machine Weight', '600 kg (Collator: 300 kg)'],
      ['Noise Level', '75 dB']
    ],
    electricalSpecs: [
      ['Control System', 'PLC + 7" Colour Touch Screen HMI'],
      ['Servo Arm Drive', 'High-Dynamic Synchronized Servo System'],
      ['Detection Sensors', 'Dual Retro-Reflective Length Sensors'],
      ['Safety Features', 'Interlocked Guarding, Overload Protection, Emergency Stop']
    ],
    sampleProjects: [{ title: 'String Folding Solutions Brochure', url: '/docs/String-Folding-Solutions-Brochure.pdf' }],
    applications: [],
    brochure: '/docs/String-Folding-Solutions-Brochure.pdf'
  },

  // ===================== SOAP BILLETING =====================
  {
    id: 'sbm-2',
    model: 'SBM-2',
    name: '2-Lane Soap Billeting Machine SBM-2',
    category: 'soap-billeting',
    categoryLabel: 'Soap Billeting Solution',
    tagline: '2-lane flying shear cutter for glycerine soaps up to 170 TPM',
    speedBadge: 'Up to 170 TPM',
    rangeBadge: '2 Parallel Lanes',
    youtubeId: '42oIoBKFWQ8',
    image: '/assets/factory/sbm-real-belt.png',
    layoutImage: '/assets/layouts/sbm-3.jpg',
    gallery: [
      { src: '/assets/factory/sbm-real-belt.png', label: 'Factory Photo', isPhoto: true },
      { src: '/assets/factory/sbm-real-sensor.png', label: 'Cutting Sensor', isPhoto: true },
      { src: '/assets/machines/sbm.png', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/machines/sbm-assembly.jpg', label: 'Assembly View', isPhoto: false }
    ],
    description:
      'SBM-2 is a compact 2-lane linear billeting machine tailored for transparent and glycerine soap bars emerging from schist coolers. Servo-driven flying shear blades cut uniform billets up to 170 TPM while remaining electrically interlocked with the in-line stamping machine.',
    features: [
      '2-Lane Simultaneous Cutting Operation',
      'Servo Flying Shear Mechanism',
      'Thickness Tolerance ±0.3 mm',
      'No-Soap No-Cut Protection',
      'Timing Pulley Operated Conveyor',
      'Cam-Based Cleat Protection',
      'Zero Compressed Air Required',
      'Interlocked with In-Line Stamper'
    ],
    assemblies: [
      {
        title: 'Flying Shear Cutting Station',
        text: 'Schneider Lexium 32 servo vertical drive cuts clean 90° soap tablets within 10 microns of the belt surface.'
      },
      {
        title: 'Positional Indicator Changeover',
        text: 'No change parts required for similar-shaped bars — simply dial conveyor width using mounted positional indicators.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304'],
      ['Servo Control', 'Motion Controller (Schneider Lexium 32)'],
      ['Soap Shapes', 'Round / Square / Oval / Special Shaped'],
      ['Machine Speed', 'Up to 170 TPM*'],
      ['Conveyor Capacity', 'Up to 2 Bars at a Time'],
      ['Thickness Tolerance', '±0.3 mm'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '2.5 HP | 1.875 kW'],
      ['Air Pressure', 'Nil'],
      ['Machine Weight', '600 kg'],
      ['Noise Level', 'Approx. 85 dB']
    ],
    electricalSpecs: [
      ['Servo System', 'Schneider Lexium 32'],
      ['Electricals & Controls', 'Festo / Motion Controller + 7" Colour HMI'],
      ['Safety Features', '360° Guarding, Double Earthing, 24V DC Switches, Panel LOTO E-Stop']
    ],
    sampleProjects: [{ title: 'Soap Billeting Brochure', url: '/docs/Soap-Billeting-Brochure.pdf' }],
    applications: [
      { name: 'Transparent Blue', img: '/assets/products/soap-blue.png' },
      { name: 'Transparent Green', img: '/assets/products/soap-green.png' },
      { name: 'Transparent Amber', img: '/assets/products/soap-orange.png' }
    ],
    brochure: '/docs/Soap-Billeting-Brochure.pdf'
  },
  {
    id: 'sbm-3',
    model: 'SBM-3',
    name: '3-Lane Soap Billeting Machine SBM-3',
    category: 'soap-billeting',
    categoryLabel: 'Soap Billeting Solution',
    tagline: '3-lane flying shear cutter delivering up to 255 TPM',
    speedBadge: 'Up to 255 TPM',
    rangeBadge: '3 Parallel Lanes',
    youtubeId: '42oIoBKFWQ8',
    image: '/assets/factory/sbm-real-lanes.png',
    layoutImage: '/assets/layouts/sbm-3.jpg',
    gallery: [
      { src: '/assets/factory/sbm-real-lanes.png', label: 'Multi-Lane Factory Photo', isPhoto: true },
      { src: '/assets/factory/sbm-real-sensor.png', label: 'Cutting Sensor', isPhoto: true },
      { src: '/assets/machines/sbm.png', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/machines/sbm-assembly.jpg', label: 'Cutting Station', isPhoto: false }
    ],
    description:
      'SBM-3 accommodates three glycerine soap bars simultaneously on precision timing-pulley tracks, delivering up to 255 TPM depending on tablet thickness. Features multiple HMI recipes, zero air consumption, and full safety interlocks with downstream stamping.',
    features: [
      '3-Lane Simultaneous Cutting Operation',
      'Servo Flying Shear Mechanism',
      'No-Soap No-Cut Sensor Logic',
      'Multiple Recipe Selection',
      'Cam-Based Cleat Protection',
      'Compact S.S. 304 Construction',
      'UL / CE Compliant (Optional)',
      'Industry 4.0 Ready (Optional)'
    ],
    assemblies: [
      {
        title: '3-Lane Master Conveyor',
        text: 'Synchronized timing belts maintain consistent spacing and crisp 90° edges across all three soap tracks.'
      },
      {
        title: 'Inspection Transfer Conveyor',
        text: 'Gentle transfer conveyor feeds cut billets cleanly forward for sampled weighing and inline stamping.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304'],
      ['Servo Control', 'Motion Controller (Schneider Lexium 32)'],
      ['Soap Shapes', 'Round / Square / Oval / Special Shaped'],
      ['Machine Speed', 'Up to 255 TPM*'],
      ['Conveyor Capacity', 'Up to 3 Bars at a Time'],
      ['Thickness Tolerance', '±0.3 mm'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '3 HP | 2.25 kW'],
      ['Air Pressure', 'Nil'],
      ['Machine Weight', '800 kg'],
      ['Noise Level', 'Approx. 85 dB']
    ],
    electricalSpecs: [
      ['Servo System', 'Schneider Lexium 32'],
      ['Electricals & Controls', 'Festo / Motion Controller + 7" Colour HMI'],
      ['Safety Features', '360° Guarding, Double Earthing, 24V DC Switches, Panel LOTO E-Stop']
    ],
    sampleProjects: [{ title: 'Soap Billeting Brochure', url: '/docs/Soap-Billeting-Brochure.pdf' }],
    applications: [
      { name: 'Transparent Blue', img: '/assets/products/soap-blue.png' },
      { name: 'Transparent Green', img: '/assets/products/soap-green.png' },
      { name: 'Transparent Amber', img: '/assets/products/soap-orange.png' }
    ],
    brochure: '/docs/Soap-Billeting-Brochure.pdf'
  },
  {
    id: 'sbm-4',
    model: 'SBM-4',
    name: '4-Lane Soap Billeting Machine SBM-4',
    category: 'soap-billeting',
    categoryLabel: 'Soap Billeting Solution',
    tagline: '4-lane high-output billeting system up to 340–350 TPM',
    speedBadge: 'Up to 340 TPM',
    rangeBadge: '4 Parallel Lanes',
    youtubeId: '42oIoBKFWQ8',
    image: '/assets/machines/sbm.png',
    layoutImage: '/assets/layouts/sbm-4.jpg',
    gallery: [
      { src: '/assets/machines/sbm.png', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/machines/sbm-assembly.jpg', label: 'Assembly View', isPhoto: true }
    ],
    description:
      'Engineered for high-volume transparent soap plants, SBM-4 cuts four bars simultaneously using synchronized flying shear servo drives at steady outputs up to 340–350 TPM. Rapid recipe switching lets operators adjust tablet thickness effortlessly via the 7" colour HMI.',
    features: [
      '4-Lane High-Speed Cutting',
      'Flying Shear Servo Precision (±0.3 mm)',
      'Zero Air Consumption',
      'Minimal Changeover Time',
      'Overload & Belt Safety Protection',
      'No-Soap No-Cut Feature',
      '360° Guarding & Double Earthing',
      'Stamper Interlock Ready'
    ],
    assemblies: [
      {
        title: '4-Track Timing Belt System',
        text: 'Rigidly framed four-lane bed holds four soap bars aligned precisely under the flying shear carriage.'
      },
      {
        title: 'Servo Vertical Shear',
        text: 'Precision blades operate within 10 microns of belt surface for clean, defect-free transparent soap billets.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304'],
      ['Servo Control', 'Motion Controller (Schneider Lexium 32)'],
      ['Soap Shapes', 'Round / Square / Oval / Special Shaped'],
      ['Machine Speed', 'Up to 340–350 TPM*'],
      ['Conveyor Capacity', 'Up to 4 Bars at a Time'],
      ['Thickness Tolerance', '±0.3 mm'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '3.5 HP | 2.625 kW'],
      ['Air Pressure', 'Nil'],
      ['Machine Weight', '1000 kg'],
      ['Noise Level', 'Approx. 85 dB']
    ],
    electricalSpecs: [
      ['Servo System', 'Schneider Lexium 32'],
      ['Electricals & Controls', 'Festo / Motion Controller + 7" Colour HMI'],
      ['Safety Features', '360° Guarding, Double Earthing, 24V DC Switches, Panel LOTO E-Stop']
    ],
    sampleProjects: [{ title: 'Soap Billeting Brochure', url: '/docs/Soap-Billeting-Brochure.pdf' }],
    applications: [
      { name: 'Transparent Blue', img: '/assets/products/soap-blue.png' },
      { name: 'Transparent Green', img: '/assets/products/soap-green.png' },
      { name: 'Transparent Amber', img: '/assets/products/soap-orange.png' }
    ],
    brochure: '/docs/Soap-Billeting-Brochure.pdf'
  },
  {
    id: 'sbm-6',
    model: 'SBM-6',
    name: '6-Lane Soap Billeting Machine SBM-6',
    category: 'soap-billeting',
    categoryLabel: 'Soap Billeting Solution',
    tagline: 'Flagship 6-lane flying shear powerhouse up to 510 TPM',
    speedBadge: 'Up to 510 TPM',
    rangeBadge: '6 Parallel Lanes',
    youtubeId: '42oIoBKFWQ8',
    image: '/assets/machines/sbm.png',
    layoutImage: '/assets/layouts/sbm-4.jpg',
    gallery: [
      { src: '/assets/machines/sbm.png', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/machines/sbm-assembly.jpg', label: 'Assembly View', isPhoto: true }
    ],
    description:
      'UMT’s highest-capacity Soap Billeting Machine processes six simultaneous soap bars at speeds reaching 510 TPM. Built for multinational personal care facilities demanding uninterrupted throughput, pinpoint thickness accuracy, and operator-safe enclosed design.',
    features: [
      '6-Lane Ultra-High-Speed Cutting (510 TPM)',
      'Heavy-Duty S.S. 304 Chassis (1300 kg)',
      'Schneider Motion Controller System',
      'No-Soap No-Cut Protection',
      'Minimal Tool-Less Changeover',
      'Zero Compressed Air Needed',
      'UL / CE & Industry 4.0 Ready',
      'Direct In-Line Stamper Sync'
    ],
    assemblies: [
      {
        title: '6-Lane High-Output Bed',
        text: 'Reinforced timing-pulley conveyors maintain rock-solid tracking across six parallel soap bars.'
      },
      {
        title: 'Motion Control Core',
        text: 'Synchronized multi-axis flying shear keeps blade velocity matched to bar speed for immaculate cuts at 510 TPM.'
      }
    ],
    specs: [
      ['M.O.C.', 'S.S. 304'],
      ['Servo Control', 'Motion Controller (Schneider Lexium 32)'],
      ['Soap Shapes', 'Round / Square / Oval / Special Shaped'],
      ['Machine Speed', 'Up to 510 TPM*'],
      ['Conveyor Capacity', 'Up to 6 Bars at a Time'],
      ['Thickness Tolerance', '±0.3 mm'],
      ['Power Source', '440V | 50 Hz | 3 Phase'],
      ['Power Consumption', '4 HP | 3 kW'],
      ['Air Pressure', 'Nil'],
      ['Machine Weight', '1300 kg'],
      ['Noise Level', 'Approx. 85 dB']
    ],
    electricalSpecs: [
      ['Servo System', 'Schneider Lexium 32'],
      ['Electricals & Controls', 'Festo / Motion Controller + 7" Colour HMI'],
      ['Safety Features', '360° Guarding, Double Earthing, 24V DC Switches, Panel LOTO E-Stop']
    ],
    sampleProjects: [{ title: 'Soap Billeting Brochure', url: '/docs/Soap-Billeting-Brochure.pdf' }],
    applications: [
      { name: 'Transparent Blue', img: '/assets/products/soap-blue.png' },
      { name: 'Transparent Green', img: '/assets/products/soap-green.png' },
      { name: 'Transparent Amber', img: '/assets/products/soap-orange.png' }
    ],
    brochure: '/docs/Soap-Billeting-Brochure.pdf'
  },

  // ===================== VISION BASED ORIENTATION =====================
  {
    id: 'sor-1',
    model: 'SOR-1',
    name: 'Vision Based Orientation Machine SOR-1',
    category: 'vision-orientation',
    categoryLabel: 'Vision Based Orientation Solution',
    tagline: 'Compact camera-guided orientation for low-volume bottles',
    speedBadge: 'Up to 250 BPM',
    rangeBadge: 'Low-Volume Bottles',
    youtubeId: 'oKRBLTARVGI',
    image: '/assets/machines/sor-1.webp',
    layoutImage: null,
    gallery: [
      { src: '/assets/machines/sor-1.webp', label: '3D CAD Render', isPhoto: false },
      { src: '/assets/factory/sor-1-live.png', label: 'Live Factory View', isPhoto: true },
      { src: '/assets/factory/sor-1-live-2.png', label: 'Orientation Closeup', isPhoto: true }
    ],
    description:
      'SOR-1 is a compact vision-based bottle orientation machine developed for low-volume pharmaceutical, cosmetic, and FMCG bottles. Its standalone electrical panel and micro-adjustable servo belts allow fast installation even in tight production lines while verifying orientation live on an Industrial PC.',
    features: [
      'Industrial Vision Camera Detection',
      'Display on Industrial PC',
      'Servo-Controlled 180° Orientation',
      'Multiple Recipes Stored in Camera',
      'Compact Standalone Panel',
      '7" Colour Touch Screen HMI',
      'Micro-Adjustable Side Conveyors',
      'Industry 4.0 Compliant'
    ],
    assemblies: [
      {
        title: 'Vision Detection Head',
        text: 'High-speed camera inspects each passing container in milliseconds against the active recipe stored in the IPC.'
      },
      {
        title: 'Servo Rotation Module',
        text: 'Synchronized gripping belts spin misoriented containers cleanly by 180° with zero scuffing.'
      }
    ],
    specs: [
      ['Application Range', 'Low-Volume Bottles (15ml upwards)'],
      ['Control System', 'PLC + 7" Colour Touch Screen HMI'],
      ['Detection Technology', 'Industrial Vision Camera + IPC Display'],
      ['Orientation Drive', 'Servo-Controlled Continuous Rotation'],
      ['Recipes', 'Multiple Bottle Recipes Stored in Camera'],
      ['Conveyors', 'Micro-Adjustable Side Belts'],
      ['Electrical Panel', 'Standalone Integrated Panel'],
      ['Safety Features', 'Door Switches, Safety Relays, Pressure Gauges']
    ],
    electricalSpecs: [
      ['Vision System', 'Industrial Camera + Industrial PC Display'],
      ['PLC & HMI', 'Industrial PLC with 7" Colour Touch Screen'],
      ['Motion Drive', 'Servo Controlled Orientation'],
      ['Connectivity', 'Industry 4.0 Compliant']
    ],
    sampleProjects: [{ title: 'PackMach 2024 Full Company Profile', url: '/docs/UMT-Company-Profile-2024.pdf' }],
    applications: [],
    brochure: '/docs/UMT-Company-Profile-2024.pdf'
  },
  {
    id: 'sor-2',
    model: 'SOR-2',
    name: 'Vision Based Orientation Machine SOR-2',
    category: 'vision-orientation',
    categoryLabel: 'Vision Based Orientation Solution',
    tagline: 'Medium-to-high volume vision orientation for automotive oil & FMCG',
    speedBadge: 'High-Speed Line',
    rangeBadge: 'Medium–High Volume',
    youtubeId: '2xrenoQGP_s',
    image: '/assets/machines/sor-2.jpg',
    layoutImage: null,
    gallery: [
      { src: '/assets/machines/sor-2.jpg', label: 'Orientation Detail', isPhoto: false },
      { src: '/assets/factory/sor-1-live-2.png', label: 'Belt Mechanism', isPhoto: true }
    ],
    description:
      'SOR-2 handles medium-to-high volume containers including asymmetrical motor oil bottles and off-centre neck jerry cans up to 5L. Combining camera vision inspection with heavy-duty servo side belts, SOR-2 guarantees every bottle faces the right direction before filling, capping, or labelling.',
    features: [
      'Built for Medium & High-Volume Bottles',
      'Ideal for Automotive Oil & Off-Centre Necks',
      'Industrial Vision Camera + IPC Display',
      'Multiple Stored SKU Recipes',
      'Servo-Driven Precise Rotation',
      'Compact Footprint & Standalone Panel',
      'PLC Controlled with 7" HMI',
      'Industry 4.0 Compliant'
    ],
    assemblies: [
      {
        title: 'Dual Servo Side-Belt Module',
        text: 'Heavy-duty adjustable side belts securely grip larger lubricant bottles and rotate asymmetrical necks reliably.'
      },
      {
        title: 'Recipe-Driven Vision Control',
        text: 'Operators switch bottle orientations instantly via Industrial PC camera recipes without mechanical downtime.'
      }
    ],
    specs: [
      ['Application Range', 'Medium to High-Volume Bottles (up to 5L)'],
      ['Primary Industries', 'Automotive Oil, Lubricants, FMCG, Home Care'],
      ['Control System', 'PLC + 7" Colour Touch Screen HMI'],
      ['Detection Technology', 'Industrial Vision Camera + IPC Display'],
      ['Orientation Drive', 'Servo-Controlled 180° Re-Orientation'],
      ['Electrical Panel', 'Compact Standalone Panel'],
      ['Safety Features', 'Door Switches, Safety Switches, Pressure Gauges, Relays']
    ],
    electricalSpecs: [
      ['Vision System', 'Industrial Camera + Industrial PC Display'],
      ['PLC & HMI', 'Industrial PLC with 7" Colour Touch Screen'],
      ['Motion Drive', 'Heavy-Duty Servo Controlled Orientation'],
      ['Connectivity', 'Industry 4.0 Compliant']
    ],
    sampleProjects: [{ title: 'PackMach 2024 Full Company Profile', url: '/docs/UMT-Company-Profile-2024.pdf' }],
    applications: [],
    brochure: '/docs/UMT-Company-Profile-2024.pdf'
  }
];

export const CONVEYORS = [
  {
    id: 'air-conveyor',
    name: 'Air Conveyor',
    description:
      'Air conveyors are used for transporting bottles from point "A" to point "B" using a set of air blowers. The air blowers connected to the conveyor supply continuous air which transports the bottle quickly while being held by its collar. These conveyors are generally used in mass-production bottle-filling plants where they are connected to an Un-Scrambler and/or an In-Line blowing machine.',
    variants: ['Linear', 'Y Section', 'U Section'],
    image: '/assets/conveyors/air-conveyor.jpg',
    extraLayouts: [
      { label: 'Air Conveyor CAD', src: '/assets/layouts/air-conveyor.jpg' },
      { label: 'Y-Section Layout', src: '/assets/layouts/air-y-section.jpg' },
      { label: 'U-Section Layout', src: '/assets/layouts/air-u-section.jpg' }
    ],
    isCad: false,
    isCutout: false
  },
  {
    id: 'vacuum-conveyor',
    name: 'Vacuum Conveyor',
    description:
      "FAGU's Vacuum conveyors are designed to transport lightweight bottles and materials from one point to the other using a specially designed enclosed frame. A series of centrifugal blowers placed at regular intervals generate suction force across the perforated belts, creating negative pressure on the bottom section of materials traveling on the belt for extra stability — preventing lighter-weight containers from easily toppling during transfer.",
    variants: ['Linear', 'Twin', 'Customized'],
    image: '/assets/conveyors/vacuum-conveyor.jpg',
    extraLayouts: [{ label: 'Vacuum Conveyor Model', src: '/assets/layouts/vacuum-conveyor.jpg' }],
    isCad: false,
    isCutout: false
  },
  {
    id: 'roller-conveyor',
    name: 'Roller Conveyor',
    description:
      "Roller conveyors are simply a series of rollers supported within a frame where objects can be moved either manually, by gravity, or by power. FAGU's Roller Conveyors are designed specially to transport materials without any hassle for short or long distances. These conveyors are among the simplest available and can be installed without any hassle.",
    variants: ['Linear', 'Bend', 'Traffic Management', 'Customized'],
    image: '/assets/conveyors/roller-conveyor-real.jpg',
    extraLayouts: [
      { label: 'Roller Conveyor 4MTR', src: '/assets/layouts/roller-conveyor.jpg' },
      { label: "90° Bend", src: '/assets/layouts/roller-90.jpg' }
    ],
    isCad: false,
    isCutout: false
  },
  {
    id: 'slat-conveyor',
    name: 'Slat Conveyor',
    description:
      'Slat conveyors consist of endless chains driven by electric motors operating through reduction gears and sprockets, with attached spaced slats to carry objects that would damage a belt because of sharp edges or heavy weights. These conveyors are generally used in industries where the speed is lower and multiple workstations sit along the conveyor.',
    variants: ['Linear', '90° Bend', 'Customized'],
    image: '/assets/conveyors/slat-conveyor.jpg',
    extraLayouts: [],
    isCad: false,
    isCutout: false
  },
  {
    id: 'belt-conveyor',
    name: 'Belt Conveyor',
    description:
      'Belt conveyors are installed in most production facilities for their simple design. They use a set of rollers to transfer materials from one point to another smoothly without any human interference.',
    variants: ['Linear', 'Twin Conveyors', 'Customized'],
    image: '/assets/conveyors/belt-conveyor-real.jpg',
    extraLayouts: [],
    isCad: false,
    isCutout: false
  }
];

export const SERVICES = [
  {
    id: 'maintenance',
    title: 'Maintenance Support',
    icon: 'wrench',
    description:
      'Proactive preventive maintenance schedules designed to boost line productivity, minimize unplanned downtime, and extend the operational lifespan of your equipment.'
  },
  {
    id: 'production',
    title: 'Production Support',
    icon: 'headset',
    description:
      'Responsive post-installation troubleshooting, technical assistance, and line optimization advice to ensure your team hits every production target smoothly.'
  },
  {
    id: 'consultancy',
    title: 'Consultancy Services',
    icon: 'compass',
    description:
      'From strategy and bottle-stability audits to complete turnkey line layout design, our 35+ years of expertise help reduce costs and streamline operations.'
  },
  {
    id: 'inspection',
    title: 'Inspection Services',
    icon: 'search',
    description:
      'Comprehensive mechanical, pneumatic, and electrical health inspections identifying potential wear points before they interrupt your production runs.'
  },
  {
    id: 'retrofits',
    title: 'Retrofits & Upgrades',
    icon: 'cpu',
    description:
      'Modernize legacy lines by upgrading outdated control panels, PLCs, servo drives, vision cameras, and safety interlocks to contemporary Industry 4.0 standards.'
  },
  {
    id: 'spares',
    title: 'Genuine Spare Parts',
    icon: 'package',
    description:
      'Fast dispatch of original change parts, belts, sensors, pneumatic kits, and blades to keep your machinery performing at peak efficiency.'
  }
];

export const getMachineById = (id) => MACHINES.find((m) => m.id === id);
export const getCategoryById = (id) => CATEGORIES.find((c) => c.id === id);
export const getMachinesByCategory = (catId) => MACHINES.filter((m) => m.category === catId);
