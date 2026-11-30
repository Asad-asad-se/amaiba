export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amaibacollection.com').replace(/\/$/, '')
export const DEMO = process.env.NEXT_PUBLIC_DEMO === '1'
export const BRAND = 'Amaiba Collection'

export const CITIES = [
  { slug: 'lahore', name: 'Lahore' },
  { slug: 'rawalpindi', name: 'Rawalpindi' },
  { slug: 'islamabad', name: 'Islamabad' },
  { slug: 'faisalabad', name: 'Faisalabad' },
  { slug: 'multan', name: 'Multan' },
  { slug: 'gujranwala', name: 'Gujranwala' },
  { slug: 'sialkot', name: 'Sialkot' },
  { slug: 'bahawalpur', name: 'Bahawalpur' },
  { slug: 'sargodha', name: 'Sargodha' },
  { slug: 'layyah', name: 'Layyah' },
]

export const CHECKOUT_CITIES = [
  'Lahore', 'Rawalpindi', 'Islamabad', 'Faisalabad', 'Multan', 'Gujranwala', 'Sialkot', 'Bahawalpur',
  'Sargodha', 'Layyah', 'Sheikhupura', 'Gujrat', 'Jhelum', 'Sahiwal', 'Rahim Yar Khan', 'Dera Ghazi Khan',
  'Kasur', 'Okara', 'Mianwali', 'Bhakkar', 'Muzaffargarh', 'Vehari', 'Khanewal', 'Jhang', 'Chiniot',
  'Attock', 'Chakwal', 'Mandi Bahauddin', 'Hafizabad', 'Narowal', 'Toba Tek Singh', 'Pakpattan',
  'Other city in Punjab',
]

export const DEFAULT_SETTINGS = {
  whatsapp: '923036564690',
  email: 'amaibacollection@gmail.com',
  instagram: 'https://www.instagram.com/amaibacollection',
  facebook: 'https://www.facebook.com/share/1GEM3ctHpu/',
  announcement: 'Cash on Delivery all over Punjab and Islamabad',
  heroTitle: 'Timeless suits, delivered to your door.',
  heroText: 'Elegant 2 and 3-piece suits in lawn, khaddar, winter and embroidered fabrics. Open your parcel, check it, then pay.',
  heroImage: '',
  deliveryCharge: 300,
  freeAbove: 10000,
  deliveryDays: '3 to 5 working days',
  categories: ['2-piece', '3-piece'],
  saleBanner: { text: '', endsAt: 0 },
  advance: { jazzcash: '', easypaisa: '', bank: '' },
  policies: { returns: '', shipping: '', privacy: '', terms: '' },
}

export const waDisplay = (n) => {
  const d = String(n || '').replace(/\D/g, '')
  const local = d.startsWith('92') ? '0' + d.slice(2) : d
  return local.length === 11 ? `${local.slice(0, 4)} ${local.slice(4)}` : local
}

export const waLink = (number, msg = '') =>
  `https://wa.me/${String(number || '').replace(/\D/g, '')}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`
