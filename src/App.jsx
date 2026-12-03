import { useEffect, useMemo, useState } from 'react'

const SITE = {
  name: 'Rashid Solar',
  owner: 'Muhammad Rashid',
  whatsapp: '923008868819',
  phoneDisplay: '+92 300 8868819',
  easypaisa: '03008868819',
  meezanBank: '99840112278250',
  email: 'Muhammad.Rashid@gmail.com',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Musharaf+Colony+Hawks+Bay+Road+Mauripur+Karachi',
}

const BG_IMAGES = {
  solar: '/images/bg-solar.jpg',
  ac: '/images/bg-ac.jpg',
  fridge: '/images/bg-fridge.jpg',
}

const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
const mail = (subject, body) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

const APPLIANCES = [
  { id: 'fans', watts: 80, defaultQty: 4, en: 'Ceiling Fans', ur: 'سیلنگ فین', icon: '🌀' },
  { id: 'lights', watts: 15, defaultQty: 8, en: 'LED Lights', ur: 'ایل ای ڈی لائٹس', icon: '💡' },
  { id: 'fridge', watts: 220, defaultQty: 1, en: 'Refrigerator / Freezer', ur: 'فریج / ڈیپ فریزر', icon: '🧊' },
  { id: 'ac', watts: 1500, defaultQty: 1, en: '1.5 Ton Inverter AC', ur: '1.5 ٹن انورٹر اے سی', icon: '❄' },
  { id: 'motor', watts: 750, defaultQty: 0, en: 'Water Pump / Motor', ur: 'واٹر پمپ / موٹر', icon: '💧' },
  { id: 'tv', watts: 120, defaultQty: 1, en: 'TV, Wi-Fi & Chargers', ur: 'ٹی وی، وائی فائی اور چارجر', icon: '📺' },
]

const PRESETS = [
  { id: 'small', en: 'Small Home (2kW)', ur: 'چھوٹا گھر (2kW)', qty: { fans: 3, lights: 6, fridge: 1, ac: 0, motor: 0, tv: 1 } },
  { id: 'medium', en: 'Home + 1 AC (5kW)', ur: 'گھر + 1 اے سی (5kW)', qty: { fans: 4, lights: 8, fridge: 1, ac: 1, motor: 0, tv: 1 } },
  { id: 'large', en: 'Home + 2 ACs (8kW)', ur: 'گھر + 2 اے سی (8kW)', qty: { fans: 6, lights: 12, fridge: 1, ac: 2, motor: 1, tv: 2 } },
]

