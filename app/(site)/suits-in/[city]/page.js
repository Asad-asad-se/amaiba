import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import ShopClient from '@/components/ShopClient'
import JsonLd from '@/components/JsonLd'
import { getProducts } from '@/lib/data'
import { CITIES, SITE_URL } from '@/lib/config'

export const revalidate = 60
export const dynamicParams = false
export const generateStaticParams = () => CITIES.map((c) => ({ city: c.slug }))

const find = (slug) => CITIES.find((c) => c.slug === slug)

export async function generateMetadata({ params }) {
  const { city } = await params
  const c = find(city)
  if (!c) return {}
  return {
    title: `Women's Suits in ${c.name} | Lawn, Khaddar, 2 & 3 Piece, COD`,
    description: `Buy the best women's 2 piece and 3 piece suits in ${c.name}. Lawn, khaddar, winter, embroidered and party wear with cash on delivery. Amaiba Collection.`,
    alternates: { canonical: `/suits-in-${c.slug}` },
  }
}

export default async function Page({ params }) {
  const { city } = await params
  const c = find(city)
  if (!c) notFound()
  const products = await getProducts()
  const ld = {
    '@context': 'https://schema.org', '@type': 'Store', name: `Amaiba Collection, ${c.name}`, url: `${SITE_URL}/suits-in-${c.slug}`,
    areaServed: { '@type': 'City', name: c.name }, paymentAccepted: 'Cash on delivery',
  }
  return (
    <>
      <JsonLd data={ld} />
      <Suspense>
        <ShopClient products={products} heading={`Women's suits in ${c.name}`}
          intro={`Shop elegant 2 and 3-piece suits delivered to ${c.name} with cash on delivery. Open your parcel, check your suit, then pay. Delivery takes 3 to 5 working days.`} />
      </Suspense>
    </>
  )
}
