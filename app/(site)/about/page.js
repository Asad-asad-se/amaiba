import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Our Story',
  description: "Amaiba Collection is a Pakistani online brand for women's 2 and 3-piece suits, delivered all over Punjab and Islamabad with cash on delivery.",
  alternates: { canonical: '/about' },
}

export default function Page() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24">
      <div>
        <p className="eyebrow">Our story</p>
        <h1 className="mt-4 font-display text-5xl leading-[.95] text-maroon md:text-7xl">Suits that feel as good as they look.</h1>
        <div className="prose-amaiba mt-8">
          <p>Amaiba Collection is a Pakistani online brand for women's 2-piece and 3-piece suits. We bring together lawn, khaddar, winter, cotton, embroidered, party wear and bridal styles in one place.</p>
          <p>We are an online store, so you can shop from home and have your order delivered anywhere in Punjab and Islamabad. You pay when the parcel arrives, and you can open it and check your suit before you pay.</p>
          <p>If you ever need help choosing a size or a style, we are on WhatsApp around the clock.</p>
        </div>
        <Link href="/shop" className="btn btn-primary mt-4">Shop the collection</Link>
      </div>
      <div className="relative">
        <div className="arch relative mx-auto aspect-[4/5] w-[80%] overflow-hidden bg-blush">
          <Image src="/paisley.png" alt="" width={563} height={368} className="absolute left-1/2 top-1/2 w-[80%] -translate-x-1/2 -translate-y-1/2 opacity-70 mix-blend-multiply" sizes="(max-width:768px) 60vw, 420px" />
        </div>
        <Image src="/monogram.png" alt="Amaiba monogram" width={512} height={512} className="absolute -bottom-6 left-2 h-32 w-32 rounded-full border border-gold/50 md:h-40 md:w-40" sizes="(max-width:768px) 150px, 200px" />
      </div>
    </div>
  )
}