const T = {
  en: {
    dir: 'ltr',
    switch: 'اردو',
    brandFirst: 'Rashid',
    brandSecond: ' Solar',
    nav: [
      ['services', 'Services'],
      ['calculator', 'Estimator'],
      ['about', 'Rashid'],
      ['payments', 'Payments'],
      ['areas', 'Areas'],
      ['contact', 'Contact'],
    ],
    call: 'Call Now',
    whatsapp: 'WhatsApp Us',
    eyebrow: 'Mauripur, Hawks Bay Road, Karachi',
    h1: 'Solar, AC & Refrigerator Specialists in Karachi.',
    lead: 'Complete solar installation, hybrid inverter repair, panel washing, split & window AC servicing, and refrigerator repair at your doorstep — personally supervised by Muhammad Rashid.',
    cta1: 'Free Quote on WhatsApp',
    cta2: 'Explore Services',
    heroModes: [
      { id: 'solar', icon: '☀', label: 'Solar & Inverters', badge: 'Solar Power Systems', note: 'Rooftop solar panels, hybrid inverters & panel washing' },
      { id: 'ac', icon: '❄', label: 'AC Repair & Gas', badge: 'Air Conditioning', note: 'Split & window AC master service, kit repair & gas refill' },
      { id: 'fridge', icon: '🧊', label: 'Refrigerators', badge: 'Cooling & Freezers', note: 'Fridge & deep freezer compressor, gas charging & PCB repair' },
    ],
    stats: [
      ['6+', 'Expert Services'],
      ['Home & Shop', 'Residential & Commercial'],
      ['Same-Day', 'Karachi Doorstep Visit'],
    ],
    ownerCard: {
      badge: 'Founder & Lead Technician',
      name: 'Muhammad Rashid',
      location: 'Musharaf Colony, Mauripur, Karachi',
      bio: 'Hands-on specialist in solar systems, inverters, ACs, and refrigerators.',
      alt: 'Muhammad Rashid in his Karachi workshop surrounded by solar panels, air conditioners, and a refrigerator',
      waBtn: 'Chat on WhatsApp',
      emailBtn: 'Email Gmail',
    },
    showcaseEyebrow: 'Visual Showcase',
    showcaseTitle: 'Solar, AC & Refrigerator Solutions',
    showcaseCards: [
      {
        id: 'solar',
        cat: 'solar',
        badge: 'Solar Energy',
        title: 'Solar Panels & Hybrid Inverters',
        desc: 'Tier-1 monocrystalline installations, wiring, structure & washing.',
        imgAlt: 'Modern rooftop solar panels under sunlight',
      },
      {
        id: 'ac',
        cat: 'ac',
        badge: 'Air Conditioning',
        title: 'Split & Inverter AC Care',
        desc: 'Pressure wash service, gas refilling & cooling diagnostics.',
        imgAlt: 'Modern wall-mounted split inverter air conditioner',
      },
      {
        id: 'fridge',
        cat: 'fridge',
        badge: 'Refrigeration',
        title: 'Fridges & Deep Freezers',
        desc: 'Compressor swap, refrigerant charging & inverter board repair.',
        imgAlt: 'Modern stainless steel double-door refrigerator',
      },
    ],
    svcEyebrow: 'What We Do',
    svcTitle: 'Interactive Services',
    svcSubtitle: 'Filter by category to explore solar, AC, and refrigerator services with direct WhatsApp quotes or instant booking.',
    categories: [
      { id: 'all', label: 'All Services', count: 6 },
      { id: 'solar', label: 'Solar & Inverter', count: 4 },
      { id: 'ac', label: 'AC Service', count: 1 },
      { id: 'fridge', label: 'Refrigerators', count: 1 },
    ],
    svcCta: 'Ask on WhatsApp',
    svcQuoteBtn: 'Estimate / Book',
    services: [
      {
        id: 'solar-install',
        cat: 'solar',
        icon: '☀',
        tag: 'Solar',
        title: 'Solar Installation',
        text: 'Complete solar system design and installation for homes, shops and offices — panels, heavy-duty structure, DC/AC wiring and inverter setup.',
        msg: 'Hi Rashid, I want a solar installation quote.',
      },
      {
        id: 'inverter-repair',
        cat: 'solar',
        icon: '⚡',
        tag: 'Inverter',
        title: 'Inverter Repair & Setup',
        text: 'Hybrid & solar inverter fault finding, board repair, replacement and new installation with proper battery and load matching.',
        msg: 'Hi Rashid, I need inverter repair or installation.',
      },
      {
        id: 'panel-wash',
        cat: 'solar',
        icon: '✦',
        tag: 'Maintenance',
        title: 'Solar Panel Wash',
        text: 'Professional soft-brush panel cleaning to remove coastal dust and grime so your solar array produces peak output every day.',
        msg: 'Hi Rashid, I want to book solar panel washing.',
      },
      {
        id: 'solar-repair',
        cat: 'solar',
        icon: '⚙',
        tag: 'Diagnostics',
        title: 'Solar System Repair',
        text: 'Troubleshooting low voltage output, MC4 connectors, breakers, charge controllers and wiring faults safely.',
        msg: 'Hi Rashid, my solar system needs repair.',
      },
      {
        id: 'ac-service',
        cat: 'ac',
        icon: '❄',
        tag: 'Cooling • AC',
        title: 'AC Repair, Gas & Service',
        text: 'Master pressure wash servicing, R22/R410A/R32 gas charging, compressor & kit repair for inverter, split and window ACs.',
        msg: 'Hi Rashid, I need AC repair or gas service.',
      },
      {
        id: 'fridge-repair',
        cat: 'fridge',
        icon: '🧊',
        tag: 'Refrigeration',
        title: 'Refrigerator & Freezer Repair',
        text: 'Doorstep diagnostics, compressor replacement, gas refilling, thermostat & inverter board repair for fridges and deep freezers.',
        msg: 'Hi Rashid, I need refrigerator or deep freezer repair.',
      },
    ],
    calcEyebrow: 'Interactive Tool',
    calcTitle: 'Solar Load Calculator & Quick Booking',
    calcLead: 'Estimate the right solar capacity for your appliances in seconds, or send a direct service booking to Muhammad Rashid.',
    calcTabs: {
      solar: 'Solar Load Calculator',
      booking: 'Quick Service Booking',
    },
    presetsLabel: 'Quick presets:',
    loadLabel: 'Estimated Running Load',
    loadMeterLabel: 'System Capacity Meter',
    recSystemLabel: 'Recommended',
    panelsLabel: 'Est. 585W Panels',
    inverterLabel: 'Inverter Size',
    sendEstimateWa: 'Send Estimate on WhatsApp',
    sendEstimateMail: 'Email Estimate to Rashid',
    resetBtn: 'Reset',
    bookingForm: {
      name: 'Your Name',
      namePh: 'e.g. Tariq Ahmed',
      phone: 'Phone / WhatsApp',
      phonePh: 'e.g. 0300 1234567',
      service: 'Service Needed',
      area: 'Karachi Area',
      notes: 'Problem or Requirement',
      notesPh: 'Describe your AC, fridge, or solar requirement...',
      sendWa: 'Book via WhatsApp',
      sendMail: 'Send via Gmail',
    },
    aboutEyebrow: 'Meet The Technician',
    aboutTitle: 'Trusted Craftsmanship by Muhammad Rashid',
    aboutText:
      'At Rashid Solar & Electronics in Musharaf Colony, Mauripur, every job is handled with practical hands-on experience. Whether powering a home with solar panels, fixing an inverter, servicing a split AC in Karachi heat, or repairing a family refrigerator — you work directly with Muhammad Rashid for honest advice and reliable repairs.',
    aboutPoints: [
      'Direct diagnosis by Muhammad Rashid — no middleman markups',
      'Solar, AC & refrigerator tools, gauges & genuine parts in workshop',
      'Clear cost explained before any work or gas charging starts',
    ],
    procEyebrow: 'Simple Process',
    procTitle: 'How It Works',
    steps: [
      ['Message or book online', 'Pick your service or use our calculator to send details via WhatsApp or Gmail.'],
      ['Inspection & clear quote', 'We inspect the solar, AC, or refrigerator issue and confirm the exact cost before starting.'],
      ['Work done right', 'Our technician completes the job cleanly and shares tips to keep your equipment running longer.'],
    ],
    whyTitle: 'Why Choose Rashid Solar',
    why: [
      ['Local Mauripur Team', 'Based right on Hawks Bay Road — fast response across western and central Karachi.'],
      ['Honest, Clear Pricing', 'No hidden charges. You approve the price before any work or gas refill begins.'],
      ['Solar, AC & Fridge Experts', 'One trusted workshop for solar power, air conditioners, and refrigerators.'],
    ],
    payEyebrow: 'Easy & Secure Payments',
    payTitle: 'Payment Methods',
    payLead: 'Pay conveniently for inspections, parts, gas refills, or solar installations via Easypaisa or Meezan Bank and share your screenshot on WhatsApp.',
    payAccountTitle: 'Account Title',
    payNumberLabel: 'Easypaisa Account / Mobile',
    payBankLabel: 'Meezan Bank Account No.',
    payEasypaisaTag: 'Mobile Wallet • Instant Transfer',
    payMeezanTag: 'Bank Transfer • IBFT Ready',
    payReceiptBtn: 'Send Payment Screenshot on WhatsApp',
    areasEyebrow: 'Interactive Coverage',
    areasTitle: 'Serving Mauripur & Across Karachi',
    areasText: 'Click any neighborhood below to check doorstep availability and book a visit:',
    areas: [
      'Mauripur',
      'Hawks Bay Road',
      'Musharaf Colony',
      'Keamari',
      'Baldia Town',
      'SITE Area',
      'Lyari',
      'Orangi Town',
      'Clifton / DHA',
      'Gulshan / Nazimabad',
    ],
    areaSelectedPrefix: 'Same-day & scheduled technician visits available in',
    areaBookBtn: 'Book visit in',
    areasNote: 'Not listed? Message us your location — we cover most Karachi neighborhoods.',
    faqTitle: 'Frequently Asked Questions',
    faq: [
      [
        'How much does solar installation cost in Karachi?',
        'Price depends on your appliance load, inverter capacity, and battery choice. Use our Solar Load Calculator above and send the summary on WhatsApp or Gmail for an exact quote.',
      ],
      [
        'Do you repair refrigerators and deep freezers at home?',
        'Yes! We handle gas charging, compressor replacement, thermostat issues, fan motors, and inverter PCB faults for single-door, double-door, and deep freezers at your doorstep.',
      ],
      [
        'How can I pay for services or advance bookings?',
        `You can pay via Easypaisa (${SITE.easypaisa}) or Meezan Bank (${SITE.meezanBank}) under Muhammad Rashid, or cash on completion, and share the receipt on WhatsApp.`,
      ],
      [
        'Why should I wash my solar panels regularly?',
        'Karachi dust and sea breeze residue block sunlight on the glass. Regular soft washing restores lost power output and keeps panels efficient.',
      ],
      [
        'Do you service both inverter and non-inverter ACs?',
        'Yes, we service and repair all major split, inverter, and window AC brands — including master wash, leakage check, and refrigerant gas refilling.',
      ],
    ],
    contactEyebrow: 'Get In Touch',
    contactTitle: 'Contact Muhammad Rashid',
    addrH: 'Workshop Address',
    addr: 'Musharaf Colony, Hawks Bay Road, Mauripur, Karachi',
    map: 'Open in Google Maps',
    phoneH: 'Call / WhatsApp',
    emailH: 'Gmail / Email',
    copyBtn: 'Copy',
    copied: 'Copied to clipboard!',
    rights: 'All rights reserved.',
    floating: 'WhatsApp',
    backTop: 'Back to top',
  },
  ur: {
    dir: 'rtl',
    switch: 'English',
    brandFirst: 'راشد',
    brandSecond: ' سولر',
    nav: [
      ['services', 'خدمات'],
      ['calculator', 'کیلکولیٹر'],
      ['about', 'راشد'],
      ['payments', 'ادائیگی'],
      ['areas', 'علاقے'],
      ['contact', 'رابطہ'],
    ],
    call: 'ابھی کال کریں',
    whatsapp: 'واٹس ایپ کریں',
    eyebrow: 'مواری پور، ہاکس بے روڈ، کراچی',
    h1: 'کراچی میں سولر، اے سی اور فریج کی ماہر سروس۔',
    lead: 'مکمل سولر انسٹالیشن، ہائبرڈ انورٹر ریپئرنگ، پینل واش، اسپلٹ اور ونڈو اے سی سروس، اور ریفریجریٹر کی مرمت آپ کے دروازے پر — محمد راشد کی براہِ راست نگرانی میں۔',
    cta1: 'واٹس ایپ پر مفت کوٹیشن',
    cta2: 'خدمات دیکھیں',
    heroModes: [
      { id: 'solar', icon: '☀', label: 'سولر اور انورٹر', badge: 'سولر پاور سسٹم', note: 'روف ٹاپ سولر، ہائبرڈ انورٹر اور پینل کی صفائی' },
      { id: 'ac', icon: '❄', label: 'اے سی اور گیس', badge: 'ایئر کنڈیشننگ', note: 'اسپلٹ اور ونڈو اے سی سروس، کٹ مرمت اور گیس فلنگ' },
      { id: 'fridge', icon: '🧊', label: 'ریفریجریٹر', badge: 'فریج اور ڈیپ فریزر', note: 'کمپریسر تبدیلی، گیس چارجنگ اور پی سی بی مرمت' },
    ],
    stats: [
      ['+6', 'ماہر خدمات'],
      ['گھر اور دکان', 'رہائشی اور کمرشل'],
      ['فوری وزٹ', 'کراچی میں ہوم سروس'],
    ],
    ownerCard: {
      badge: 'بانی اور لیڈ ٹیکنیشن',
      name: 'محمد راشد',
      location: 'مشرف کالونی، مواری پور، کراچی',
      bio: 'سولر سسٹم، ہائبرڈ انورٹر، اے سی اور ریفریجریٹر کی مرمت کے ماہر۔',
      alt: 'محمد راشد اپنی کراچی ورکشاپ میں سولر پینلز، اے سی اور فریج کے ساتھ موجود ہیں',
      waBtn: 'واٹس ایپ چیٹ',
      emailBtn: 'ای میل کریں',
    },
    showcaseEyebrow: 'ہمارا کام اور آلات',
    showcaseTitle: 'سولر، اے سی اور ریفریجریٹر سروسز',
    showcaseCards: [
      {
        id: 'solar',
        cat: 'solar',
        badge: 'سولر انرجی',
        title: 'سولر پینلز اور ہائبرڈ انورٹر',
        desc: 'معیاری مونو کرسٹلائن پینل انسٹالیشن، وائرنگ اور صفائی۔',
        imgAlt: 'دھوپ میں نصب جدید سولر پینلز',
      },
      {
        id: 'ac',
        cat: 'ac',
        badge: 'ایئر کنڈیشنر',
        title: 'اسپلٹ اور انورٹر اے سی سروس',
        desc: 'پریشر واش سروس، گیس فلنگ اور کولنگ چیک اپ۔',
        imgAlt: 'دیوار پر نصب جدید اسپلٹ انورٹر اے سی',
      },
      {
        id: 'fridge',
        cat: 'fridge',
        badge: 'ریفریجریشن',
        title: 'فریج اور ڈیپ فریزر مرمت',
        desc: 'کمپریسر تبدیلی، گیس چارجنگ اور انورٹر کارڈ ریپئرنگ۔',
        imgAlt: 'جدید اسٹینلیس اسٹیل ڈبل ڈور ریفریجریٹر',
      },
    ],
    svcEyebrow: 'ہم کیا کرتے ہیں',
    svcTitle: 'ہماری خدمات',
    svcSubtitle: 'سولر، اے سی اور ریفریجریٹر کی خدمات دیکھنے کے لیے کیٹیگری منتخب کریں۔',
    categories: [
      { id: 'all', label: 'تمام خدمات', count: 6 },
      { id: 'solar', label: 'سولر اور انورٹر', count: 4 },
      { id: 'ac', label: 'اے سی سروس', count: 1 },
      { id: 'fridge', label: 'ریفریجریٹر', count: 1 },
    ],
    svcCta: 'واٹس ایپ پر پوچھیں',
    svcQuoteBtn: 'بُک / اندازہ کریں',
    services: [
      {
        id: 'solar-install',
        cat: 'solar',
        icon: '☀',
        tag: 'سولر',
        title: 'سولر انسٹالیشن',
        text: 'گھروں، دکانوں اور دفاتر کے لیے مکمل سولر سسٹم ڈیزائننگ اور انسٹالیشن — پینلز، مضبوط اسٹرکچر، وائرنگ اور انورٹر سیٹ اپ۔',
        msg: 'السلام علیکم راشد بھائی، مجھے سولر انسٹالیشن کی کوٹیشن چاہیے۔',
      },
      {
        id: 'inverter-repair',
        cat: 'solar',
        icon: '⚡',
        tag: 'انورٹر',
        title: 'انورٹر ریپئرنگ اور سیٹ اپ',
        text: 'ہائبرڈ اور سولر انورٹر کی خرابی کی تشخیص، مرمت، تبدیلی اور بیٹری و لوڈ کے مطابق نیا سیٹ اپ۔',
        msg: 'السلام علیکم راشد بھائی، مجھے انورٹر کی ریپئرنگ یا انسٹالیشن چاہیے۔',
      },
      {
        id: 'panel-wash',
        cat: 'solar',
        icon: '✦',
        tag: 'صفائی',
        title: 'سولر پینل واش',
        text: 'سمندری ہوا اور مٹی صاف کرنے کے لیے پروفیشنل صفائی تاکہ آپ کا سولر سسٹم روزانہ بہترین بجلی بنائے۔',
        msg: 'السلام علیکم راشد بھائی، مجھے سولر پینل واش بُک کرنا ہے۔',
      },
      {
        id: 'solar-repair',
        cat: 'solar',
        icon: '⚙',
        tag: 'مرمت',
        title: 'سولر سسٹم کی مرمت',
        text: 'کم پیداوار، کنیکٹرز، بریکر، چارج کنٹرولر اور وائرنگ کے مسائل کا محفوظ اور پائیدار حل۔',
        msg: 'السلام علیکم راشد بھائی، میرے سولر سسٹم کی مرمت کرانی ہے۔',
      },
      {
        id: 'ac-service',
        cat: 'ac',
        icon: '❄',
        tag: 'کولنگ • اے سی',
        title: 'اے سی ریپئرنگ، گیس اور سروس',
        text: 'اسپلٹ، انورٹر اور ونڈو اے سی کی ماسٹر سروس، R22/R410A/R32 گیس فلنگ، کٹ اور کمپریسر کی مرمت۔',
        msg: 'السلام علیکم راشد بھائی، مجھے اے سی سروس یا گیس فلنگ چاہیے۔',
      },
      {
        id: 'fridge-repair',
        cat: 'fridge',
        icon: '🧊',
        tag: 'ریفریجریشن',
        title: 'فریج اور ڈیپ فریزر ریپئرنگ',
        text: 'گھر بیٹھے فریج اور ڈیپ فریزر کی چیکنگ، کمپریسر کی تبدیلی، گیس چارجنگ، تھرموسٹیٹ اور انورٹر کارڈ کی مرمت۔',
        msg: 'السلام علیکم راشد بھائی، مجھے فریج یا ڈیپ فریزر کی مرمت کرانی ہے۔',
      },
    ],
    calcEyebrow: 'انٹرایکٹو ٹول',
    calcTitle: 'سولر لوڈ کیلکولیٹر اور فوری بُکنگ',
    calcLead: 'اپنے گھر کے آلات کے مطابق سولر سسٹم کا اندازہ لگائیں یا براہِ راست محمد راشد کو سروس کی درخواست بھیجیں۔',
    calcTabs: {
      solar: 'سولر لوڈ کیلکولیٹر',
      booking: 'فوری سروس بُکنگ',
    },
    presetsLabel: 'تیار سیٹ اپ:',
    loadLabel: 'کل متوقع لوڈ',
    loadMeterLabel: 'سسٹم لوڈ میٹر',
    recSystemLabel: 'تجویز کردہ سسٹم',
    panelsLabel: 'تخمینی 585W پینلز',
    inverterLabel: 'موزوں انورٹر',
    sendEstimateWa: 'واٹس ایپ پر کوٹیشن لیں',
    sendEstimateMail: 'راشد کو ای میل کریں',
    resetBtn: 'ری سیٹ',
    bookingForm: {
      name: 'آپ کا نام',
      namePh: 'مثلاً طارق احمد',
      phone: 'فون / واٹس ایپ',
      phonePh: 'مثلاً 0300 1234567',
      service: 'مطلوبہ سروس',
      area: 'کراچی کا علاقہ',
      notes: 'مسئلہ یا تفصیل',
      notesPh: 'اپنے اے سی، فریج یا سولر کا مسئلہ لکھیں...',
      sendWa: 'واٹس ایپ پر بُک کریں',
      sendMail: 'جی میل سے بھیجیں',
    },
    aboutEyebrow: 'ماہر ٹیکنیشن سے ملیں',
    aboutTitle: 'محمد راشد کا قابلِ اعتماد کام',
    aboutText:
      'مشرف کالونی، مواری پور میں واقع راشد سولر اینڈ الیکٹرانکس میں ہر کام ذاتی تجربے اور دیانتداری سے کیا جاتا ہے۔ چاہے گھر پر سولر لگوانا ہو، انورٹر ٹھیک کرانا ہو، کراچی کی گرمی میں اے سی سروس کرانی ہو یا فریج کی مرمت — آپ براہِ راست محمد راشد سے رابطے میں رہتے ہیں۔',
    aboutPoints: [
      'محمد راشد کا براہِ راست معائنہ — کوئی اضافی کمیشن نہیں',
      'ورکشاپ میں سولر، اے سی اور فریج کے مکمل اوزار اور پرزے دستیاب',
      'کام شروع کرنے سے پہلے واضح اور مناسب قیمت',
    ],
    procEyebrow: 'آسان طریقہ',
    procTitle: 'طریقہ کار',
    steps: [
      ['پیغام یا آن لائن بُکنگ', 'اپنی سروس منتخب کریں یا کیلکولیٹر کے ذریعے واٹس ایپ یا ای میل پر تفصیل بھیجیں۔'],
      ['معائنہ اور واضح قیمت', 'ہم سولر، اے سی یا فریج کا معائنہ کر کے کام سے پہلے حتمی قیمت بتاتے ہیں۔'],
      ['معیاری تکمیل', 'ہمارا ٹیکنیشن صفائی سے کام مکمل کرتا ہے اور دیکھ بھال کا طریقہ بتاتا ہے۔'],
    ],
    whyTitle: 'راشد سولر کیوں؟',
    why: [
      ['مواری پور کی مقامی ٹیم', 'ہاکس بے روڈ پر موجود — مغربی اور وسطی کراچی میں تیز سروس۔'],
      ['واضح اور ایماندار قیمت', 'کوئی خفیہ چارجز نہیں۔ کام سے پہلے قیمت کی منظوری لی جاتی ہے۔'],
      ['سولر، اے سی اور فریج کے ماہر', 'بجلی اور کولنگ کے تمام آلات کے لیے ایک قابلِ اعتماد ورکشاپ۔'],
    ],
    payEyebrow: 'آسان اور محفوظ ادائیگی',
    payTitle: 'ادائیگی کے طریقے',
    payLead: 'سروس، پرزہ جات، گیس فلنگ یا سولر انسٹالیشن کی ادائیگی ایزی پیسہ یا میزان بینک کے ذریعے کریں اور اسکرین شاٹ واٹس ایپ پر بھیجیں۔',
    payAccountTitle: 'اکاؤنٹ کا نام',
    payNumberLabel: 'ایزی پیسہ اکاؤنٹ / موبائل نمبر',
    payBankLabel: 'میزان بینک اکاؤنٹ نمبر',
    payEasypaisaTag: 'موبائل والیٹ • فوری ٹرانسفر',
    payMeezanTag: 'بینک ٹرانسفر • آئی بی ایف ٹی',
    payReceiptBtn: 'ادائیگی کا اسکرین شاٹ واٹس ایپ کریں',
    areasEyebrow: 'سروس ایریا',
    areasTitle: 'مواری پور اور پورے کراچی میں سروس',
    areasText: 'اپنے علاقے پر کلک کریں اور ہوم وزٹ کی دستیابی دیکھیں:',
    areas: [
      'مواری پور',
      'ہاکس بے روڈ',
      'مشرف کالونی',
      'کیماڑی',
      'بلدیہ ٹاؤن',
      'سائٹ ایریا',
      'لیاری',
      'اورنگی ٹاؤن',
      'کلفٹن / ڈی ایچ اے',
      'گلشن / ناظم آباد',
    ],
    areaSelectedPrefix: 'اس علاقے میں اسی دن اور شیڈول وزٹ دستیاب ہے:',
    areaBookBtn: 'وزٹ بُک کریں:',
    areasNote: 'آپ کا علاقہ فہرست میں نہیں؟ ہمیں پیغام کریں — ہم کراچی کے زیادہ تر علاقوں میں سروس دیتے ہیں۔',
    faqTitle: 'اکثر پوچھے جانے والے سوالات',
    faq: [
      [
        'کراچی میں سولر انسٹالیشن کتنے کی ہوتی ہے؟',
        'قیمت آپ کے لوڈ، انورٹر اور بیٹری کے انتخاب پر منحصر ہے۔ اوپر دیے گئے سولر لوڈ کیلکولیٹر سے حساب لگائیں اور واٹس ایپ یا ای میل پر کوٹیشن حاصل کریں۔',
      ],
      [
        'کیا آپ گھر پر فریج اور ڈیپ فریزر کی مرمت کرتے ہیں؟',
        'جی ہاں! ہم گھر پر آ کر فریج اور ڈیپ فریزر کی گیس چارجنگ، کمپریسر تبدیلی، تھرموسٹیٹ اور انورٹر کارڈ کی مرمت کرتے ہیں۔',
      ],
      [
        'سروس یا ایڈوانس کی ادائیگی کیسے کی جا سکتی ہے؟',
        `آپ محمد راشد کے نام ایزی پیسہ (${SITE.easypaisa}) یا میزان بینک (${SITE.meezanBank}) میں ادائیگی کر کے اسکرین شاٹ واٹس ایپ کر سکتے ہیں۔`,
      ],
      [
        'سولر پینلز کی باقاعدہ صفائی کیوں ضروری ہے؟',
        'کراچی کی مٹی اور سمندری نمی پینلز پر جم کر دھوپ روکتی ہے۔ باقاعدہ صفائی سے سسٹم کی بجلی کی پیداوار برقرار رہتی ہے۔',
      ],
      [
        'کیا آپ انورٹر اور سادہ دونوں اے سی ٹھیک کرتے ہیں؟',
        'جی ہاں، ہم ہر برانڈ کے اسپلٹ، انورٹر اور ونڈو اے سی کی ماسٹر واش، لیکج چیک اور گیس فلنگ کرتے ہیں۔',
      ],
    ],
    contactEyebrow: 'رابطہ کریں',
    contactTitle: 'محمد راشد سے رابطہ',
    addrH: 'ورکشاپ کا پتہ',
    addr: 'مشرف کالونی، ہاکس بے روڈ، مواری پور، کراچی',
    map: 'گوگل میپس میں کھولیں',
    phoneH: 'کال / واٹس ایپ',
    emailH: 'جی میل / ای میل',
    copyBtn: 'کاپی کریں',
    copied: 'کاپی ہو گیا!',
    rights: 'جملہ حقوق محفوظ ہیں۔',
    floating: 'واٹس ایپ',
    backTop: 'اوپر جائیں',
  },
}

