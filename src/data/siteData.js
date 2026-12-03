export const HOW_IT_WORKS_STEPS = [
  {
    id: '01',
    pill: 'ANALYZE',
    title: 'DETAILED ROOF & LOAD ANALYSIS',
    description:
      'We analyze your roof data via satellites to construct an accurate 3d solar model.',
    sideNote:
      'Analyzing architecture and roof angles to develop your custom power system.',
    image: '/images/configurator-villa.jpg',
  },
  {
    id: '02',
    pill: 'DESIGN',
    title: 'TAILORED ARCHITECTURE',
    description:
      'Engineering smart grids with optimal placement and advanced battery storage for maximum ROI.',
    sideNote:
      'Structuring Tier 1 inverter topology and hybrid storage capacity around peak loads.',
    image: '/images/bg-solar.jpg',
  },
  {
    id: '03',
    pill: 'INSTALL',
    title: 'TURNKEY DEPLOYMENT',
    description:
      'Certified engineers mount, wire, and commission your solar infrastructure with zero operational downtime.',
    sideNote:
      'Rapid on-site mechanical mounting, DC/AC protection, and smart telemetry setup.',
    image: '/images/brands-huawei-house.jpg',
  },
  {
    id: '04',
    pill: 'OPTIMIZE',
    title: 'AUTONOMOUS MONITORING',
    description:
      'Continuous AI-assisted load balancing and remote diagnostics keep your energy asset at peak efficiency.',
    sideNote:
      '24/7 grid telemetry, seasonal yield tuning, and proactive maintenance alerts.',
    image: '/images/hero-solar.jpg',
  },
]

export const CONFIGURATOR_STEPS = [
  {
    step: '01',
    label: 'Goal',
    prompt: 'SELECT THE PRIMARY OBJECTIVE OF YOUR FUTURE SOLAR ASSET.',
    key: 'goal',
    options: [
      {
        id: 'consumption',
        title: 'CONSUMPTION',
        subtitle: 'Own commercial autonomy.',
        multiplier: 1.0,
      },
      {
        id: 'monetization',
        title: 'MONETIZATION',
        subtitle: 'Grid energy distribution.',
        multiplier: 1.25,
      },
    ],
  },
  {
    step: '02',
    label: 'Property',
    prompt: 'CHOOSE YOUR PROPERTY TYPE FOR INFRASTRUCTURE SIZING.',
    key: 'property',
    options: [
      {
        id: 'residential',
        title: 'PRIVATE RESIDENCE',
        subtitle: 'Villas, townhouses & private estates.',
        basePrice: 4200,
      },
      {
        id: 'commercial',
        title: 'COMMERCIAL FACILITY',
        subtitle: 'Offices, warehouses & retail hubs.',
        basePrice: 9800,
      },
    ],
  },
  {
    step: '03',
    label: 'Roof',
    prompt: 'SPECIFY YOUR ROOF ARCHITECTURE & MOUNTING SURFACE.',
    key: 'roof',
    options: [
      {
        id: 'flat',
        title: 'FLAT CONCRETE ROOF',
        subtitle: 'Ballasted aerodynamic tilt frames.',
        roofFactor: 1.0,
      },
      {
        id: 'pitched',
        title: 'PITCHED / METAL ROOF',
        subtitle: 'Flush rail-mounted Tier 1 array.',
        roofFactor: 0.95,
      },
    ],
  },
  {
    step: '04',
    label: 'Consumption',
    prompt: 'ESTIMATE YOUR MONTHLY ELECTRICITY CONSUMPTION.',
    key: 'consumption',
    options: [
      {
        id: 'standard',
        title: 'UP TO 800 KWH / MO',
        subtitle: 'Ideal for 5–8 kW hybrid systems.',
        kw: 6,
      },
      {
        id: 'high',
        title: '1,500+ KWH / MO',
        subtitle: 'Ideal for 12–30 kW commercial arrays.',
        kw: 15,
      },
    ],
  },
  {
    step: '05',
    label: 'Details',
    prompt: 'SELECT BATTERY BACKUP & SMART AUTOMATION LEVEL.',
    key: 'storage',
    options: [
      {
        id: 'single',
        title: 'SINGLE BATTERY BANK',
        subtitle: 'Essential night-time & outage backup.',
        storageCost: 1400,
      },
      {
        id: 'double',
        title: 'DUAL SMART STORAGE',
        subtitle: 'Full autonomy with automatic load shifting.',
        storageCost: 3200,
      },
    ],
  },
  {
    step: '06',
    label: 'Estimate',
    prompt: 'YOUR TAILORED SOLAR INFRASTRUCTURE ESTIMATE IS READY.',
    key: 'estimate',
    options: [],
  },
]

