import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <Image src="/paisley.png" alt="" width={563} height={368} className="mx-auto h-20 w-auto" sizes="(max-width:768px) 60vw, 420px" />
        <p className="mt-6 font-display text-8xl text-gold">404</p>
        <h1 className="mt-2 font-display text-4xl text-maroon">This page has wandered off.</h1>
        <p className="mt-4 text-ink/70">The page you are looking for is not here, but our suits are.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Shop the collection</Link>
      </div>
      <Footer />
    </>
  )
}
