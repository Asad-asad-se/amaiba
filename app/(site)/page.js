import { getProducts } from '@/lib/data'
import HomeView from '@/components/HomeView'

export const revalidate = 60

export default async function Home() {
  const products = await getProducts()
  return <HomeView products={products} />
}