export const SYSTEM_CATEGORIES = [
  { id: 'residential', label: 'RESIDENTIAL' },
  { id: 'commercial', label: 'COMMERCIAL' },
  { id: 'backup', label: 'BACKUP SYSTEMS' },
]

export const SYSTEMS_CATALOG = {
  residential: [
    {
      id: 'aero-base',
      name: 'AERO BASE',
      price: 'From $4,200',
      specs: 'Panels / Single Battery / Installation',
      image: '/images/product-aero-base.jpg',
    },
    {
      id: 'aero-smart',
      name: 'AERO SMART',
      price: 'From $7,800',
      specs: 'Panels / Battery / Smart Tech',
      image: '/images/product-aero-smart.jpg',
    },
    {
      id: 'aero-pro',
      name: 'AERO PRO',
      price: 'From $11,500',
      specs: 'Panels / Double Battery / Warranty',
      image: '/images/product-aero-pro.jpg',
    },
  ],
  commercial: [
    {
      id: 'aero-grid-30',
      name: 'AERO GRID 30',
      price: 'From $18,900',
      specs: '30kW Array / 3-Phase Inverter / SCADA',
      image: '/images/product-aero-smart.jpg',
    },
    {
      id: 'aero-enterprise-50',
      name: 'AERO ENTERPRISE 50',
      price: 'From $31,400',
      specs: '50kW Array / Dual Storage / Grid Sync',
      image: '/images/product-aero-pro.jpg',
    },
    {
      id: 'aero-industrial-100',
      name: 'AERO INDUSTRIAL 100',
      price: 'From $58,000',
      specs: '100kW Turnkey / Telemetry / 25-Yr Warranty',
      image: '/images/product-aero-base.jpg',
    },
  ],
  backup: [
    {
      id: 'aero-vault-5',
      name: 'AERO VAULT 5',
      price: 'From $3,100',
      specs: '5kWh LiFePO4 / Instant UPS Switch',
      image: '/images/product-aero-base.jpg',
    },
    {
      id: 'aero-vault-10',
      name: 'AERO VAULT 10',
      price: 'From $5,900',
      specs: '10kWh Modular / Smart App Control',
      image: '/images/product-aero-smart.jpg',
    },
    {
      id: 'aero-vault-20',
      name: 'AERO VAULT 20',
      price: 'From $9,800',
      specs: '20kWh Commercial / Parallel Ready',
      image: '/images/product-aero-pro.jpg',
    },
  ],
}

export const GLOBAL_BRANDS = [
  {
    id: 'longi',
    name: 'LONGI SOLAR',
    project: 'AERO INFRASTRUCTURE / PROJECT 01',
    location: 'LOCATION: BUCHA, KYIV REGION',
    efficiency: 'EST. EFFICIENCY: 95.4%',
    image: '/images/configurator-villa.jpg',
  },
  {
    id: 'jinko',
    name: 'JINKO SOLAR',
    project: 'AERO INFRASTRUCTURE / PROJECT 02',
    location: 'LOCATION: IRPIN, KYIV REGION',
    efficiency: 'EST. EFFICIENCY: 95.8%',
    image: 'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'huawei',
    name: 'HUAWEI',
    project: 'AERO INFRASTRUCTURE / PROJECT 04',
    location: 'LOCATION: KOZYN, KYIV REGION',
    efficiency: 'EST. EFFICIENCY: 96.2%',
    image: '/images/brands-huawei-house.jpg',
  },
  {
    id: 'fronius',
    name: 'FRONIUS',
    project: 'AERO INFRASTRUCTURE / PROJECT 06',
    location: 'LOCATION: LVIV TECH PARK',
    efficiency: 'EST. EFFICIENCY: 96.7%',
    image: '/images/bg-solar.jpg',
  },
  {
    id: 'deye',
    name: 'DEYE',
    project: 'AERO INFRASTRUCTURE / PROJECT 09',
    location: 'LOCATION: VYSHHOROD, KYIV REGION',
    efficiency: 'EST. EFFICIENCY: 95.9%',
    image: 'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=1400&q=80',
  },
]

