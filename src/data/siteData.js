export const SITE_INFO = {
  brandFirst: 'RASHID',
  brandSecond: 'SOLAR',
  owner: 'Muhammad Rashid',
  phoneDisplay: '+92 300 8868819',
  whatsapp: '923008868819',
  email: 'Muhammad.Rashid@gmail.com',
  address: 'Musharaf Colony, Hawks Bay Road, Mauripur, Karachi',
  easypaisa: '03008868819',
  meezanBank: '99840112278250',
}

export const HOW_IT_WORKS_STEPS = [
  {
    id: '01',
    pill: 'INSPECT',
    title: 'ROOF & LOAD ASSESSMENT',
    description:
      'Muhammad Rashid inspects your roof orientation, shade, and appliance load to size the exact solar system.',
    sideNote:
      'Analyzing roof angles, wiring, and daily K-Electric usage for your custom system.',
    image: '/images/configurator-villa.jpg',
  },
  {
    id: '02',
    pill: 'DESIGN',
    title: 'HYBRID & BACKUP ARCHITECTURE',
    description:
      'Pairing Tier 1 monocrystalline panels with smart hybrid inverters and battery banks for uninterrupted power.',
    sideNote:
      'Structuring Tier 1 inverter topology and battery capacity around fans, fridges, and ACs.',
    image: '/images/bg-solar.jpg',
  },
  {
    id: '03',
    pill: 'INSTALL',
    title: 'SAME-DAY KARACHI DEPLOYMENT',
    description:
      'Heavy-duty galvanized structures, DC/AC breakers, and clean installation with zero hassle.',
    sideNote:
      'Fast on-site mounting, earthing, and inverter commissioning across Mauripur & Karachi.',
    image: '/images/brands-huawei-house.jpg',
  },
  {
    id: '04',
    pill: 'CARE',
    title: 'PANEL WASH, AC & FRIDGE SERVICE',
    description:
      'Coastal dust panel washing, inverter PCB repair, split AC gas refilling, and refrigerator diagnostics.',
    sideNote:
      'Complete ongoing maintenance for solar arrays, air conditioners, and deep freezers.',
    image: '/images/hero-solar.jpg',
  },
]

export const CONFIGURATOR_STEPS = [
  {
    step: '01',
    label: 'Goal',
    prompt: 'SELECT THE PRIMARY OBJECTIVE OF YOUR SOLAR OR COOLING SETUP.',
    key: 'goal',
    options: [
      {
        id: 'consumption',
        title: 'HOME AUTONOMY',
        subtitle: 'Cut K-Electric bills & beat load-shedding.',
      },
      {
        id: 'monetization',
        title: 'SHOP & COMMERCIAL',
        subtitle: 'Heavy daytime load & net-metering savings.',
      },
    ],
  },
  {
    step: '02',
    label: 'Property',
    prompt: 'CHOOSE YOUR PROPERTY TYPE IN KARACHI.',
    key: 'property',
    options: [
      {
        id: 'residential',
        title: 'HOUSE / PORTION',
        subtitle: 'Residential homes, flats & bungalows.',
      },
      {
        id: 'commercial',
        title: 'SHOP / WAREHOUSE',
        subtitle: 'Commercial shops, offices & workshops.',
      },
    ],
  },
  {
    step: '03',
    label: 'Roof',
    prompt: 'SPECIFY YOUR ROOF SURFACE & MOUNTING STRUCTURE.',
    key: 'roof',
    options: [
      {
        id: 'flat',
        title: 'FLAT CONCRETE ROOF',
        subtitle: 'Heavy-duty L2 / elevated galvanized frame.',
      },
      {
        id: 'pitched',
        title: 'SHED / METAL ROOF',
        subtitle: 'Flush rail-mounted coastal-grade array.',
      },
    ],
  },
  {
    step: '04',
    label: 'Load',
    prompt: 'SELECT YOUR TARGET APPLIANCE & AC LOAD.',
    key: 'consumption',
    options: [
      {
        id: 'standard',
        title: 'FANS, LIGHTS & FRIDGE (3–5 KW)',
        subtitle: 'Ideal for daily essentials + 1 inverter AC.',
      },
      {
        id: 'high',
        title: 'MULTI-AC & MOTOR (8–15 KW)',
        subtitle: 'Full home or commercial cooling + water pump.',
      },
    ],
  },
  {
    step: '05',
    label: 'Backup',
    prompt: 'CHOOSE YOUR BATTERY BACKUP CAPACITY.',
    key: 'storage',
    options: [
      {
        id: 'single',
        title: 'TUBULAR / SINGLE LITHIUM',
        subtitle: 'Reliable night-time backup for fans & lights.',
      },
      {
        id: 'double',
        title: 'DUAL LITHIUM STORAGE',
        subtitle: 'Extended backup for ACs & freezers.',
      },
    ],
  },
  {
    step: '06',
    label: 'Estimate',
    prompt: 'YOUR TAILORED RASHID SOLAR ESTIMATE IS READY.',
    key: 'estimate',
    options: [],
  },
]