const recommendSystem = (watts) => {
  if (watts <= 1200) return { kw: '2 kW', inverter: '2kW–3kW Hybrid', panels: 4 }
  if (watts <= 2400) return { kw: '3 kW', inverter: '3.2kW Hybrid', panels: 6 }
  if (watts <= 4000) return { kw: '5 kW', inverter: '5kW–6kW Hybrid', panels: 9 }
  if (watts <= 6500) return { kw: '8 kW', inverter: '8kW Hybrid', panels: 14 }
  return { kw: '10+ kW', inverter: '10kW–12kW Hybrid', panels: Math.max(18, Math.ceil((watts * 1.25) / 585)) }
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'en'
    } catch {
      return 'en'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [heroMode, setHeroMode] = useState('solar')
  const [heroPaused, setHeroPaused] = useState(false)
  const [serviceCat, setServiceCat] = useState('all')
  const [calcTab, setCalcTab] = useState('solar')
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(APPLIANCES.map((a) => [a.id, a.defaultQty])),
  )
  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    service: 'Solar Installation',
    area: 'Mauripur',
    notes: '',
  })
  const [selectedArea, setSelectedArea] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const [toast, setToast] = useState('')

  const t = T[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang, t.dir])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sectionIo = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-38% 0px -55% 0px' },
    )
    ;['services', 'calculator', 'about', 'payments', 'areas', 'contact'].forEach((id) => {
      const el = document.getElementById(id)
      el && sectionIo.observe(el)
    })

    const revealIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            revealIo.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => revealIo.observe(el))

    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      sectionIo.disconnect()
      revealIo.disconnect()
    }
  }, [lang, serviceCat, calcTab])

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (heroPaused || reduced) return undefined
    const modes = ['solar', 'ac', 'fridge']
    const timer = window.setInterval(() => {
      setHeroMode((prev) => modes[(modes.indexOf(prev) + 1) % modes.length])
    }, 5500)
    return () => window.clearInterval(timer)
  }, [heroPaused])

  const totalWatts = useMemo(
    () => APPLIANCES.reduce((sum, item) => sum + item.watts * (quantities[item.id] || 0), 0),
    [quantities],
  )
  const systemRec = useMemo(() => recommendSystem(totalWatts), [totalWatts])
  const loadPercent = Math.min(100, Math.round((totalWatts / 8000) * 100))

  const filteredServices = useMemo(
    () => (serviceCat === 'all' ? t.services : t.services.filter((s) => s.cat === serviceCat)),
    [t.services, serviceCat],
  )

  const currentModeInfo = t.heroModes.find((m) => m.id === heroMode) || t.heroModes[0]
  const closeMenu = () => setMenuOpen(false)

  const copyText = async (value) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setToast(`${t.copied} (${value})`)
    window.setTimeout(() => setToast(''), 2600)
  }

  const updateQty = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(30, (prev[id] || 0) + delta)),
    }))
  }

  const applyPreset = (preset) => setQuantities(preset.qty)
  const resetCalc = () => setQuantities(Object.fromEntries(APPLIANCES.map((a) => [a.id, a.defaultQty])))

  const estimateSummaryText = () => {
    const lines = APPLIANCES.filter((a) => quantities[a.id] > 0).map(
      (a) => `- ${quantities[a.id]}x ${lang === 'ur' ? a.ur : a.en} (${quantities[a.id] * a.watts}W)`,
    )
    return [
      `Hello Muhammad Rashid (${SITE.name}),`,
      `I used your Solar Load Calculator:`,
      ...lines,
      `Total Load: ${totalWatts} W`,
      `Recommended System: ${systemRec.kw} (${systemRec.inverter}, ~${systemRec.panels} panels)`,
      `Please share a quote.`,
    ].join('\n')
  }

  const bookingMessageText = () =>
    [
      `Hello Muhammad Rashid (${SITE.name}),`,
      `Service: ${booking.service}`,
      `Area: ${booking.area}`,
      booking.name ? `Name: ${booking.name}` : null,
      booking.phone ? `Phone: ${booking.phone}` : null,
      booking.notes ? `Details: ${booking.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

  const handleSelectServiceForBooking = (serviceTitle) => {
    setBooking((prev) => ({ ...prev, service: serviceTitle }))
    setCalcTab('booking')
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleShowcaseFilter = (cat) => {
    setServiceCat(cat)
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  const activeAreaName = t.areas[selectedArea] || t.areas[0]

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={scrolled ? 'header scrolled' : 'header'}>
        <div className="header-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label={`${SITE.name} – home`}>
            <span className="brand-mark" aria-hidden="true">
              ☀
            </span>
            <span>
              {t.brandFirst}
              <span>{t.brandSecond}</span>
            </span>
          </a>

          <nav id="primary-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary">
            {t.nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'active' : undefined}
                aria-current={active === id ? 'true' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-button"
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              lang={lang === 'en' ? 'ur' : 'en'}
            >
              {t.switch}
            </button>
            <a className="call-button" href={`tel:+${SITE.whatsapp}`}>
              {t.call}
            </a>
            <button
              type="button"
              className="menu-button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* HERO SECTION */}
        <section
          className="hero"
          id="top"
          aria-labelledby="hero-title"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          <div className="hero-bg-layers" aria-hidden="true">
            {Object.entries(BG_IMAGES).map(([key, src]) => (
              <div
                key={key}
                className={heroMode === key ? 'hero-bg-slide active' : 'hero-bg-slide'}
                style={{ backgroundImage: `url(${src})` }}
              />
            ))}
            <div className="hero-bg-overlay" />
            <div className="hero-glow-orb" />
          </div>

          <div className="hero-inner">
            <div className="hero-copy anim-enter">
              <p className="eyebrow">
                <span /> {t.eyebrow}
              </p>
              <h1 id="hero-title">{t.h1}</h1>
              <p className="hero-description">{t.lead}</p>

              <div className="hero-mode-switcher" role="tablist" aria-label="Featured categories">
                {t.heroModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={heroMode === mode.id}
                    className={heroMode === mode.id ? 'hero-pill active' : 'hero-pill'}
                    onClick={() => {
                      setHeroMode(mode.id)
                      setHeroPaused(true)
                    }}
                  >
                    <span aria-hidden="true">{mode.icon}</span>
                    <span>{mode.label}</span>
                  </button>
                ))}
              </div>
              <p className="hero-mode-note">
                <strong>{currentModeInfo.badge}:</strong> {currentModeInfo.note}
              </p>

              <div className="hero-actions">
                <a
                  className="primary-button"
                  href={wa(`Hi Muhammad Rashid, I need a quote for ${currentModeInfo.label}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.cta1} <span aria-hidden="true">→</span>
                </a>
                <a className="secondary-button" href="#calculator">
                  {t.calcTabs.solar}
                </a>
                <a className="text-button" href="#payments">
                  {t.payTitle} <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="hero-stats">
                {t.stats.map(([a, b]) => (
                  <div key={b}>
                    <strong>{a}</strong>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="hero-owner-card anim-enter-delay" aria-label={t.ownerCard.name}>
              <div className="owner-photo-wrap">
                <img src="/images/rashid.jpg" alt={t.ownerCard.alt} loading="eager" />
                <span className="owner-badge">{t.ownerCard.badge}</span>
              </div>
              <div className="owner-info">
                <h2>{t.ownerCard.name}</h2>
                <p className="owner-loc">{t.ownerCard.location}</p>
                <p className="owner-bio">{t.ownerCard.bio}</p>
                <div className="owner-meta">
                  <button type="button" className="meta-chip" onClick={() => copyText(SITE.email)}>
                    ✉ <span dir="ltr">{SITE.email}</span>
                  </button>
                  <button type="button" className="meta-chip" onClick={() => copyText(SITE.phoneDisplay)}>
                    ☎ <span dir="ltr">{SITE.phoneDisplay}</span>
                  </button>
                </div>
                <div className="owner-actions">
                  <a
                    className="owner-wa"
                    href={wa('Assalam-o-Alaikum Rashid bhai, I saw your website and need assistance.')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.ownerCard.waBtn}
                  </a>
                  <a
                    className="owner-mail"
                    href={mail('Service Inquiry - Rashid Solar', 'Assalam-o-Alaikum Muhammad Rashid,\n\nI would like to inquire about...')}
                  >
                    {t.ownerCard.emailBtn}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* VISUAL SHOWCASE STRIP: SOLAR, AC & REFRIGERATOR IMAGES */}
        <section className="section showcase-section" aria-labelledby="showcase-title">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow dark">
                <span /> {t.showcaseEyebrow}
              </p>
              <h2 id="showcase-title">{t.showcaseTitle}</h2>
            </div>
          </div>

          <div className="showcase-grid">
            {t.showcaseCards.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="showcase-card reveal"
                style={{ '--delay': `${idx * 90}ms` }}
                onClick={() => handleShowcaseFilter(item.cat)}
              >
                <div className="showcase-img-wrap">
                  <img src={BG_IMAGES[item.id]} alt={item.imgAlt} loading="lazy" />
                  <span className="showcase-pill">{item.badge}</span>
                </div>
                <div className="showcase-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SERVICES WITH CLEAR PHOTO HEADERS & FILTER TABS */}
        <section className="section" id="services" aria-labelledby="svc-title">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow dark">
                <span /> {t.svcEyebrow}
              </p>
              <h2 id="svc-title">{t.svcTitle}</h2>
              <p className="section-sub">{t.svcSubtitle}</p>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Service categories">
              {t.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={serviceCat === cat.id}
                  className={serviceCat === cat.id ? 'filter-tab active' : 'filter-tab'}
                  onClick={() => setServiceCat(cat.id)}
                >
                  {cat.label}
                  <span className="tab-count">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="service-grid">
            {filteredServices.map((svc, idx) => (
              <article
                className="service-card reveal"
                style={{ '--delay': `${(idx % 3) * 80}ms` }}
                key={svc.id}
              >
                <div className="service-media">
                  <img src={BG_IMAGES[svc.cat]} alt={svc.title} loading="lazy" />
                  <span className="service-icon" aria-hidden="true">
                    {svc.icon}
                  </span>
                  <span className="service-tag">{svc.tag}</span>
                </div>
                <div className="service-body">
                  <h3>{svc.title}</h3>
                  <p>{svc.text}</p>
                  <div className="service-card-actions">
                    <a className="card-wa" href={wa(svc.msg)} target="_blank" rel="noopener noreferrer">
                      {t.svcCta} <span aria-hidden="true">→</span>
                    </a>
                    <button
                      type="button"
                      className="card-book"
                      onClick={() => handleSelectServiceForBooking(svc.title)}
                    >
                      {t.svcQuoteBtn}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE CALCULATOR & BOOKING */}
        <section className="section calc-section" id="calculator" aria-labelledby="calc-title">
          <div className="calc-shell reveal">
            <div className="calc-header">
              <div>
                <p className="eyebrow dark">
                  <span /> {t.calcEyebrow}
                </p>
                <h2 id="calc-title">{t.calcTitle}</h2>
                <p className="section-sub">{t.calcLead}</p>
              </div>
              <div className="calc-mode-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={calcTab === 'solar'}
                  className={calcTab === 'solar' ? 'calc-tab active' : 'calc-tab'}
                  onClick={() => setCalcTab('solar')}
                >
                  ☀ {t.calcTabs.solar}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={calcTab === 'booking'}
                  className={calcTab === 'booking' ? 'calc-tab active' : 'calc-tab'}
                  onClick={() => setCalcTab('booking')}
                >
                  🛠 {t.calcTabs.booking}
                </button>
              </div>
            </div>

            {calcTab === 'solar' ? (
              <div className="calc-grid">
                <div className="calc-controls">
                  <div className="preset-bar">
                    <span>{t.presetsLabel}</span>
                    {PRESETS.map((p) => (
                      <button key={p.id} type="button" className="preset-btn" onClick={() => applyPreset(p)}>
                        {lang === 'ur' ? p.ur : p.en}
                      </button>
                    ))}
                    <button type="button" className="preset-btn ghost" onClick={resetCalc}>
                      {t.resetBtn}
                    </button>
                  </div>

                  <div className="appliance-list">
                    {APPLIANCES.map((app) => {
                      const count = quantities[app.id] || 0
                      return (
                        <div key={app.id} className={count > 0 ? 'appliance-row active' : 'appliance-row'}>
                          <div className="appliance-meta">
                            <span className="app-icon" aria-hidden="true">
                              {app.icon}
                            </span>
                            <div>
                              <strong>{lang === 'ur' ? app.ur : app.en}</strong>
                              <small>{app.watts}W</small>
                            </div>
                          </div>
                          <div className="qty-controls">
                            <button
                              type="button"
                              aria-label={`Decrease ${app.en}`}
                              onClick={() => updateQty(app.id, -1)}
                              disabled={count === 0}
                            >
                              −
                            </button>
                            <span className="qty-val">{count}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${app.en}`}
                              onClick={() => updateQty(app.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="calc-summary">
                  <div className="summary-bg" style={{ backgroundImage: `url(${BG_IMAGES.solar})` }} aria-hidden="true" />
                  <div className="summary-content">
                    <div>
                      <div className="summary-metric">
                        <span>{t.loadLabel}</span>
                        <strong dir="ltr">{totalWatts.toLocaleString()} W</strong>
                      </div>
                      <div className="load-meter-wrap" aria-label={t.loadMeterLabel}>
                        <div className="load-meter-track">
                          <div className="load-meter-fill" style={{ width: `${loadPercent}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="summary-cards">
                      <div>
                        <span>{t.recSystemLabel}</span>
                        <strong dir="ltr">{systemRec.kw}</strong>
                      </div>
                      <div>
                        <span>{t.panelsLabel}</span>
                        <strong dir="ltr">~{systemRec.panels}</strong>
                      </div>
                      <div>
                        <span>{t.inverterLabel}</span>
                        <strong dir="ltr">{systemRec.inverter}</strong>
                      </div>
                    </div>

                    <div className="summary-actions">
                      <a
                        className="primary-button"
                        href={wa(estimateSummaryText())}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.sendEstimateWa} →
                      </a>
                      <a
                        className="summary-mail"
                        href={mail(`Solar Quote Request (${systemRec.kw})`, estimateSummaryText())}
                      >
                        {t.sendEstimateMail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="booking-grid">
                <form
                  className="booking-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    window.open(wa(bookingMessageText()), '_blank', 'noopener,noreferrer')
                  }}
                >
                  <label>
                    <span>{t.bookingForm.name}</span>
                    <input
                      type="text"
                      value={booking.name}
                      onChange={(e) => setBooking((p) => ({ ...p, name: e.target.value }))}
                      placeholder={t.bookingForm.namePh}
                    />
                  </label>
                  <label>
                    <span>{t.bookingForm.phone}</span>
                    <input
                      type="tel"
                      dir="ltr"
                      value={booking.phone}
                      onChange={(e) => setBooking((p) => ({ ...p, phone: e.target.value }))}
                      placeholder={t.bookingForm.phonePh}
                    />
                  </label>
                  <label>
                    <span>{t.bookingForm.service}</span>
                    <select
                      value={booking.service}
                      onChange={(e) => setBooking((p) => ({ ...p, service: e.target.value }))}
                    >
                      {t.services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t.bookingForm.area}</span>
                    <select
                      value={booking.area}
                      onChange={(e) => setBooking((p) => ({ ...p, area: e.target.value }))}
                    >
                      {t.areas.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="full-width">
                    <span>{t.bookingForm.notes}</span>
                    <textarea
                      rows="3"
                      value={booking.notes}
                      onChange={(e) => setBooking((p) => ({ ...p, notes: e.target.value }))}
                      placeholder={t.bookingForm.notesPh}
                    />
                  </label>
                  <div className="booking-actions full-width">
                    <button type="submit" className="primary-button">
                      {t.bookingForm.sendWa} →
                    </button>
                    <a
                      className="secondary-dark-button"
                      href={mail(`Service Request: ${booking.service}`, bookingMessageText())}
                    >
                      {t.bookingForm.sendMail} ({SITE.email})
                    </a>
                  </div>
                </form>

                <div className="booking-preview">
                  <div
                    className="booking-preview-bg"
                    style={{
                      backgroundImage: `url(${
                        booking.service.toLowerCase().includes('ac') || booking.service.includes('اے سی')
                          ? BG_IMAGES.ac
                          : booking.service.toLowerCase().includes('refrigerator') ||
                              booking.service.toLowerCase().includes('fridge') ||
                              booking.service.includes('فریج')
                            ? BG_IMAGES.fridge
                            : BG_IMAGES.solar
                      })`,
                    }}
                    aria-hidden="true"
                  />
                  <div className="booking-preview-content">
                    <span className="preview-kicker">{SITE.name}</span>
                    <h3>{booking.service}</h3>
                    <p>{booking.area}</p>
                    <div className="preview-contact">
                      <span>{SITE.owner}</span>
                      <span dir="ltr">{SITE.phoneDisplay}</span>
                      <span dir="ltr">{SITE.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* MEET MUHAMMAD RASHID */}
        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="about-grid reveal">
            <div className="about-visual">
              <img src="/images/rashid.jpg" alt={t.ownerCard.alt} loading="lazy" />
              <div className="about-visual-caption">
                <strong>{SITE.owner}</strong>
                <span>{t.ownerCard.badge}</span>
              </div>
            </div>
            <div className="about-copy">
              <p className="eyebrow dark">
                <span /> {t.aboutEyebrow}
              </p>
              <h2 id="about-title">{t.aboutTitle}</h2>
              <p className="about-text">{t.aboutText}</p>
              <ul className="about-points">
                {t.aboutPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="about-cta-row">
                <a
                  className="primary-button"
                  href={wa('Assalam-o-Alaikum Muhammad Rashid, I want to book an inspection.')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.ownerCard.waBtn} →
                </a>
                <a className="secondary-dark-button" href={`mailto:${SITE.email}`} dir="ltr">
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PAYMENTS SECTION: EASYPAISA & MEEZAN BANK */}
        <section className="section payments-section" id="payments" aria-labelledby="pay-title">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow dark">
                <span /> {t.payEyebrow}
              </p>
              <h2 id="pay-title">{t.payTitle}</h2>
              <p className="section-sub">{t.payLead}</p>
            </div>
          </div>

          <div className="payment-grid">
            <article className="payment-card easypaisa reveal">
              <div className="payment-top">
                <span className="payment-brand-badge ep">easypaisa</span>
                <span className="payment-tag">{t.payEasypaisaTag}</span>
              </div>
              <div className="payment-details">
                <div>
                  <small>{t.payAccountTitle}</small>
                  <strong>{SITE.owner}</strong>
                </div>
                <div>
                  <small>{t.payNumberLabel}</small>
                  <strong className="acct-num" dir="ltr">
                    {SITE.easypaisa}
                  </strong>
                </div>
              </div>
              <div className="payment-actions">
                <button type="button" className="pay-copy-btn" onClick={() => copyText(SITE.easypaisa)}>
                  {t.copyBtn} ({SITE.easypaisa})
                </button>
                <a
                  className="pay-wa-btn"
                  href={wa(`Assalam-o-Alaikum Rashid bhai, I have sent payment via Easypaisa (${SITE.easypaisa}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.payReceiptBtn} →
                </a>
              </div>
            </article>

            <article className="payment-card meezan reveal" style={{ '--delay': '100ms' }}>
              <div className="payment-top">
                <span className="payment-brand-badge mz">Meezan Bank</span>
                <span className="payment-tag">{t.payMeezanTag}</span>
              </div>
              <div className="payment-details">
                <div>
                  <small>{t.payAccountTitle}</small>
                  <strong>{SITE.owner}</strong>
                </div>
                <div>
                  <small>{t.payBankLabel}</small>
                  <strong className="acct-num" dir="ltr">
                    {SITE.meezanBank}
                  </strong>
                </div>
              </div>
              <div className="payment-actions">
                <button type="button" className="pay-copy-btn" onClick={() => copyText(SITE.meezanBank)}>
                  {t.copyBtn} ({SITE.meezanBank})
                </button>
                <a
                  className="pay-wa-btn"
                  href={wa(`Assalam-o-Alaikum Rashid bhai, I have sent payment to Meezan Bank (${SITE.meezanBank}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.payReceiptBtn} →
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS DARK BAND */}
        <section className="section dark-band" id="process" aria-labelledby="proc-title">
          <div className="reveal">
            <p className="eyebrow">
              <span /> {t.procEyebrow}
            </p>
            <h2 id="proc-title">{t.procTitle}</h2>
            <ol className="steps">
              {t.steps.map(([h, p], i) => (
                <li key={h}>
                  <span>{i + 1}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="why-title">
          <h2 id="why-title" className="reveal">
            {t.whyTitle}
          </h2>
          <div className="why-grid">
            {t.why.map(([h, p], idx) => (
              <div key={h} className="reveal" style={{ '--delay': `${idx * 80}ms` }}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COVERAGE AREAS */}
        <section className="section areas" id="areas" aria-labelledby="areas-title">
          <div className="reveal">
            <p className="eyebrow dark">
              <span /> {t.areasEyebrow}
            </p>
            <h2 id="areas-title">{t.areasTitle}</h2>
            <p className="areas-text">{t.areasText}</p>
            <div className="area-list" role="listbox" aria-label={t.areasTitle}>
              {t.areas.map((area, idx) => (
                <button
                  key={area}
                  type="button"
                  role="option"
                  aria-selected={selectedArea === idx}
                  className={selectedArea === idx ? 'area-chip active' : 'area-chip'}
                  onClick={() => setSelectedArea(idx)}
                >
                  {area}
                </button>
              ))}
            </div>
            <div className="area-status-card">
              <div>
                <span className="status-dot" aria-hidden="true" />
                <p>
                  {t.areaSelectedPrefix} <strong>{activeAreaName}</strong>
                </p>
              </div>
              <a
                className="primary-button"
                href={wa(`Hi Muhammad Rashid, I need technician visit in ${activeAreaName}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.areaBookBtn} {activeAreaName} →
              </a>
            </div>
            <p className="areas-note">{t.areasNote}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title" className="reveal">
            {t.faqTitle}
          </h2>
          <div className="faq-list reveal">
            {t.faq.map(([q, a], idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={isOpen ? 'faq-item open' : 'faq-item'} key={q}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{a}</p>}
                </div>
              )
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="reveal">
            <p className="eyebrow dark">
              <span /> {t.contactEyebrow}
            </p>
            <h2 id="contact-title">{t.contactTitle}</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card reveal">
              <h3>{t.addrH}</h3>
              <p>{t.addr}</p>
              <div className="contact-actions">
                <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer">
                  {t.map} ↗
                </a>
                <button type="button" className="copy-mini" onClick={() => copyText(t.addr)}>
                  {t.copyBtn}
                </button>
              </div>
            </div>

            <div className="contact-card reveal" style={{ '--delay': '80ms' }}>
              <h3>{t.phoneH}</h3>
              <p>
                <a href={`tel:+${SITE.whatsapp}`} dir="ltr">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <div className="contact-actions">
                <a href={wa('Hi Muhammad Rashid!')} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp} ↗
                </a>
                <button type="button" className="copy-mini" onClick={() => copyText(SITE.phoneDisplay)}>
                  {t.copyBtn}
                </button>
              </div>
            </div>

            <div className="contact-card reveal" style={{ '--delay': '160ms' }}>
              <h3>{t.emailH}</h3>
              <p>
                <a href={`mailto:${SITE.email}`} dir="ltr">
                  {SITE.email}
                </a>
              </p>
              <div className="contact-actions">
                <a href={mail('Inquiry - Rashid Solar', 'Hello Muhammad Rashid,')}>
                  {t.ownerCard.emailBtn} ↗
                </a>
                <button type="button" className="copy-mini" onClick={() => copyText(SITE.email)}>
                  {t.copyBtn}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            ☀
          </span>
          <strong>
            {SITE.name} — {SITE.owner}
          </strong>
        </a>
        <nav aria-label="Footer">
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <p className="copyright">
          © {new Date().getFullYear()} {SITE.name} ({SITE.email}) • Mauripur, Karachi. {t.rights}
        </p>
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      {scrolled && (
        <button
          type="button"
          className="back-top"
          aria-label={t.backTop}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}

      <a className="float-wa" href={wa('Hi Muhammad Rashid!')} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}>
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 3A12.8 12.8 0 0 0 5.1 22.7L3 29l6.5-2a13 13 0 1 0 6.5-24Zm0 2.4a10.5 10.5 0 0 1 8.8 16.2A10.6 10.6 0 0 1 7.3 21.4l-.3-.5-3 1 1-2.9-.5-.6A10.6 10.6 0 0 1 16 5.4Zm-5 5.1c-.3 0-.7.1-1 .4-.4.4-1.2 1.2-1.2 3s1.2 3.5 1.4 3.7c.2.3 2.5 4 6.1 5.4 3 1.2 3.6 1 4.3.9.7-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5l-2.5-1.2c-.4-.2-.7-.3-1 .2-.3.4-1.1 1.4-1.4 1.7-.3.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.2-.3.1-.5 0-.7l-1.2-2.9c-.2-.4-.5-.6-.9-.6Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  )
}
