import { collection, getDocs, getDoc, doc, query, orderBy, where, limit } from 'firebase/firestore'
import { getDb } from './firebase'
import { DEFAULT_SETTINGS, DEMO } from './config'
import { DEMO_PRODUCTS } from './demo'

const timeout = (p, ms = 7000) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))])

export async function getSettings() {
  if (DEMO) return DEFAULT_SETTINGS
  try {
    const s = await timeout(getDoc(doc(getDb(), 'settings', 'site')))
    const d = s.exists() ? s.data() : {}
    return {
      ...DEFAULT_SETTINGS, ...d,
      advance: { ...DEFAULT_SETTINGS.advance, ...(d.advance || {}) },
      policies: { ...DEFAULT_SETTINGS.policies, ...(d.policies || {}) },
      saleBanner: { ...DEFAULT_SETTINGS.saleBanner, ...(d.saleBanner || {}) },
      categories: d.categories?.length ? d.categories : DEFAULT_SETTINGS.categories,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export async function getProducts() {
  if (DEMO) return DEMO_PRODUCTS
  try {
    const snap = await timeout(getDocs(query(collection(getDb(), 'products'), orderBy('createdAt', 'desc'))))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  } catch {
    return []
  }
}

export async function getProductBySlug(slug) {
  if (DEMO) return DEMO_PRODUCTS.find((p) => p.slug === slug) || null
  try {
    const snap = await timeout(getDocs(query(collection(getDb(), 'products'), where('slug', '==', slug), limit(1))))
    return snap.empty ? null : { id: snap.docs[0].id, ...snap.docs[0].data() }
  } catch {
    return null
  }
}
