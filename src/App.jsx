import { useEffect, useMemo, useState } from 'react'
import AdminPanel from './components/AdminPanel'
import { BG_IMAGES, loadCmsConfig, saveCmsConfig } from './data/siteData'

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
      ['estimator', 'Estimator'],
      ['about', 'Rashid'],
      ['payments', 'Payments'],
      ['areas', 'Areas'],
      ['contact', 'Contact'],
    ],
    adminBtn: 'Admin',
    call: 'Call Now',
    whatsapp: 'WhatsApp Us',
    eyebrow: 'Mauripur, Hawks Bay Road, Karachi',
    cta1: 'Free Quote on WhatsApp',
    cta2: 'Payments',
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
      { id: 'all', label: 'All Services' },
      { id: 'solar', label: 'Solar & Inverter' },
      { id: 'ac', label: 'AC Service' },
      { id: 'fridge', label: 'Refrigerators' },
    ],
    svcCta: 'Ask on WhatsApp',
    svcQuoteBtn: 'Estimate / Book',
    calcEyebrow: 'Interactive Tool',
    calcTitle: 'Solar Load Estimator & Quick Booking',
    calcLead: 'Estimate the right solar capacity for your appliances in seconds, or send a direct service booking to Muhammad Rashid.',
    calcTabs: {
      solar: 'Solar Load Estimator',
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
      ['Message or book online', 'Pick your service or use our estimator to send details via WhatsApp or Gmail.'],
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
    addrH: 'Workshop Address',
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
      ['estimator', 'کیلکولیٹر'],
      ['about', 'راشد'],
      ['payments', 'ادائیگی'],
      ['areas', 'علاقے'],
      ['contact', 'رابطہ'],
    ],
    adminBtn: 'ایڈمن',
    call: 'ابھی کال کریں',
    whatsapp: 'واٹس ایپ کریں',
    eyebrow: 'مواری پور، ہاکس بے روڈ، کراچی',
    cta1: 'واٹس ایپ پر مفت کوٹیشن',
    cta2: 'ادائیگی',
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
      { id: 'all', label: 'تمام خدمات' },
      { id: 'solar', label: 'سولر اور انورٹر' },
      { id: 'ac', label: 'اے سی سروس' },
      { id: 'fridge', label: 'ریفریجریٹر' },
    ],
    svcCta: 'واٹس ایپ پر پوچھیں',
    svcQuoteBtn: 'بُک / اندازہ کریں',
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
    addrH: 'ورکشاپ کا پتہ',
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
  const [cms, setCms] = useState(() => loadCmsConfig())
  const [adminOpen, setAdminOpen] = useState(false)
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
  const site = cms.site
  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
  const mail = (subject, body) =>
    `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const showToast = (msg) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2800)
  }

  const updateCms = (next) => {
    setCms(next)
    saveCmsConfig(next)
  }

  const scrollToSection = (id) => {
    setMenuOpen(false)
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  // Strip any #hash (like #calculator) from the URL cleanly on initial load
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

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
    ;['services', 'estimator', 'about', 'payments', 'areas', 'contact'].forEach((id) => {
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

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setAdminOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      sectionIo.disconnect()
      revealIo.disconnect()
    }
  }, [lang, serviceCat, calcTab, cms.services.length])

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

  const mappedServices = useMemo(
    () =>
      cms.services.map((s) => ({
        ...s,
        title: lang === 'ur' ? s.titleUr || s.titleEn : s.titleEn,
        text: lang === 'ur' ? s.textUr || s.textEn : s.textEn,
        tag: lang === 'ur' ? s.tagUr || s.tagEn : s.tagEn,
        msg: lang === 'ur' ? s.msgUr || s.msgEn : s.msgEn,
      })),
    [cms.services, lang],
  )

  const filteredServices = useMemo(
    () => (serviceCat === 'all' ? mappedServices : mappedServices.filter((s) => s.cat === serviceCat)),
    [mappedServices, serviceCat],
  )

  const faqs = useMemo(
    () =>
      lang === 'ur'
        ? [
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
              `آپ ${site.owner} کے نام ایزی پیسہ (${site.easypaisa}) یا میزان بینک (${site.meezanBank}) میں ادائیگی کر کے اسکرین شاٹ واٹس ایپ کر سکتے ہیں۔`,
            ],
            [
              'سولر پینلز کی باقاعدہ صفائی کیوں ضروری ہے؟',
              'کراچی کی مٹی اور سمندری نمی پینلز پر جم کر دھوپ روکتی ہے۔ باقاعدہ صفائی سے سسٹم کی بجلی کی پیداوار برقرار رہتی ہے۔',
            ],
            [
              'کیا آپ انورٹر اور سادہ دونوں اے سی ٹھیک کرتے ہیں؟',
              'جی ہاں، ہم ہر برانڈ کے اسپلٹ، انورٹر اور ونڈو اے سی کی ماسٹر واش، لیکج چیک اور گیس فلنگ کرتے ہیں۔',
            ],
          ]
        : [
            [
              'How much does solar installation cost in Karachi?',
              'Price depends on your appliance load, inverter capacity, and battery choice. Use our Solar Load Estimator above and send the summary on WhatsApp or Gmail for an exact quote.',
            ],
            [
              'Do you repair refrigerators and deep freezers at home?',
              'Yes! We handle gas charging, compressor replacement, thermostat issues, fan motors, and inverter PCB faults for single-door, double-door, and deep freezers at your doorstep.',
            ],
            [
              'How can I pay for services or advance bookings?',
              `You can pay via Easypaisa (${site.easypaisa}) or Meezan Bank (${site.meezanBank}) under ${site.owner}, or cash on completion, and share the receipt on WhatsApp.`,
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
    [lang, site],
  )

  const currentModeInfo = t.heroModes.find((m) => m.id === heroMode) || t.heroModes[0]
  const activeAreaName = t.areas[selectedArea] || t.areas[0]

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
    showToast(`${t.copied} (${value})`)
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
      `Hello ${site.owner} (${site.name}),`,
      `I used your Solar Load Estimator:`,
      ...lines,
      `Total Load: ${totalWatts} W`,
      `Recommended System: ${systemRec.kw} (${systemRec.inverter}, ~${systemRec.panels} panels)`,
      `Please share a quote.`,
    ].join('\n')
  }

  const bookingMessageText = () =>
    [
      `Hello ${site.owner} (${site.name}),`,
      `Service: ${booking.service}`,
      `Area: ${booking.area}`,
      booking.name ? `Name: ${booking.name}` : null,
      booking.phone ? `Phone: ${booking.phone}` : null,
      booking.notes ? `Details: ${booking.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (booking.name.trim() || booking.phone.trim()) {
      const entry = {
        id: `job-${Date.now()}`,
        customer: booking.name.trim() || 'Website Visitor',
        phone: booking.phone.trim() || 'WhatsApp Inquiry',
        area: booking.area,
        service: booking.service,
        amount: '',
        status: 'Pending',
        notes: booking.notes.trim(),
        date: new Date().toISOString().slice(0, 10),
      }
      updateCms({ ...cms, records: [entry, ...cms.records] })
    }
    window.open(wa(bookingMessageText()), '_blank', 'noopener,noreferrer')
  }

  const handleSelectServiceForBooking = (serviceTitle) => {
    setBooking((prev) => ({ ...prev, service: serviceTitle }))
    setCalcTab('booking')
    scrollToSection('estimator')
  }

  const handleShowcaseFilter = (cat) => {
    setServiceCat(cat)
    scrollToSection('services')
  }

  const countForCat = (catId) =>
    catId === 'all' ? mappedServices.length : mappedServices.filter((s) => s.cat === catId).length

  return (
    <div className="site-shell">
      {/* Global animated dark aurora & energy grid background (no white background) */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="aurora-blob blob-1" />
        <div className="aurora-blob blob-2" />
        <div className="aurora-blob blob-3" />
        <div className="ambient-grid" />
      </div>

      <button type="button" className="skip-link" onClick={() => scrollToSection('services')}>
        Skip to content
      </button>

      <header className={scrolled ? 'header scrolled' : 'header'}>
        <div className="header-inner">
          <button
            type="button"
            className="brand brand-btn"
            onClick={() => scrollToSection('top')}
            aria-label={`${site.name} – home`}
          >
            <span className="brand-mark" aria-hidden="true">
              ☀
            </span>
            <span>
              {t.brandFirst}
              <span>{t.brandSecond}</span>
            </span>
          </button>

          <nav id="primary-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary">
            {t.nav.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={active === id ? 'nav-btn active' : 'nav-btn'}
                aria-current={active === id ? 'true' : undefined}
                onClick={() => scrollToSection(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="admin-trigger"
              onClick={() => setAdminOpen(true)}
            >
              ⚙ {t.adminBtn}
            </button>
            <button
              type="button"
              className="lang-button"
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              lang={lang === 'en' ? 'ur' : 'en'}
            >
              {t.switch}
            </button>
            <a className="call-button" href={`tel:+${site.whatsapp}`}>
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
          </div>

          <div className="hero-inner">
            <div className="hero-copy anim-enter">
              <p className="eyebrow">
                <span /> {t.eyebrow}
              </p>
              <h1 id="hero-title">{lang === 'ur' ? cms.hero.h1Ur : cms.hero.h1En}</h1>
              <p className="hero-description">{lang === 'ur' ? cms.hero.leadUr : cms.hero.leadEn}</p>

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
                  href={wa(`Hi ${site.owner}, I need a quote for ${currentModeInfo.label}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.cta1} <span aria-hidden="true">→</span>
                </a>
                <button type="button" className="secondary-button" onClick={() => scrollToSection('estimator')}>
                  {t.calcTabs.solar}
                </button>
                <button type="button" className="text-button" onClick={() => scrollToSection('payments')}>
                  {t.cta2} <span aria-hidden="true">↓</span>
                </button>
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

            <aside className="hero-owner-card anim-enter-delay" aria-label={site.owner}>
              <div className="owner-photo-wrap">
                <img src="/images/rashid.jpg" alt={t.ownerCard.alt} loading="eager" />
                <span className="owner-badge">{t.ownerCard.badge}</span>
              </div>
              <div className="owner-info">
                <h2>{site.owner}</h2>
                <p className="owner-loc">{t.ownerCard.location}</p>
                <p className="owner-bio">{t.ownerCard.bio}</p>
                <div className="owner-meta">
                  <button type="button" className="meta-chip" onClick={() => copyText(site.email)}>
                    ✉ <span dir="ltr">{site.email}</span>
                  </button>
                  <button type="button" className="meta-chip" onClick={() => copyText(site.phoneDisplay)}>
                    ☎ <span dir="ltr">{site.phoneDisplay}</span>
                  </button>
                </div>
                <div className="owner-actions">
                  <a
                    className="owner-wa"
                    href={wa(`Assalam-o-Alaikum ${site.owner}, I saw your website and need assistance.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.ownerCard.waBtn}
                  </a>
                  <a
                    className="owner-mail"
                    href={mail(`Service Inquiry - ${site.name}`, `Assalam-o-Alaikum ${site.owner},\n\nI would like to inquire about...`)}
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
              <p className="eyebrow">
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
                className="showcase-card glass-card reveal"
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

        {/* SERVICES WITH CLEAR PHOTO HEADERS */}
        <section className="section" id="services" aria-labelledby="svc-title">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">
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
                  <span className="tab-count">{countForCat(cat.id)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="service-grid">
            {filteredServices.map((svc, idx) => (
              <article
                className="service-card glass-card reveal"
                style={{ '--delay': `${(idx % 3) * 80}ms` }}
                key={svc.id}
              >
                <div className="service-media">
                  <img src={BG_IMAGES[svc.cat] || BG_IMAGES.solar} alt={svc.title} loading="lazy" />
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

        {/* INTERACTIVE ESTIMATOR & BOOKING */}
        <section className="section calc-section" id="estimator" aria-labelledby="calc-title">
          <div className="calc-shell glass-card reveal">
            <div className="calc-header">
              <div>
                <p className="eyebrow">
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
                <form className="booking-form" onSubmit={handleBookingSubmit}>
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
                      {mappedServices.map((s) => (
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
                      className="secondary-button"
                      href={mail(`Service Request: ${booking.service}`, bookingMessageText())}
                    >
                      {t.bookingForm.sendMail} ({site.email})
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
                    <span className="preview-kicker">{site.name}</span>
                    <h3>{booking.service}</h3>
                    <p>{booking.area}</p>
                    <div className="preview-contact">
                      <span>{site.owner}</span>
                      <span dir="ltr">{site.phoneDisplay}</span>
                      <span dir="ltr">{site.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* MEET MUHAMMAD RASHID */}
        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="about-grid glass-card reveal">
            <div className="about-visual">
              <img src="/images/rashid.jpg" alt={t.ownerCard.alt} loading="lazy" />
              <div className="about-visual-caption">
                <strong>{site.owner}</strong>
                <span>{t.ownerCard.badge}</span>
              </div>
            </div>
            <div className="about-copy">
              <p className="eyebrow">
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
                  href={wa(`Assalam-o-Alaikum ${site.owner}, I want to book an inspection.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.ownerCard.waBtn} →
                </a>
                <a className="secondary-button" href={`mailto:${site.email}`} dir="ltr">
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PAYMENTS SECTION: EASYPAISA & MEEZAN BANK */}
        <section className="section payments-section" id="payments" aria-labelledby="pay-title">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">
                <span /> {t.payEyebrow}
              </p>
              <h2 id="pay-title">{t.payTitle}</h2>
              <p className="section-sub">{t.payLead}</p>
            </div>
          </div>

          <div className="payment-grid">
            <article className="payment-card glass-card easypaisa reveal">
              <div className="payment-top">
                <span className="payment-brand-badge ep">easypaisa</span>
                <span className="payment-tag">{t.payEasypaisaTag}</span>
              </div>
              <div className="payment-details">
                <div>
                  <small>{t.payAccountTitle}</small>
                  <strong>{site.owner}</strong>
                </div>
                <div>
                  <small>{t.payNumberLabel}</small>
                  <strong className="acct-num" dir="ltr">
                    {site.easypaisa}
                  </strong>
                </div>
              </div>
              <div className="payment-actions">
                <button type="button" className="pay-copy-btn" onClick={() => copyText(site.easypaisa)}>
                  {t.copyBtn} ({site.easypaisa})
                </button>
                <a
                  className="pay-wa-btn"
                  href={wa(`Assalam-o-Alaikum ${site.owner}, I have sent payment via Easypaisa (${site.easypaisa}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.payReceiptBtn} →
                </a>
              </div>
            </article>

            <article className="payment-card glass-card meezan reveal" style={{ '--delay': '100ms' }}>
              <div className="payment-top">
                <span className="payment-brand-badge mz">Meezan Bank</span>
                <span className="payment-tag">{t.payMeezanTag}</span>
              </div>
              <div className="payment-details">
                <div>
                  <small>{t.payAccountTitle}</small>
                  <strong>{site.owner}</strong>
                </div>
                <div>
                  <small>{t.payBankLabel}</small>
                  <strong className="acct-num" dir="ltr">
                    {site.meezanBank}
                  </strong>
                </div>
              </div>
              <div className="payment-actions">
                <button type="button" className="pay-copy-btn" onClick={() => copyText(site.meezanBank)}>
                  {t.copyBtn} ({site.meezanBank})
                </button>
                <a
                  className="pay-wa-btn"
                  href={wa(`Assalam-o-Alaikum ${site.owner}, I have sent payment to Meezan Bank (${site.meezanBank}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.payReceiptBtn} →
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section dark-band" id="process" aria-labelledby="proc-title">
          <div className="glass-band reveal">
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
              <div key={h} className="glass-card why-card reveal" style={{ '--delay': `${idx * 80}ms` }}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COVERAGE AREAS */}
        <section className="section areas" id="areas" aria-labelledby="areas-title">
          <div className="reveal">
            <p className="eyebrow">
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
            <div className="area-status-card glass-card">
              <div>
                <span className="status-dot" aria-hidden="true" />
                <p>
                  {t.areaSelectedPrefix} <strong>{activeAreaName}</strong>
                </p>
              </div>
              <a
                className="primary-button"
                href={wa(`Hi ${site.owner}, I need technician visit in ${activeAreaName}.`)}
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
            {faqs.map(([q, a], idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={isOpen ? 'faq-item glass-card open' : 'faq-item glass-card'} key={q}>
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
            <p className="eyebrow">
              <span /> {t.contactEyebrow}
            </p>
            <h2 id="contact-title">{t.contactTitle}</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card glass-card reveal">
              <h3>{t.addrH}</h3>
              <p>{lang === 'ur' ? site.addressUr : site.addressEn}</p>
              <div className="contact-actions">
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                  {t.map} ↗
                </a>
                <button
                  type="button"
                  className="copy-mini"
                  onClick={() => copyText(lang === 'ur' ? site.addressUr : site.addressEn)}
                >
                  {t.copyBtn}
                </button>
              </div>
            </div>

            <div className="contact-card glass-card reveal" style={{ '--delay': '80ms' }}>
              <h3>{t.phoneH}</h3>
              <p>
                <a href={`tel:+${site.whatsapp}`} dir="ltr">
                  {site.phoneDisplay}
                </a>
              </p>
              <div className="contact-actions">
                <a href={wa(`Hi ${site.owner}!`)} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp} ↗
                </a>
                <button type="button" className="copy-mini" onClick={() => copyText(site.phoneDisplay)}>
                  {t.copyBtn}
                </button>
              </div>
            </div>

            <div className="contact-card glass-card reveal" style={{ '--delay': '160ms' }}>
              <h3>{t.emailH}</h3>
              <p>
                <a href={`mailto:${site.email}`} dir="ltr">
                  {site.email}
                </a>
              </p>
              <div className="contact-actions">
                <a href={mail(`Inquiry - ${site.name}`, `Hello ${site.owner},`)}>
                  {t.ownerCard.emailBtn} ↗
                </a>
                <button type="button" className="copy-mini" onClick={() => copyText(site.email)}>
                  {t.copyBtn}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <button type="button" className="footer-brand" onClick={() => scrollToSection('top')}>
          <span className="brand-mark" aria-hidden="true">
            ☀
          </span>
          <strong>
            {site.name} — {site.owner}
          </strong>
        </button>
        <nav aria-label="Footer">
          {t.nav.map(([id, label]) => (
            <button key={id} type="button" className="footer-link-btn" onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
          <button type="button" className="footer-link-btn" onClick={() => setAdminOpen(true)}>
            ⚙ {t.adminBtn}
          </button>
        </nav>
        <p className="copyright">
          © {new Date().getFullYear()} {site.name} ({site.email}) • Mauripur, Karachi. {t.rights}
        </p>
      </footer>

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        config={cms}
        onUpdateConfig={updateCms}
        onNotify={showToast}
      />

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
          onClick={() => scrollToSection('top')}
        >
          ↑
        </button>
      )}

      <a className="float-wa" href={wa(`Hi ${site.owner}!`)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}>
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
