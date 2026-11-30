import { Suspense } from 'react'
import { getProducts } from '@/lib/data'
import ShopClient from '@/components/ShopClient'

export const revalidate = 60
export const metadata = {
  title: "Shop Women's 2 & 3 Piece Suits in Pakistan",
  description: 'Browse lawn, khaddar, winter, cotton, embroidered, party wear and bridal suits. Cash on delivery all over Punjab and Islamabad.',
  alternates: { canonical: '/shop' },
}

export default async function Shop() {
  const products = await getProducts()
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading...</div>}>
      <ShopClient products={products} />
    </Suspense>
  )
}
