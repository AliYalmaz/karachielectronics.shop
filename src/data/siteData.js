export const STORAGE_KEY = 'rashid_solar_cms_v2'
export const ADMIN_PASS_KEY = 'rashid_solar_admin_pass_v1'
export const DEFAULT_PASSCODE = 'rashid8819'

export const BG_IMAGES = {
  solar: '/images/bg-solar.jpg',
  ac: '/images/bg-ac.jpg',
  fridge: '/images/bg-fridge.jpg',
}

export const DEFAULT_CONFIG = {
  site: {
    name: 'Rashid Solar',
    owner: 'Muhammad Rashid',
    whatsapp: '923008868819',
    phoneDisplay: '+92 300 8868819',
    easypaisa: '03008868819',
    meezanBank: '99840112278250',
    email: 'Muhammad.Rashid@gmail.com',
    addressEn: 'Musharaf Colony, Hawks Bay Road, Mauripur, Karachi',
    addressUr: 'مشرف کالونی، ہاکس بے روڈ، مواری پور، کراچی',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Musharaf+Colony+Hawks+Bay+Road+Mauripur+Karachi',
  },
  hero: {
    h1En: 'Solar, AC & Refrigerator Specialists in Karachi.',
    h1Ur: 'کراچی میں سولر، اے سی اور فریج کی ماہر سروس۔',
    leadEn:
      'Complete solar installation, hybrid inverter repair, panel washing, split & window AC servicing, and refrigerator repair at your doorstep — personally supervised by Muhammad Rashid.',
    leadUr:
      'مکمل سولر انسٹالیشن، ہائبرڈ انورٹر ریپئرنگ، پینل واش، اسپلٹ اور ونڈو اے سی سروس، اور ریفریجریٹر کی مرمت آپ کے دروازے پر — محمد راشد کی براہِ راست نگرانی میں۔',
  },
  services: [
    {
      id: 'solar-install',
      cat: 'solar',
      icon: '☀',
      tagEn: 'Solar',
      tagUr: 'سولر',
      titleEn: 'Solar Installation',
      titleUr: 'سولر انسٹالیشن',
      textEn:
        'Complete solar system design and installation for homes, shops and offices — panels, heavy-duty structure, DC/AC wiring and inverter setup.',
      textUr:
        'گھروں، دکانوں اور دفاتر کے لیے مکمل سولر سسٹم ڈیزائننگ اور انسٹالیشن — پینلز، مضبوط اسٹرکچر، وائرنگ اور انورٹر سیٹ اپ۔',
      msgEn: 'Hi Rashid, I want a solar installation quote.',
      msgUr: 'السلام علیکم راشد بھائی، مجھے سولر انسٹالیشن کی کوٹیشن چاہیے۔',
    },
    {
      id: 'inverter-repair',
      cat: 'solar',
      icon: '⚡',
      tagEn: 'Inverter',
      tagUr: 'انورٹر',
      titleEn: 'Inverter Repair & Setup',
      titleUr: 'انورٹر ریپئرنگ اور سیٹ اپ',
      textEn:
        'Hybrid & solar inverter fault finding, board repair, replacement and new installation with proper battery and load matching.',
      textUr:
        'ہائبرڈ اور سولر انورٹر کی خرابی کی تشخیص، مرمت، تبدیلی اور بیٹری و لوڈ کے مطابق نیا سیٹ اپ۔',
      msgEn: 'Hi Rashid, I need inverter repair or installation.',
      msgUr: 'السلام علیکم راشد بھائی، مجھے انورٹر کی ریپئرنگ یا انسٹالیشن چاہیے۔',
    },
    {
      id: 'panel-wash',
      cat: 'solar',
      icon: '✦',
      tagEn: 'Maintenance',
      tagUr: 'صفائی',
      titleEn: 'Solar Panel Wash',
      titleUr: 'سولر پینل واش',
      textEn:
        'Professional soft-brush panel cleaning to remove coastal dust and grime so your solar array produces peak output every day.',
      textUr:
        'سمندری ہوا اور مٹی صاف کرنے کے لیے پروفیشنل صفائی تاکہ آپ کا سولر سسٹم روزانہ بہترین بجلی بنائے۔',
      msgEn: 'Hi Rashid, I want to book solar panel washing.',
      msgUr: 'السلام علیکم راشد بھائی، مجھے سولر پینل واش بُک کرنا ہے۔',
    },
    {
      id: 'solar-repair',
      cat: 'solar',
      icon: '⚙',
      tagEn: 'Diagnostics',
      tagUr: 'مرمت',
      titleEn: 'Solar System Repair',
      titleUr: 'سولر سسٹم کی مرمت',
      textEn:
        'Troubleshooting low voltage output, MC4 connectors, breakers, charge controllers and wiring faults safely.',
      textUr:
        'کم پیداوار، کنیکٹرز، بریکر، چارج کنٹرولر اور وائرنگ کے مسائل کا محفوظ اور پائیدار حل۔',
      msgEn: 'Hi Rashid, my solar system needs repair.',
      msgUr: 'السلام علیکم راشد بھائی، میرے سولر سسٹم کی مرمت کرانی ہے۔',
    },
    {
      id: 'ac-service',
      cat: 'ac',
      icon: '❄',
      tagEn: 'Cooling • AC',
      tagUr: 'کولنگ • اے سی',
      titleEn: 'AC Repair, Gas & Service',
      titleUr: 'اے سی ریپئرنگ، گیس اور سروس',
      textEn:
        'Master pressure wash servicing, R22/R410A/R32 gas charging, compressor & kit repair for inverter, split and window ACs.',
      textUr:
        'اسپلٹ، انورٹر اور ونڈو اے سی کی ماسٹر سروس، R22/R410A/R32 گیس فلنگ، کٹ اور کمپریسر کی مرمت۔',
      msgEn: 'Hi Rashid, I need AC repair or gas service.',
      msgUr: 'السلام علیکم راشد بھائی، مجھے اے سی سروس یا گیس فلنگ چاہیے۔',
    },
    {
      id: 'fridge-repair',
      cat: 'fridge',
      icon: '🧊',
      tagEn: 'Refrigeration',
      tagUr: 'ریفریجریشن',
      titleEn: 'Refrigerator & Freezer Repair',
      titleUr: 'فریج اور ڈیپ فریزر ریپئرنگ',
      textEn:
        'Doorstep diagnostics, compressor replacement, gas refilling, thermostat & inverter board repair for fridges and deep freezers.',
      textUr:
        'گھر بیٹھے فریج اور ڈیپ فریزر کی چیکنگ، کمپریسر کی تبدیلی، گیس چارجنگ، تھرموسٹیٹ اور انورٹر کارڈ کی مرمت۔',
      msgEn: 'Hi Rashid, I need refrigerator or deep freezer repair.',
      msgUr: 'السلام علیکم راشد بھائی، مجھے فریج یا ڈیپ فریزر کی مرمت کرانی ہے۔',
    },
  ],
  records: [
    {
      id: 'job-101',
      customer: 'Tariq Mahmood',
      phone: '0321-2459810',
      area: 'Mauripur',
      service: 'Solar Installation',
      amount: '45,000',
      status: 'Completed',
      notes: '5kW Hybrid inverter + 8 panels wiring check',
      date: '2026-12-02',
    },
    {
      id: 'job-102',
      customer: 'Salman Khan',
      phone: '0300-9214450',
      area: 'Keamari',
      service: 'AC Repair, Gas & Service',
      amount: '6,500',
      status: 'In Progress',
      notes: '1.5 Ton Inverter AC R410A gas top-up & master wash',
      date: '2026-12-03',
    },
    {
      id: 'job-103',
      customer: 'Imran Qureshi',
      phone: '0333-3108844',
      area: 'Hawks Bay Road',
      service: 'Refrigerator & Freezer Repair',
      amount: '4,800',
      status: 'Pending',
      notes: 'Deep freezer thermostat & relay inspection',
      date: '2026-12-03',
    },
  ],
}

export function loadCmsConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_CONFIG
    const parsed = JSON.parse(raw)
    return {
      site: { ...DEFAULT_CONFIG.site, ...(parsed.site || {}) },
      hero: { ...DEFAULT_CONFIG.hero, ...(parsed.hero || {}) },
      services: Array.isArray(parsed.services) && parsed.services.length > 0 ? parsed.services : DEFAULT_CONFIG.services,
      records: Array.isArray(parsed.records) ? parsed.records : DEFAULT_CONFIG.records,
    }
  } catch {
    return DEFAULT_CONFIG
  }
}

export function saveCmsConfig(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore storage quota errors
  }
}