export const CLIENT_STORIES = [
  {
    id: 1,
    image: '/images/brands-huawei-house.jpg',
    quote:
      'Our monthly electricity bill dropped to zero. The automation system manages loads perfectly, even on cloudy days.',
    author: 'MARK Z., RESIDENTIAL OBJECT, KOZYN',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=900&q=80',
    quote:
      'We needed complete energy independence for our office infrastructure. The system switches to batteries during outages without a single glitch.',
    author: 'HELEN M., TECH ENTERPRISE, KYIV',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=900&q=80',
    quote:
      'The investment is paying off even faster than we initially calculated. Outstanding engineering quality and post-warranty support.',
    author: 'DAVID L., PRIVATE HOUSE, HORENYCHI',
  },
  {
    id: 4,
    image: '/images/bg-solar.jpg',
    quote:
      'The transition to solar was seamless. Aero Solar handled all municipal permissions and grid connection, allowing our business to stay 100% operational during setup.',
    author: 'ALEXANDER B., LOGISTICS HUB, INDUSTRIAL ZONE',
  },
  {
    id: 5,
    image: '/images/configurator-villa.jpg',
    quote:
      'We chose a hybrid system for maximum winter resilience. Even during heavy snowstorms, the smart inverter balances the load perfectly between batteries and the grid.',
    author: 'SOPHIA K., ECO TOWNHOUSE, VYSHHOROD',
  },
  {
    id: 6,
    image: '/images/hero-solar.jpg',
    quote:
      'Unmatched post-warranty support. When we needed to expand our panel array a year later, the engineering team updated the entire infrastructure in just two days.',
    author: 'ROBERT M., PRIVATE VILLA, PLYUTY',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'HOW DOES THE SYSTEM PERFORM DURING WINTER OR CLOUDY DAYS?',
    a: 'Even on cloudy or snowy days, tier 1 panels absorb diffuse light, generating up to 20-25% of their capacity, and hybrid systems balance the load.',
  },
  {
    q: 'WHAT IS THE ACTUAL LIFESPAN OF THE PANELS AND INVERTERS?',
    a: 'Tier 1 monocrystalline panels are rated for 25–30 years of linear power output, while smart hybrid inverters and LiFePO4 battery banks operate reliably for 12–15+ years.',
  },
  {
    q: 'DO YOU ASSIST WITH THE "GREEN TARIFF" AND LEGAL DOCUMENTATION?',
    a: 'Yes. Our legal and engineering department handles grid interconnection applications, net-metering/green tariff registration, and technical compliance end-to-end.',
  },
  {
    q: 'WHAT DOES THE OFFICIAL TIER 1 WARRANTY COVER?',
    a: 'It covers full hardware replacement, 10+ years of workmanship and installation warranty, and 25-year performance output guarantees directly backed by manufacturers.',
  },
  {
    q: 'HOW LONG DOES THE FULL ON-SITE ENGINEERING INSTALLATION TAKE?',
    a: 'Residential installations are typically completed in 2 to 4 days. Commercial rooftop deployments take 1 to 3 weeks depending on array capacity and transformer integration.',
  },
  {
    q: 'CAN WE EXPAND THE PANEL ARRAY AND BATTERY CAPACITY LATER?',
    a: 'All Aero Solar systems are designed with modular DC/AC bus architecture, allowing you to add extra battery banks or solar strings without replacing your core inverter.',
  },
  {
    q: 'HOW DO YOU INTEGRATE BACKUP SYSTEMS WITH SMART HOME TECHNOLOGIES?',
    a: 'Our inverters expose real-time telemetry via mobile apps and Modbus/MQTT APIs, enabling automated load shedding for HVAC, EV chargers, and heat pumps.',
  },
  {
    q: 'WHAT IS YOUR APPROACH TO ECO-FRIENDLY POWER GRID AUTOMATION?',
    a: 'We prioritize peak-shaving algorithms, zero-export safety relays when required, and recyclable LiFePO4 storage chemistry to maximize clean self-consumption.',
  },
]
