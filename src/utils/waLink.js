import { SITE_INFO } from '../data/siteData'

export function waLink(text) {
  return `https://wa.me/${SITE_INFO.whatsapp}?text=${encodeURIComponent(text)}`
}
