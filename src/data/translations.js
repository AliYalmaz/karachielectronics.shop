export const TRANSLATIONS = {
  en: {
    pageTitle: 'RASHID SOLAR — Solar, AC & Cooling Solutions in Karachi',
    langToggle: 'اردو',
    langToggleAria: 'Switch to Urdu',
    brand: {
      first: 'RASHID',
      second: 'SOLAR',
      owner: 'Muhammad Rashid',
      address: 'Musharaf Colony, Hawks Bay Road, Mauripur, Karachi',
    },
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      solutions: 'SOLUTIONS',
      projects: 'PROJECTS',
      contact: 'CONTACT',
      bookCall: 'Book a call',
    },
    hero: {
      expNum: '10+',
      expLabel: 'Years of hands-on experience',
      titleLine1: 'SOLAR SOLUTIONS',
      titleLine2: 'FOR HOMES AND',
      titleLine3: 'SHOPS IN KARACHI',
      desc: 'Complete solar installation, hybrid inverter repair, panel washing, AC servicing, and refrigerator care — personally supervised by Muhammad Rashid in Mauripur, Karachi.',
      cta: 'Explore Solutions',
      statNum: '-90%',
      statCopy: 'Cut monthly K-Electric bills with smart hybrid solar.',
      statBtn: 'Explore Now',
    },
    about: {
      eyebrow: 'ABOUT THE OWNER',
      headingLine1: 'MEET MUHAMMAD RASHID —',
      headingLine2: 'YOUR TRUSTED TECH EXPERT',
      badgeName: 'Muhammad Rashid',
      badgeRole: 'Founder & Lead Technician — Rashid Solar',
      lead: 'With over 10 years of hands-on field experience in Mauripur and across Karachi, Muhammad Rashid personally leads every solar installation, inverter repair, and cooling service.',
      body: 'From designing reliable hybrid solar systems that beat K-Electric load-shedding to diagnosing complex inverter PCBs, washing coastal dust off solar panels, and servicing split ACs and deep freezers — Rashid Solar delivers honest pricing, clean workmanship, and same-day support.',
      stat1Num: '10+',
      stat1Label: 'Years Experience',
      stat2Num: '500+',
      stat2Label: 'Systems & Repairs',
      stat3Num: 'Same Day',
      stat3Label: 'Karachi Service',
      cta: 'Chat with Muhammad Rashid',
    },
    how: {
      eyebrow: 'HOW IT WORKS',
      headingLine1: 'FROM SUNSHINE TO',
      headingLine2: 'ENERGY INDEPENDENCE',
      sub: 'Direct rooftop inspection, Tier-1 solar architecture, and same-day AC & refrigerator service across Mauripur and Karachi.',
      steps: [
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
      ],
      metrics: [
        { val: '3.2 Yrs', label: 'Average Karachi solar system payback period.' },
        { val: '25+ Yrs', label: 'Tier-1 solar panel performance lifespan.' },
        { val: 'Same-Day', label: 'Doorstep visits across Mauripur & Karachi.' },
      ],
      teamHeadingLine1: 'SERVING MAURIPUR & KARACHI',
      teamHeadingLine2: 'DIRECT WORK BY MUHAMMAD RASHID.',
      teamDesc:
        'No middleman markups. Every solar installation, inverter repair, AC service, and refrigerator check is handled with honest pricing and practical experience.',
      meetBtn: 'MEET RASHID',
      expertsCount: 'KARACHI DOORSTEP TEAM',
      expertsSub: 'Ready to assist you today',
    },
    configurator: {
      eyebrow: 'SOLAR COST CONFIGURATOR',
      nextBtn: 'Next Step',
      sendBtn: 'Send Estimate on WhatsApp →',
      recLabel: 'RECOMMENDED RASHID SOLAR PACKAGE',
      recNote:
        'Estimated turnkey setup with Tier-1 solar panels, hybrid inverter, battery backup, galvanized structure & installation in Karachi.',
      overlayLabel: 'RASHID SOLAR COST CONFIGURATOR & LOAD PLANNER',
      currency: 'Rs.',
      kwUnit: 'kW',
      steps: [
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
      ],
    },
    solutions: {
      eyebrow: 'SOLUTIONS',
      subtitleLine1: 'SOLAR, AC &',
      subtitleLine2: 'REFRIGERATION',
      note: 'Turnkey solar packages, inverter diagnostics, split AC gas & master servicing, and refrigerator repair across Mauripur & Karachi.',
      title: 'READY-TO-DEPLOY SYSTEMS.',
      categories: [
        { id: 'residential', label: 'SOLAR PACKAGES' },
        { id: 'commercial', label: 'AC & COOLING' },
        { id: 'backup', label: 'INVERTER & BACKUP' },
      ],
      catalog: {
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
      },
    },
    brands: {
      eyebrow: 'GLOBAL BRANDS',
      headingLine1: 'ONLY TIER 1 CERTIFIED',
      headingLine2: 'INFRASTRUCTURE',
      viewDetails: 'VIEW DETAILS →',
      items: [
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
          image:
            'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=1400&q=80',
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
          image:
            'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=1400&q=80',
        },
      ],
    },
    stories: {
      eyebrow: 'CLIENT STORIES',
      allProjects: 'ALL PROJECTS →',
      items: [
        {
          id: 1,
          image: '/images/brands-huawei-house.jpg',
          quote:
            'Rashid bhai installed our 5kW hybrid system cleanly in two days. Our K-Electric bill dropped drastically even with the AC running.',
          author: 'TARIQ MAHMOOD, MAURIPUR, KARACHI',
        },
        {
          id: 2,
          image:
            'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=900&q=80',
          quote:
            'Same-day visit in Keamari for our 1.5 Ton inverter AC. Proper pressure wash and R410A gas refill — cooling is like brand new.',
          author: 'SALMAN KHAN, KEAMARI, KARACHI',
        },
        {
          id: 3,
          image:
            'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=900&q=80',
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
      ],
    },
    faq: {
      title: 'FAQ',
      ctaTitle: 'STILL HAVE QUESTIONS?',
      ctaCopy:
        'Message Muhammad Rashid directly for a quick roof estimate, inverter check, AC service, or refrigerator repair in Karachi.',
      ctaBtn: 'CONTACT ON WHATSAPP →',
      items: [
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
      ],
    },
    footer: {
      mission:
        'RASHID SOLAR DESIGNS AND INSTALLS TURNKEY SOLAR SYSTEMS, INVERTERS, AC SERVICES & REFRIGERATOR REPAIRS ACROSS MAURIPUR AND KARACHI.',
      pagesTitle: 'PAGES',
      connectTitle: 'CONNECT',
      whatsapp: 'WHATSAPP',
      callDirect: 'CALL DIRECT',
      emailGmail: 'EMAIL GMAIL',
      estimator: 'ESTIMATOR',
      solutionsTitle: 'SOLUTIONS',
      sol1: 'RASHID 3KW BASE',
      sol2: 'RASHID 5KW SMART',
      sol3: 'RASHID 10KW PRO',
      sol4: 'AC & FRIDGE CARE ↗',
      paymentsTitle: 'PAYMENTS',
      easypaisaLabel: 'EASYPAISA',
      meezanLabel: 'MEEZAN',
      titleLabel: 'TITLE',
      warrantyLink: 'WARRANTY & SUPPORT',
      estimatorLink: 'COST ESTIMATOR',
      backToTop: 'Back to top ↑',
      copyright: '© 2026 RASHID SOLAR',
    },
    modal: {
      teamTitle: 'Muhammad Rashid — RASHID SOLAR',
      callTitle: 'Book a Visit on WhatsApp',
      teamDesc:
        'Based in Musharaf Colony, Hawks Bay Road, Mauripur, Karachi. Hands-on specialist in solar systems, hybrid inverters, split & window ACs, and refrigerators.',
      bookVisitBtn: 'Book a Visit →',
      namePlaceholder: 'Your Name',
      phonePlaceholder: 'Phone / WhatsApp (e.g. 0300 1234567)',
      notePlaceholder: 'Service Needed (Solar / Inverter / AC / Fridge) & Area',
      sendWaBtn: 'Send via WhatsApp →',
    },
    pages: {
      about: {
        docTitle: 'About Muhammad Rashid — RASHID SOLAR Karachi',
        eyebrow: 'ABOUT RASHID SOLAR',
        title: '10+ YEARS POWERING HOMES & SHOPS IN KARACHI',
        desc: 'Founded and personally led by Muhammad Rashid in Mauripur, Karachi — delivering honest, hands-on solar installations, inverter repair, AC servicing, and refrigerator care.',
        valuesEyebrow: 'WHY CHOOSE US',
        valuesHeading: 'DIRECT WORKMANSHIP. ZERO MIDDLEMEN.',
        values: [
          {
            num: '01',
            title: 'DIRECT OWNER SUPERVISION',
            desc: 'Every rooftop survey, inverter repair, and AC job is inspected and handled directly by Muhammad Rashid.',
          },
          {
            num: '02',
            title: 'HONEST KARACHI PRICING',
            desc: 'Transparent estimates upfront with genuine Tier-1 solar panels, copper wiring, and original spare parts.',
          },
          {
            num: '03',
            title: 'SAME-DAY DOORSTEP SERVICE',
            desc: 'Rapid response across Mauripur, Hawks Bay Road, Keamari, Baldia Town, SITE, Clifton, and DHA.',
          },
          {
            num: '04',
            title: 'COASTAL-READY ENGINEERING',
            desc: 'Galvanized wind-resistant mounting frames and soft-brush panel washing tailored for Karachi coastal dust.',
          },
        ],
        areasEyebrow: 'SERVICE COVERAGE',
        areasHeading: 'AREAS WE SERVE ACROSS KARACHI',
        areas: [
          'Musharaf Colony',
          'Hawks Bay Road',
          'Mauripur',
          'Keamari',
          'Baldia Town',
          'SITE Area',
          'Lyari',
          'Clifton',
          'DHA Karachi',
          'Gulshan & Central Karachi',
        ],
      },
      solutions: {
        docTitle: 'Solar, AC & Inverter Solutions — RASHID SOLAR',
        eyebrow: 'OUR SOLUTIONS',
        title: 'SOLAR SYSTEMS, INVERTER REPAIR & COOLING CARE',
        desc: 'Explore ready-to-deploy 3kW–10kW+ hybrid solar packages, split AC master servicing, gas refilling, and doorstep inverter & refrigerator repair.',
        quoteBtn: 'Get Quote on WhatsApp →',
      },
      projects: {
        docTitle: 'Projects & Client Stories — RASHID SOLAR',
        eyebrow: 'PROVEN TRACK RECORD',
        title: 'RECENT INSTALLATIONS & HAPPY CLIENTS',
        desc: 'Real solar arrays, inverter setups, and cooling repairs delivered across Mauripur, Keamari, Baldia Town, SITE, and DHA Karachi.',
        ctaTitle: 'READY TO START YOUR SOLAR OR COOLING PROJECT?',
        ctaDesc: 'Get a free rooftop load assessment or same-day technician visit anywhere in Karachi.',
        ctaPrimary: 'Calculate Solar Cost →',
        ctaSecondary: 'Contact Us',
      },
      contact: {
        docTitle: 'Contact & Book a Visit — RASHID SOLAR Karachi',
        eyebrow: 'CONTACT US',
        title: 'BOOK A DOORSTEP VISIT OR REQUEST A QUOTE',
        desc: 'Message Muhammad Rashid directly on WhatsApp, call our Karachi workshop, or submit your service details below for same-day assistance.',
        formTitle: 'SEND YOUR REQUIREMENT',
        formSub: 'Fill in your details and we will open a pre-filled WhatsApp chat directly with Muhammad Rashid.',
        serviceLabel: 'SELECT SERVICE',
        services: [
          'Solar System Installation (3kW–15kW+)',
          'Hybrid / Solar Inverter Repair',
          'Solar Panel Washing & Maintenance',
          'Split / Inverter AC Service & Gas',
          'Refrigerator & Deep Freezer Repair',
        ],
        areaPlaceholder: 'Your Area in Karachi (e.g. Mauripur, Keamari, DHA)',
        directTitle: 'DIRECT CONTACT',
        workshopTitle: 'WORKSHOP & LOCATION',
        paymentsTitle: 'PAYMENT METHODS',
        hoursLabel: 'SERVICE HOURS',
        hoursValue: 'Monday – Sunday • 9:00 AM – 10:00 PM (Same-Day Visits)',
        callNowBtn: 'Call Now',
        whatsappBtn: 'WhatsApp Now ↗',
      },
    },
  },
  ur: {
    pageTitle: 'راشد سولر — کراچی میں سولر، اے سی اور کولنگ سروسز',
    langToggle: 'English',
    langToggleAria: 'انگریزی میں تبدیل کریں',
    brand: {
      first: 'راشد',
      second: 'سولر',
      owner: 'محمد راشد',
      address: 'مشرف کالونی، ہاکس بے روڈ، ماڑی پور، کراچی',
    },
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      solutions: 'سروسز',
      projects: 'پروجیکٹس',
      contact: 'رابطہ',
      bookCall: 'کال بک کریں',
    },
    hero: {
      expNum: '+10',
      expLabel: 'سال کا عملی تجربہ',
      titleLine1: 'کراچی کے گھروں اور',
      titleLine2: 'دکانوں کے لیے مکمل',
      titleLine3: 'سولر اور کولنگ سسٹم',
      desc: 'مکمل سولر انسٹالیشن، ہائبرڈ انورٹر ریپیئرنگ، سولر پینل واشنگ، اے سی سروس اور فریج کی مرمت — ماڑی پور، کراچی میں محمد راشد کی براہِ راست نگرانی میں۔',
      cta: 'سروسز دیکھیں',
      statNum: '-90%',
      statCopy: 'اسمارٹ ہائبرڈ سولر کے ساتھ کے-الیکٹرک کے ماہانہ بل میں زبردست کمی۔',
      statBtn: 'ابھی دیکھیں',
    },
    about: {
      eyebrow: 'مالک کا تعارف',
      headingLine1: 'محمد راشد سے ملیے —',
      headingLine2: 'آپ کے قابلِ اعتماد ٹیکنیکل ماہر',
      badgeName: 'محمد راشد',
      badgeRole: 'بانی اور لیڈ ٹیکنیشن — راشد سولر',
      lead: 'ماڑی پور اور کراچی بھر میں 10 سال سے زائد عملی تجربے کے ساتھ، محمد راشد ہر سولر انسٹالیشن، انورٹر مرمت اور کولنگ سروس کی خود نگرانی کرتے ہیں۔',
      body: 'کے-الیکٹرک کی لوڈشیڈنگ سے بچاؤ کے لیے بہترین ہائبرڈ سولر سسٹم لگانے سے لے کر انورٹر پی سی بی کی مرمت، سمندری گرد صاف کرنے کے لیے سولر پینل واشنگ، اور اسپلٹ اے سی و ڈیپ فریزر کی سروس تک — راشد سولر مناسب قیمت، معیاری کام اور فوری سروس کی ضمانت دیتا ہے۔',
      stat1Num: '+10',
      stat1Label: 'سال کا تجربہ',
      stat2Num: '+500',
      stat2Label: 'سسٹمز اور مرمت',
      stat3Num: 'اسی دن',
      stat3Label: 'کراچی سروس',
      cta: 'محمد راشد سے واٹس ایپ پر بات کریں',
    },
    how: {
      eyebrow: 'کام کا طریقہ',
      headingLine1: 'دھوپ سے لے کر',
      headingLine2: 'بجلی کی خود مختاری تک',
      sub: 'ماڑی پور اور کراچی میں چھت کا براہِ راست معائنہ، معیاری سولر سسٹم، اور اسی دن اے سی و فریج سروس۔',
      steps: [
        {
          id: '01',
          pill: 'معائنہ',
          title: 'چھت اور لوڈ کا مکمل جائزہ',
          description:
            'محمد راشد آپ کی چھت کی سمت، سائے اور گھریلو لوڈ کا معائنہ کر کے بالکل درست سولر سسٹم تجویز کرتے ہیں۔',
          sideNote:
            'آپ کے کسٹم سسٹم کے لیے چھت کے زاویے، وائرنگ اور روزانہ کے-الیکٹرک استعمال کا تجزیہ۔',
          image: '/images/configurator-villa.jpg',
        },
        {
          id: '02',
          pill: 'ڈیزائن',
          title: 'ہائبرڈ اور بیک اپ سسٹم',
          description:
            'بلاتعطل بجلی کے لیے بہترین مونو کرسٹلائن پینلز، اسمارٹ ہائبرڈ انورٹرز اور بیٹری بینک کا انتخاب۔',
          sideNote:
            'پنکھوں، فریج اور اے سی کے مطابق معیاری انورٹر اور بیٹری کی گنجائش کی منصوبہ بندی۔',
          image: '/images/bg-solar.jpg',
        },
        {
          id: '03',
          pill: 'تنصیب',
          title: 'کراچی میں فوری اور محفوظ تنصیب',
          description:
            'مضبوط گیلوانائزڈ فریم، ڈی سی/اے سی بریکرز اور بغیر کسی جھنجھٹ کے صاف ستھری انسٹالیشن۔',
          sideNote:
            'ماڑی پور اور کراچی بھر میں تیز رفتار فٹنگ، ارتھنگ اور انورٹر کی مکمل سیٹنگ۔',
          image: '/images/brands-huawei-house.jpg',
        },
        {
          id: '04',
          pill: 'دیکھ بھال',
          title: 'پینل واش، اے سی اور فریج سروس',
          description:
            'سمندری گرد صاف کرنے کے لیے پینل واشنگ، انورٹر پی سی بی مرمت، اسپلٹ اے سی گیس ری فلنگ اور فریج کی مرمت۔',
          sideNote:
            'سولر پینلز، ایئر کنڈیشنرز اور ڈیپ فریزر کی مکمل اور مستقل دیکھ بھال۔',
          image: '/images/hero-solar.jpg',
        },
      ],
      metrics: [
        { val: '3.2 سال', label: 'کراچی میں سولر سسٹم کی اوسط لاگت واپسی کا دورانیہ۔' },
        { val: '+25 سال', label: 'معیاری سولر پینلز کی کارکردگی کی مدت۔' },
        { val: 'اسی دن', label: 'ماڑی پور اور کراچی بھر میں گھر بیٹھے سروس۔' },
      ],
      teamHeadingLine1: 'ماڑی پور اور کراچی کی خدمت',
      teamHeadingLine2: 'محمد راشد کی براہِ راست نگرانی میں۔',
      teamDesc:
        'بغیر کسی مڈل مین کے اضافی اخراجات کے۔ ہر سولر انسٹالیشن، انورٹر مرمت، اے سی سروس اور فریج چیک اپ مناسب قیمت اور عملی تجربے کے ساتھ کیا جاتا ہے۔',
      meetBtn: 'راشد سے ملیں',
      expertsCount: 'کراچی ڈور اسٹیپ ٹیم',
      expertsSub: 'آج ہی آپ کی مدد کے لیے تیار',
    },
    configurator: {
      eyebrow: 'سولر لاگت کا تخمینہ',
      nextBtn: 'اگلا مرحلہ',
      sendBtn: 'واٹس ایپ پر تخمینہ بھیجیں ←',
      recLabel: 'تجویز کردہ راشد سولر پیکج',
      recNote:
        'کراچی میں معیاری سولر پینلز، ہائبرڈ انورٹر، بیٹری بیک اپ، مضبوط اسٹینڈ اور مکمل انسٹالیشن کا تخمینہ۔',
      overlayLabel: 'راشد سولر لاگت اور لوڈ پلانر',
      currency: 'روپے',
      kwUnit: 'کلو واٹ',
      steps: [
        {
          step: '01',
          label: 'مقصد',
          prompt: 'اپنے سولر یا کولنگ سسٹم کا بنیادی مقصد منتخب کریں۔',
          key: 'goal',
          options: [
            {
              id: 'consumption',
              title: 'گھریلو خود مختاری',
              subtitle: 'کے-الیکٹرک کے بل کم کریں اور لوڈشیڈنگ سے بچیں۔',
            },
            {
              id: 'monetization',
              title: 'دکان اور کمرشل استعمال',
              subtitle: 'دن کے وقت زیادہ لوڈ اور نیٹ میٹرنگ کی بچت۔',
            },
          ],
        },
        {
          step: '02',
          label: 'جگہ',
          prompt: 'کراچی میں اپنی پراپرٹی کی قسم منتخب کریں۔',
          key: 'property',
          options: [
            {
              id: 'residential',
              title: 'گھر / پورشن',
              subtitle: 'رہائشی مکانات، فلیٹس اور بنگلے۔',
            },
            {
              id: 'commercial',
              title: 'دکان / گودام',
              subtitle: 'کمرشل دکانیں، دفاتر اور ورکشاپس۔',
            },
          ],
        },
        {
          step: '03',
          label: 'چھت',
          prompt: 'اپنی چھت کی سطح اور ماؤنٹنگ فریم کی قسم منتخب کریں۔',
          key: 'roof',
          options: [
            {
              id: 'flat',
              title: 'ہموار کنکریٹ کی چھت',
              subtitle: 'مضبوط ایل-2 یا اونچا گیلوانائزڈ فریم۔',
            },
            {
              id: 'pitched',
              title: 'شیڈ / ٹین کی چھت',
              subtitle: 'ساحلی موسم کے مطابق ریل ماؤنٹڈ فریم۔',
            },
          ],
        },
        {
          step: '04',
          label: 'لوڈ',
          prompt: 'اپنے مطلوبہ آلات اور اے سی کا لوڈ منتخب کریں۔',
          key: 'consumption',
          options: [
            {
              id: 'standard',
              title: 'پنکھے، لائٹس اور فریج (3 تا 5 کلو واٹ)',
              subtitle: 'روزمرہ ضروریات اور 1 انورٹر اے سی کے لیے بہترین۔',
            },
            {
              id: 'high',
              title: 'ایک سے زیادہ اے سی اور موٹر (8 تا 15 کلو واٹ)',
              subtitle: 'مکمل گھر یا دکان کی کولنگ اور واٹر پمپ کے لیے۔',
            },
          ],
        },
        {
          step: '05',
          label: 'بیک اپ',
          prompt: 'بیٹری بیک اپ کی گنجائش منتخب کریں۔',
          key: 'storage',
          options: [
            {
              id: 'single',
              title: 'ٹیوبلر / سنگل لیتھیم بیٹری',
              subtitle: 'رات کے وقت پنکھوں اور لائٹس کے لیے بہترین بیک اپ۔',
            },
            {
              id: 'double',
              title: 'ڈبل لیتھیم اسٹوریج',
              subtitle: 'اے سی اور فریزر کے لیے طویل بیک اپ۔',
            },
          ],
        },
        {
          step: '06',
          label: 'تخمینہ',
          prompt: 'آپ کا مخصوص راشد سولر تخمینہ تیار ہے۔',
          key: 'estimate',
          options: [],
        },
      ],
    },
    solutions: {
      eyebrow: 'سروسز',
      subtitleLine1: 'سولر، اے سی اور',
      subtitleLine2: 'ریفریجریشن',
      note: 'ماڑی پور اور کراچی میں مکمل سولر پیکجز، انورٹر ریپیئرنگ، اسپلٹ اے سی گیس و ماسٹر سروس، اور فریج کی مرمت۔',
      title: 'فوری دستیاب سسٹمز اور سروسز۔',
      categories: [
        { id: 'residential', label: 'سولر پیکجز' },
        { id: 'commercial', label: 'اے سی اور کولنگ' },
        { id: 'backup', label: 'انورٹر اور بیک اپ' },
      ],
      catalog: {
        residential: [
          {
            id: 'rashid-3kw',
            name: 'راشد 3 کلو واٹ بیس',
            price: '285,000 روپے سے شروع',
            specs: 'معیاری پینلز / ہائبرڈ انورٹر / مکمل انسٹالیشن',
            image: '/images/product-aero-base.jpg',
          },
          {
            id: 'rashid-5kw',
            name: 'راشد 5 کلو واٹ اسمارٹ',
            price: '495,000 روپے سے شروع',
            specs: '5 کلو واٹ سسٹم / 1.5 ٹن اے سی / بیٹری بیک اپ',
            image: '/images/product-aero-smart.jpg',
          },
          {
            id: 'rashid-10kw',
            name: 'راشد 10 کلو واٹ پرو',
            price: '890,000 روپے سے شروع',
            specs: 'نیٹ میٹرنگ / ڈبل اسٹوریج / مکمل وارنٹی',
            image: '/images/product-aero-pro.jpg',
          },
        ],
        commercial: [
          {
            id: 'ac-master-wash',
            name: 'اے سی ماسٹر سروس',
            price: '2,500 روپے سے شروع',
            specs: 'پریشر واش / کوائل کلیننگ / ڈرین صفائی',
            image: '/images/bg-ac.jpg',
          },
          {
            id: 'ac-gas-refill',
            name: 'اے سی گیس اور پی سی بی مرمت',
            price: '5,500 روپے سے شروع',
            specs: 'R22 / R410A / R32 گیس اور کٹ کی مرمت',
            image: '/images/bg-ac.jpg',
          },
          {
            id: 'fridge-freezer-care',
            name: 'فریج اور ڈیپ فریزر کی مرمت',
            price: '3,000 روپے سے شروع',
            specs: 'کمپریسر تبدیلی / گیس چارجنگ / تھرموسٹیٹ',
            image: '/images/bg-fridge.jpg',
          },
        ],
        backup: [
          {
            id: 'inverter-repair',
            name: 'انورٹر کی مرمت',
            price: 'گھر بیٹھے معائنہ',
            specs: 'فالٹ چیک / سرکٹ بورڈ اور ایم پی پی ٹی مرمت',
            image: '/images/product-aero-base.jpg',
          },
          {
            id: 'panel-wash',
            name: 'سولر پینل واشنگ',
            price: 'سمندری گرد کی صفائی',
            specs: 'نرم برش سے دھلائی / ایم سی 4 کنیکٹر اور وائرنگ چیک',
            image: '/images/product-aero-smart.jpg',
          },
          {
            id: 'lithium-upgrade',
            name: 'بیٹری اور یو پی ایس سیٹ اپ',
            price: 'حسبِ ضرورت سائزنگ',
            specs: 'لیتھیم اور ٹیوبلر بیٹری / لوڈ بیلنسنگ',
            image: '/images/product-aero-pro.jpg',
          },
        ],
      },
    },
    brands: {
      eyebrow: 'عالمی برانڈز',
      headingLine1: 'صرف ٹائر-1 تصدیق شدہ',
      headingLine2: 'معیاری آلات',
      viewDetails: 'تفصیلات دیکھیں ←',
      items: [
        {
          id: 'longi',
          name: 'لونگی سولر',
          project: 'راشد سولر / پروجیکٹ 01',
          location: 'مقام: ماڑی پور، کراچی',
          efficiency: 'کارکردگی: 95.4%',
          image: '/images/configurator-villa.jpg',
        },
        {
          id: 'jinko',
          name: 'جنکو سولر',
          project: 'راشد سولر / پروجیکٹ 02',
          location: 'مقام: ہاکس بے روڈ، کراچی',
          efficiency: 'کارکردگی: 95.8%',
          image:
            'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=1400&q=80',
        },
        {
          id: 'huawei',
          name: 'ہواوے',
          project: 'راشد سولر / پروجیکٹ 04',
          location: 'مقام: کیماڑی، کراچی',
          efficiency: 'کارکردگی: 96.2%',
          image: '/images/brands-huawei-house.jpg',
        },
        {
          id: 'fronius',
          name: 'فرونیس',
          project: 'راشد سولر / پروجیکٹ 06',
          location: 'مقام: بلدیہ ٹاؤن، کراچی',
          efficiency: 'کارکردگی: 96.7%',
          image: '/images/bg-solar.jpg',
        },
        {
          id: 'deye',
          name: 'ڈے (Deye)',
          project: 'راشد سولر / پروجیکٹ 09',
          location: 'مقام: ڈی ایچ اے اور کلفٹن، کراچی',
          efficiency: 'کارکردگی: 95.9%',
          image:
            'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=1400&q=80',
        },
      ],
    },
    stories: {
      eyebrow: 'صارفین کی آراء',
      allProjects: 'تمام پروجیکٹس ←',
      items: [
        {
          id: 1,
          image: '/images/brands-huawei-house.jpg',
          quote:
            'راشد بھائی نے دو دن میں ہمارا 5 کلو واٹ ہائبرڈ سسٹم نہایت صفائی سے لگایا۔ اے سی چلنے کے باوجود کے-الیکٹرک کا بل بہت کم ہو گیا۔',
          author: 'طارق محمود، ماڑی پور، کراچی',
        },
        {
          id: 2,
          image:
            'https://images.unsplash.com/photo-1769697265831-02425ab88a11?auto=format&fit=crop&w=900&q=80',
          quote:
            'کیماڑی میں ہمارے 1.5 ٹن انورٹر اے سی کے لیے اسی دن وزٹ کیا۔ بہترین پریشر واش اور گیس ری فل کے بعد کولنگ بالکل نئی جیسی ہو گئی۔',
          author: 'سلمان خان، کیماڑی، کراچی',
        },
        {
          id: 3,
          image:
            'https://images.unsplash.com/photo-1730807908064-c087959dd52c?auto=format&fit=crop&w=900&q=80',
          quote:
            'گرمیوں میں ہمارے ڈیپ فریزر نے کولنگ بند کر دی تھی۔ محمد راشد نے گھر آ کر تھرموسٹیٹ اور ریلے کا فالٹ فوری ٹھیک کر دیا۔',
          author: 'عمران قریشی، ہاکس بے روڈ',
        },
        {
          id: 4,
          image: '/images/bg-solar.jpg',
          quote:
            'بغیر کسی پوشیدہ چارجز کے بالکل مناسب قیمت۔ ہماری دکان کا انورٹر اور سولر وائرنگ اسی دوپہر ٹھیک کر دی گئی۔',
          author: 'بلال احمد، بلدیہ ٹاؤن، کراچی',
        },
        {
          id: 5,
          image: '/images/configurator-villa.jpg',
          quote:
            'سمندری دھول کی وجہ سے سولر کی کارکردگی کم ہو گئی تھی۔ راشد سولر کی پینل واشنگ اور کنیکٹر چیک کے بعد بجلی کی پیداوار دوبارہ بڑھ گئی۔',
          author: 'کامران صدیقی، سائٹ ایریا، کراچی',
        },
        {
          id: 6,
          image: '/images/hero-solar.jpg',
          quote:
            'قابلِ اعتماد کام اور واٹس ایپ پر فوری رابطہ۔ سولر، اے سی اور فریج کے ہر کام کے لیے ہماری پہلی ترجیح راشد سولر ہے۔',
          author: 'فیصل رضا، مشرف کالونی',
        },
      ],
    },
    faq: {
      title: 'عام سوالات',
      ctaTitle: 'مزید کوئی سوال ہے؟',
      ctaCopy:
        'کراچی میں چھت کے فوری تخمینے، انورٹر چیک اپ، اے سی سروس یا فریج کی مرمت کے لیے محمد راشد کو براہِ راست میسج کریں۔',
      ctaBtn: 'واٹس ایپ پر رابطہ کریں ←',
      items: [
        {
          q: 'آپ کراچی کے کن علاقوں میں سروس فراہم کرتے ہیں؟',
          a: 'ہماری بنیاد مشرف کالونی، ہاکس بے روڈ، ماڑی پور میں ہے اور ہم ماڑی پور، کیماڑی، بلدیہ ٹاؤن، سائٹ، لیاری، کلفٹن، ڈی ایچ اے اور وسطی کراچی میں اسی دن سروس فراہم کرتے ہیں۔',
        },
        {
          q: 'آپ کون سی سولر اور انورٹر سروسز فراہم کرتے ہیں؟',
          a: 'مکمل سولر انسٹالیشن (3 تا 15+ کلو واٹ)، ہائبرڈ اور سولر انورٹر کی مرمت، ایم پی پی ٹی/بورڈ ریپیئرنگ، مضبوط گیلوانائزڈ فریم کی فٹنگ اور سولر پینل واشنگ۔',
        },
        {
          q: 'کیا آپ اسپلٹ اے سی اور فریج کی مرمت بھی کرتے ہیں؟',
          a: 'جی ہاں۔ محمد راشد اسپلٹ، انورٹر اور ونڈو اے سی کی ماسٹر سروس، R22/R410A/R32 گیس چارجنگ، کٹ مرمت اور فریج و ڈیپ فریزر کے کمپریسر اور پی سی بی کی مرمت کرتے ہیں۔',
        },
        {
          q: 'معائنہ یا انسٹالیشن کی ادائیگی کیسے کی جا سکتی ہے؟',
          a: 'آپ نقد رقم، ایزی پیسہ (03008868819) یا میزان بینک (اکاؤنٹ: 99840112278250، نام: محمد راشد) کے ذریعے ادائیگی کر کے واٹس ایپ پر رسید بھیج سکتے ہیں۔',
        },
        {
          q: 'گھریلو سولر سسٹم لگانے میں کتنا وقت لگتا ہے؟',
          a: 'زیادہ تر 3 سے 10 کلو واٹ کے گھریلو سسٹمز مکمل ڈی سی/اے سی بریکرز اور ارتھنگ کے ساتھ 1 سے 3 دن میں مکمل ہو جاتے ہیں۔',
        },
        {
          q: 'کیا ہم بعد میں سولر پینلز یا بیٹریاں بڑھا سکتے ہیں؟',
          a: 'جی ہاں۔ ہم انورٹر اور وائرنگ کی گنجائش اس طرح رکھتے ہیں کہ آپ کسی بھی وقت مزید پینلز یا لیتھیم بیٹری شامل کر سکیں۔',
        },
        {
          q: 'اپنے گھر یا دکان کے لیے درست تخمینہ کیسے حاصل کروں؟',
          a: 'اوپر موجود سولر لاگت کا تخمینہ استعمال کریں یا "کال بک کریں" پر کلک کر کے +92 300 8868819 پر براہِ راست واٹس ایپ کریں۔',
        },
        {
          q: 'کیا آپ سمندری گرد صاف کرنے کے لیے پینل واشنگ کرتے ہیں؟',
          a: 'جی ہاں۔ ماڑی پور اور ساحلی کراچی کی گرد سولر کی پیداوار کم کر دیتی ہے۔ ہم محفوظ نرم برش سے پینل واشنگ اور کنیکٹر چیک فراہم کرتے ہیں۔',
        },
      ],
    },
    footer: {
      mission:
        'راشد سولر ماڑی پور اور کراچی بھر میں مکمل سولر سسٹمز، انورٹرز، اے سی سروس اور فریج کی مرمت کی خدمات فراہم کرتا ہے۔',
      pagesTitle: 'صفحات',
      connectTitle: 'رابطہ',
      whatsapp: 'واٹس ایپ',
      callDirect: 'براہِ راست کال',
      emailGmail: 'ای میل',
      estimator: 'تخمینہ کار',
      solutionsTitle: 'سروسز',
      sol1: 'راشد 3 کلو واٹ بیس',
      sol2: 'راشد 5 کلو واٹ اسمارٹ',
      sol3: 'راشد 10 کلو واٹ پرو',
      sol4: 'اے سی اور فریج سروس ↗',
      paymentsTitle: 'ادائیگی',
      easypaisaLabel: 'ایزی پیسہ',
      meezanLabel: 'میزان بینک',
      titleLabel: 'نام',
      warrantyLink: 'وارنٹی اور سپورٹ',
      estimatorLink: 'لاگت کا تخمینہ',
      backToTop: 'اوپر جائیں ↑',
      copyright: '© 2026 راشد سولر',
    },
    modal: {
      teamTitle: 'محمد راشد — راشد سولر',
      callTitle: 'واٹس ایپ پر وزٹ بک کریں',
      teamDesc:
        'مقام: مشرف کالونی، ہاکس بے روڈ، ماڑی پور، کراچی۔ سولر سسٹمز، ہائبرڈ انورٹرز، اسپلٹ و ونڈو اے سی اور فریج کے ماہر۔',
      bookVisitBtn: 'وزٹ بک کریں ←',
      namePlaceholder: 'آپ کا نام',
      phonePlaceholder: 'فون / واٹس ایپ نمبر (مثلاً 0300 1234567)',
      notePlaceholder: 'مطلوبہ سروس (سولر / انورٹر / اے سی / فریج) اور علاقہ',
      sendWaBtn: 'واٹس ایپ پر بھیجیں ←',
    },
    pages: {
      about: {
        docTitle: 'ہمارے بارے میں — محمد راشد | راشد سولر کراچی',
        eyebrow: 'راشد سولر کا تعارف',
        title: 'کراچی کے گھروں اور دکانوں کی خدمت کے 10+ سال',
        desc: 'ماڑی پور، کراچی میں محمد راشد کی براہِ راست نگرانی میں معیاری سولر انسٹالیشن، انورٹر ریپیئرنگ، اے سی سروس اور فریج کی مرمت۔',
        valuesEyebrow: 'ہمیں کیوں منتخب کریں',
        valuesHeading: 'براہِ راست معیاری کام — بغیر کسی مڈل مین کے۔',
        values: [
          {
            num: '01',
            title: 'مالک کی براہِ راست نگرانی',
            desc: 'ہر چھت کا معائنہ، انورٹر مرمت اور اے سی کا کام خود محمد راشد کی نگرانی میں کیا جاتا ہے۔',
          },
          {
            num: '02',
            title: 'مناسب اور شفاف قیمتیں',
            desc: 'بغیر کسی پوشیدہ چارجز کے، اصل ٹائر-1 سولر پینلز، کاپر وائرنگ اور معیاری پرزہ جات کے ساتھ کام۔',
          },
          {
            num: '03',
            title: 'اسی دن گھر بیٹھے سروس',
            desc: 'ماڑی پور، ہاکس بے روڈ، کیماڑی، بلدیہ ٹاؤن، سائٹ، کلفٹن اور ڈی ایچ اے میں فوری سروس۔',
          },
          {
            num: '04',
            title: 'ساحلی موسم کے مطابق انجینئرنگ',
            desc: 'کراچی کی تیز ہوا اور سمندری گرد کے لیے مضبوط گیلوانائزڈ فریم اور محفوظ پینل واشنگ۔',
          },
        ],
        areasEyebrow: 'سروس کے علاقے',
        areasHeading: 'کراچی کے جن علاقوں میں ہم سروس دیتے ہیں',
        areas: [
          'مشرف کالونی',
          'ہاکس بے روڈ',
          'ماڑی پور',
          'کیماڑی',
          'بلدیہ ٹاؤن',
          'سائٹ ایریا',
          'لیاری',
          'کلفٹن',
          'ڈی ایچ اے کراچی',
          'گلشن اور وسطی کراچی',
        ],
      },
      solutions: {
        docTitle: 'سولر، اے سی اور انورٹر سروسز — راشد سولر',
        eyebrow: 'ہماری سروسز',
        title: 'سولر سسٹمز، انورٹر مرمت اور کولنگ سروسز',
        desc: 'فوری دستیاب 3 سے 10+ کلو واٹ ہائبرڈ سولر پیکجز، اسپلٹ اے سی ماسٹر سروس، گیس ری فلنگ اور گھر بیٹھے انورٹر و فریج کی مرمت۔',
        quoteBtn: 'واٹس ایپ پر قیمت معلوم کریں ←',
      },
      projects: {
        docTitle: 'پروجیکٹس اور صارفین کی آراء — راشد سولر',
        eyebrow: 'ہمارا کام',
        title: 'حالیہ انسٹالیشنز اور مطمئن صارفین',
        desc: 'ماڑی پور، کیماڑی، بلدیہ ٹاؤن، سائٹ اور ڈی ایچ اے کراچی میں مکمل کیے گئے سولر سسٹمز، انورٹر سیٹ اپ اور کولنگ سروسز۔',
        ctaTitle: 'اپنا سولر یا کولنگ پروجیکٹ شروع کرنے کے لیے تیار ہیں؟',
        ctaDesc: 'کراچی میں کہیں بھی مفت لوڈ اسیسمنٹ یا اسی دن ٹیکنیشن وزٹ بک کریں۔',
        ctaPrimary: 'سولر لاگت کا تخمینہ ←',
        ctaSecondary: 'رابطہ کریں',
      },
      contact: {
        docTitle: 'رابطہ اور وزٹ بکنگ — راشد سولر کراچی',
        eyebrow: 'ہم سے رابطہ کریں',
        title: 'گھر بیٹھے وزٹ بک کریں یا تخمینہ حاصل کریں',
        desc: 'محمد راشد کو براہِ راست واٹس ایپ کریں، ہماری کراچی ورکشاپ پر کال کریں، یا نیچے اپنی تفصیلات بھیج کر اسی دن سروس حاصل کریں۔',
        formTitle: 'اپنی ضرورت ارسال کریں',
        formSub: 'نیچے تفصیلات درج کریں اور براہِ راست محمد راشد کے ساتھ واٹس ایپ چیٹ شروع کریں۔',
        serviceLabel: 'سروس منتخب کریں',
        services: [
          'مکمل سولر انسٹالیشن (3 تا 15+ کلو واٹ)',
          'ہائبرڈ / سولر انورٹر کی مرمت',
          'سولر پینل واشنگ اور دیکھ بھال',
          'اسپلٹ / انورٹر اے سی سروس اور گیس',
          'فریج اور ڈیپ فریزر کی مرمت',
        ],
        areaPlaceholder: 'کراچی میں آپ کا علاقہ (مثلاً ماڑی پور، کیماڑی، ڈی ایچ اے)',
        directTitle: 'براہِ راست رابطہ',
        workshopTitle: 'ورکشاپ اور مقام',
        paymentsTitle: 'ادائیگی کے طریقے',
        hoursLabel: 'سروس کے اوقات',
        hoursValue: 'پیر تا اتوار • صبح 9:00 سے رات 10:00 بجے تک (اسی دن وزٹ)',
        callNowBtn: 'ابھی کال کریں',
        whatsappBtn: 'واٹس ایپ کریں ↗',
      },
    },
  },
}
