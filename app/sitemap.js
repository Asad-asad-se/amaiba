import { getProducts } from '@/lib/data'
import { CITIES, SITE_URL } from '@/lib/config'

export const revalidate = 3600

export default async function sitemap() {
  const products = await getProducts()
  const now = new Date()
  const page = (path, priority = 0.6) => ({ url: `${SITE_URL}${path}`, lastModified: now, priority })
  return [
    page('', 1), page('/shop', 0.9), page('/about'), page('/contact'), page('/faq'), page('/size-guide'),
    page('/shipping'), page('/returns'), page('/exchange'), page('/privacy', 0.3), page('/terms', 0.3),
    ...CITIES.map((c) => page(`/suits-in-${c.slug}`, 0.7)),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, lastModified: new Date(p.createdAt || now), priority: 0.8 })),
  ]
}
