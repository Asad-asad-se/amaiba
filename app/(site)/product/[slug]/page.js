import { notFound } from 'next/navigation'
import { getProducts, getProductBySlug, getSettings } from '@/lib/data'
import ProductView from '@/components/ProductView'
import JsonLd from '@/components/JsonLd'
import { priceInfo, rs, categoryLabel } from '@/lib/price'
import { SITE_URL } from '@/lib/config'

export const revalidate = 60
export const generateStaticParams = async () => []

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = await getProductBySlug(slug)
  if (!p) return { title: 'Suit not found' }
  const { now } = priceInfo(p)
  const desc = `${p.name}, ${categoryLabel(p.category).toLowerCase()} in ${p.fabric || 'premium fabric'} for women. ${rs(now)}. Cash on delivery all over Punjab and Islamabad. Amaiba Collection.`
  return {
    title: `${p.name} | ${categoryLabel(p.category)} Price in Pakistan`,
    description: desc,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.name, description: desc, type: 'website', images: p.images?.[0] ? [{ url: p.images[0] }] : [{ url: '/og.jpg' }] },
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const [p, all, settings] = await Promise.all([getProductBySlug(slug), getProducts(), getSettings()])
  if (!p) notFound()
  const { now } = priceInfo(p)
  const related = all.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4)

  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description || p.name,
    image: p.images?.length ? p.images : [`${SITE_URL}/og.jpg`], brand: { '@type': 'Brand', name: 'Amaiba Collection' },
    category: categoryLabel(p.category), material: p.fabric || undefined, color: p.colors?.join(', ') || undefined, sku: p.id,
    offers: {
      '@type': 'Offer', url: `${SITE_URL}/product/${p.slug}`, priceCurrency: 'PKR', price: now,
      availability: p.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      hasMerchantReturnPolicy: { '@type': 'MerchantReturnPolicy', applicableCountry: 'PK', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays: 15, returnMethod: 'https://schema.org/ReturnByMail' },
      shippingDetails: { '@type': 'OfferShippingDetails', shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'PK' }, shippingRate: { '@type': 'MonetaryAmount', value: settings.deliveryCharge, currency: 'PKR' } },
    },
  }
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${SITE_URL}/product/${p.slug}` },
    ],
  }
  return (<><JsonLd data={ld} /><JsonLd data={crumbs} /><ProductView p={p} related={related} /></>)
}