export const SYSTEM_CATEGORIES = [
  { id: 'residential', label: 'SOLAR PACKAGES' },
  { id: 'commercial', label: 'AC & COOLING' },
  { id: 'backup', label: 'INVERTER & BACKUP' },
]

export const SYSTEMS_CATALOG = {
  residential: [
    {
      id: 'rashid-3kw',
      name: 'RASHID 3KW BASE',
      price: 'From Rs. 285,000',
      specs: 'Tier-1 Panels / Hybrid Inverter / Installation',
      image: '/images/product-aero-base.jpg',
    },
    {
      id: 'rashid-5kw',
      name: 'RASHID 5KW SMART',
      price: 'From Rs. 495,000',
      specs: '5kW Array / 1.5 Ton AC Ready / Battery',
      image: '/images/product-aero-smart.jpg',
    },
    {
      id: 'rashid-10kw',
      name: 'RASHID 10KW PRO',
      price: 'From Rs. 890,000',
      specs: 'Net-Metering / Dual Storage / Full Warranty',
      image: '/images/product-aero-pro.jpg',
    },
  ],
  commercial: [
    {
      id: 'ac-master-wash',
      name: 'AC MASTER SERVICE',
      price: 'From Rs. 2,500',
      specs: 'Pressure Wash / Coil Clean / Drain Flush',
      image: '/images/bg-ac.jpg',
    },
    {
      id: 'ac-gas-refill',
      name: 'AC GAS & PCB REPAIR',
      price: 'From Rs. 5,500',
      specs: 'R22 / R410A / R32 Gas & Kit Diagnostics',
      image: '/images/bg-ac.jpg',
    },
    {
      id: 'fridge-freezer-care',
      name: 'FRIDGE & FREEZER CARE',
      price: 'From Rs. 3,000',
      specs: 'Compressor Swap / Gas Charging / Thermostat',
      image: '/images/bg-fridge.jpg',
    },
  ],
  backup: [
    {
      id: 'inverter-repair',
      name: 'INVERTER REPAIR',
      price: 'Inspection at Doorstep',
      specs: 'Fault Diagnosis / Board & MPPT Repair',
      image: '/images/product-aero-base.jpg',
    },
    {
      id: 'panel-wash',
      name: 'SOLAR PANEL WASH',
      price: 'Coastal Dust Care',
      specs: 'Soft-Brush Wash / MC4 & Wiring Check',
      image: '/images/product-aero-smart.jpg',
    },
    {
      id: 'lithium-upgrade',
      name: 'BATTERY & UPS SETUP',
      price: 'Custom Sizing',
      specs: 'LiFePO4 & Tubular Bank / Load Balancing',
      image: '/images/product-aero-pro.jpg',
    },
  ],
}

export const GLOBAL_BRANDS = [
  {
    id: 'longi',
    name: 'LONGI SOLAR',
    project: 'RASHID SOLAR / PROJECT 01',
    location: 'LOCATION: MAURIPUR, KARACHI',
    efficiency: 'EST. EFFICIENCY: 95.4%',
    image: '/images/configurator-villa.jpg',
  },
  {
    id: 'jinko',
    name: 'JINKO SOLAR',
    project: 'RASHID SOLAR / PROJECT 02',
    location: 'LOCATION: HAWKS BAY ROAD, KARACHI',
    efficiency: 'EST. EFFICIENCY: 95.8%',
    image: 'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'huawei',
    name: 'HUAWEI',
    project: 'RASHID SOLAR / PROJECT 04',
    location: 'LOCATION: KEAMARI, KARACHI',
    efficiency: 'EST. EFFICIENCY: 96.2%',
    image: '/images/brands-huawei-house.jpg',
  },
  {
    id: 'fronius',
    name: 'FRONIUS',
    project: 'RASHID SOLAR / PROJECT 06',
    location: 'LOCATION: BALDIA TOWN, KARACHI',
    efficiency: 'EST. EFFICIENCY: 96.7%',
    image: '/images/bg-solar.jpg',
  },
  {
    id: 'deye',
    name: 'DEYE',
    project: 'RASHID SOLAR / PROJECT 09',
    location: 'LOCATION: DHA & CLIFTON, KARACHI',
    efficiency: 'EST. EFFICIENCY: 95.9%',
    image: 'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=1400&q=80',
  },
]

export const CLIENT_STORIES = [
  {
    id: 1,
    image: '/images/brands-huawei-house.jpg',
    quote:
      'Rashid bhai installed our 5kW hybrid system cleanly in two days. Our K-Electric bill dropped drastically even with the AC running.',
    author: 'TARIQ MAHMOOD, MAURIPUR, KARACHI',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=900&q=80',
    quote:
      'Same-day visit in Keamari for our 1.5 Ton inverter AC. Proper pressure wash and R410A gas refill — cooling is like brand new.',
    author: 'SALMAN KHAN, KEAMARI, KARACHI',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=900&q=80',
    quote:
      'Our deep freezer stopped cooling during summer. Muhammad Rashid diagnosed the thermostat and relay right at our doorstep.',
    author: 'IMRAN QURESHI, HAWKS BAY ROAD',
  },
  {
    id: 4,
    image: '/images/bg-solar.jpg',
    quote:
      'Honest pricing with zero hidden charges. Our shop inverter and solar wiring were repaired the same afternoon.',
    author: 'BILAL AHMED, BALDIA TOWN, KARACHI',
  },
  {
    id: 5,
    image: '/images/configurator-villa.jpg',
    quote:
      'Coastal dust was cutting our solar output. After Rashid Solar washed and checked our MC4 connectors, generation jumped back up.',
    author: 'KAMRAN SIDDIQUI, SITE AREA, KARACHI',
  },
  {
    id: 6,
    image: '/images/hero-solar.jpg',
    quote:
      'Reliable workmanship and direct communication on WhatsApp. Easily our go-to team for solar, AC, and fridge work.',
    author: 'FAISAL RAZA, MUSHARAF COLONY',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'WHICH AREAS OF KARACHI DO YOU COVER?',
    a: 'We are based in Musharaf Colony, Hawks Bay Road, Mauripur, and provide same-day doorstep visits across Mauripur, Keamari, Baldia Town, SITE, Lyari, Clifton, DHA, and central Karachi.',
  },
  {
    q: 'WHAT SOLAR & INVERTER SERVICES DO YOU PROVIDE?',
    a: 'Complete turnkey solar installations (3kW–15kW+), hybrid & solar inverter repair, MPPT/board troubleshooting, heavy-duty galvanized structure mounting, and coastal dust panel washing.',
  },
  {
    q: 'DO YOU ALSO REPAIR SPLIT ACs AND REFRIGERATORS?',
    a: 'Yes. Muhammad Rashid handles split, inverter & window AC master servicing, R22/R410A/R32 gas charging, kit repair, plus refrigerator and deep freezer compressor & PCB repair.',
  },
  {
    q: 'HOW CAN I PAY FOR INSPECTIONS OR INSTALLATIONS?',
    a: 'You can pay via cash, Easypaisa (03008868819), or Meezan Bank IBFT (Account: 99840112278250, Title: Muhammad Rashid) and share your receipt on WhatsApp.',
  },
  {
    q: 'HOW LONG DOES A HOME SOLAR INSTALLATION TAKE?',
    a: 'Most 3kW to 10kW residential installations are completed in 1 to 3 days with full DC/AC breaker protection and earthing.',
  },
  {
    q: 'CAN WE EXPAND OUR SOLAR PANELS OR BATTERIES LATER?',
    a: 'Yes. We size your inverter and wiring cleanly so you can add more Tier-1 solar panels or upgrade to lithium battery backup anytime.',
  },
  {
    q: 'HOW DO I GET AN EXACT QUOTE FOR MY HOME OR SHOP?',
    a: 'Use the Solar Cost Configurator above or tap "Book a call" / "Contact an Expert" to send your requirements directly to +92 300 8868819 on WhatsApp.',
  },
  {
    q: 'DO YOU OFFER PANEL WASHING FOR COASTAL DUST?',
    a: 'Yes. Mauripur and coastal Karachi dust significantly reduces solar yield. We provide safe soft-brush panel washing and connector checks.',
  },
]
