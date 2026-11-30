'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useApp } from './Providers'
import ProductCard from './ProductCard'
import Placeholder from './Placeholder'
import SectionHead from './SectionHead'
import { priceInfo, categoryLabel } from '@/lib/price'
import { CITIES, waLink } from '@/lib/config'
import { Arrow } from './Icons'

const FABRICS = ['Lawn', 'Khaddar', 'Winter', 'Cotton', 'Embroidered', 'Party Wear', 'Bridal', 'Chiffon']

export default function HomeView({ products }) {
  const { t, settings: s } = useApp()
  const live = products.filter((p) => p.inStock !== false)
  const fresh = products.filter((p) => p.tags?.includes('new'))
  const arrivals = (fresh.length ? fresh : products).slice(0, 8)
  const best = products.filter((p) => p.tags?.includes('best')).slice(0, 6)
  const onSale = products.filter((p) => priceInfo(p).on && p.inStock !== false).slice(0, 4)
  const maxOff = Math.max(0, ...live.map((p) => priceInfo(p).off))
  const [head, tail] = s.heroTitle.includes(',') ? [s.heroTitle.split(',')[0] + ',', s.heroTitle.split(',').slice(1).join(',').trim()] : [s.heroTitle, '']
  const ratios = ['4/5', '3/4', '1/1', '3/4', '4/5', '3/4']

  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden">
        <Image src="/paisley-gold.png" alt="" width={563} height={368} priority className="pointer-events-none absolute -left-24 top-10 w-[520px] opacity-[.12]" sizes="(max-width:768px) 80vw, 560px" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-12 md:px-8 md:pb-28 md:pt-20">
          <div className="md:col-span-7">
            <p className="eyebrow rise">{t('heroEyebrow')}</p>
            <h1 className="rise rise-2 mt-5 font-display text-[3.6rem] leading-[.92] text-maroon md:text-[7.4rem]">
              {head}{tail && <><br /><em className="font-normal text-gold">{tail}</em></>}
            </h1>
            <p className="rise rise-3 mt-7 max-w-md text-lg leading-relaxed text-ink/70">{s.heroText}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/shop" className="btn btn-primary">{t('shopNow')} <Arrow size={18} className="flip" /></Link>
              <a href={waLink(s.whatsapp, 'Assalam o Alaikum, I want to see your latest suits.')} className="border-b border-gold pb-1 text-sm tracking-wide text-maroon">{t('orderWa')}</a>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="arch relative ml-auto aspect-[4/5] w-[86%] overflow-hidden bg-blush shadow-[0_30px_60px_-30px_rgba(107,26,46,.45)]">
              {s.heroImage ? <Image src={s.heroImage} alt="Amaiba Collection featured suit" fill priority sizes="(max-width:768px) 80vw, 40vw" className="object-cover" /> : <Placeholder seed="hero" label={false} />}
            </div>
            <div className="absolute -left-1 bottom-8 h-36 w-36 overflow-hidden rounded-full border border-gold/50 bg-cream md:-left-8 md:h-48 md:w-48">
              <Image src="/monogram.png" alt="Amaiba monogram" width={512} height={512} className="h-full w-full scale-[1.04]" sizes="(max-width:768px) 150px, 200px" />
            </div>
          </div>
        </div>
      </section>

      {/* FABRIC TICKER */}
      <div className="overflow-hidden border-y border-gold/40 py-4" aria-hidden="true">
        <div className="marquee font-display text-2xl italic text-maroon md:text-3xl">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {FABRICS.map((f) => (<span key={f} className="flex items-center"><span className="px-7">{f}</span><span className="text-gold">◆</span></span>))}
            </div>
          ))}
        </div>
      </div>

      {/* NEW ARRIVALS RAIL */}
      <section className="mx-auto max-w-7xl pt-20 md:pt-28">
        <div className="px-5 md:px-8"><SectionHead num="01" title={t('newIn')} href="/shop?tag=new" link={t('viewAll')} /></div>
        {arrivals.length ? (
          <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-8">
            {arrivals.map((p, i) => (
              <div key={p.id} className="w-[62%] shrink-0 snap-start sm:w-[36%] md:w-[24%]">
                <div className={i % 2 ? 'md:mt-10' : ''}><ProductCard p={p} ratio="3/4" priority={i < 3} /></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-5 border border-dashed border-gold/60 px-6 py-16 text-center md:mx-8">
            <p className="font-display text-3xl italic text-maroon">{t('comingSoon')}</p>
            <a href={waLink(s.whatsapp, 'Assalam o Alaikum, please let me know when the new collection arrives.')} className="btn btn-outline mt-7">{t('orderWa')}</a>
          </div>
        )}
      </section>

      {/* SALE BAND */}
      {onSale.length > 0 && (
        <section className="mt-24 bg-blush md:mt-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-32">
                <p className="eyebrow !text-maroon">{t('sale')}</p>
                <p className="mt-3 font-display text-3xl italic text-maroon">{t('upTo')}</p>
                <p className="font-display text-[8rem] leading-[.8] text-maroon md:text-[11rem]">{maxOff}<span className="text-5xl align-top md:text-7xl">%</span></p>
                <p className="mt-2 font-display text-4xl text-maroon">{t('off')}</p>
                <Link href="/shop?sale=1" className="btn btn-primary mt-8">{t('viewAll')}</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:col-span-8">
              {onSale.map((p, i) => <div key={p.id} className={i % 2 ? 'mt-10' : ''}><ProductCard p={p} ratio={i % 3 === 0 ? '4/5' : '3/4'} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* BEST SELLERS MASONRY */}
      {best.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
          <SectionHead num="02" title={t('bestSellers')} href="/shop?tag=best" link={t('viewAll')} />
          <div className="columns-2 gap-5 md:columns-3 md:gap-8">
            {best.map((p, i) => <div key={p.id} className="mb-10 break-inside-avoid"><ProductCard p={p} ratio={ratios[i % ratios.length]} /></div>)}
          </div>
        </section>
      )}

      {/* STYLE INDEX */}
      <section className="mx-auto max-w-7xl px-5 pt-24 md:px-8 md:pt-32">
        <SectionHead num={best.length ? '03' : '02'} title={t('browse')} />
        <ul className="border-t border-gold/40">
          {s.categories.map((c, i) => {
            const n = products.filter((p) => p.category === c).length
            return (
              <li key={c} className="border-b border-gold/40">
                <Link href={`/shop?cat=${encodeURIComponent(c)}`} className="group flex items-baseline gap-5 py-6 transition-all md:py-9 hover:pl-4">
                  <span className="eyebrow w-8">0{i + 1}</span>
                  <span className="font-display text-5xl text-ink transition-colors group-hover:text-maroon md:text-8xl">{categoryLabel(c)}</span>
                  <span className="ml-auto hidden text-sm text-ink/50 sm:block">{n} styles</span>
                  <Arrow className="flip text-gold transition-transform group-hover:translate-x-2" size={28} />
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* STORY */}
      <section className="relative mt-24 overflow-hidden bg-maroon text-cream md:mt-32">
        <Image src="/paisley-gold.png" alt="" width={563} height={368} className="pointer-events-none absolute -right-10 top-1/2 w-[560px] -translate-y-1/2 opacity-30" sizes="(max-width:768px) 80vw, 560px" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
          <p className="eyebrow !text-gold-soft">Amaiba Collection</p>
          <p className="mt-6 max-w-3xl font-display text-4xl leading-[1.1] md:text-7xl">Every suit is chosen to feel <em className="text-gold-soft">special</em>, from the first look to the last wash.</p>
          <Link href="/about" className="mt-10 inline-block border-b border-gold-soft pb-1 text-xs uppercase tracking-[.22em] text-gold-soft">{t('about')}</Link>
        </div>
      </section>

      {/* TRUST TICKER */}
      <section className="border-b border-gold/40 py-6">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 text-sm uppercase tracking-[.16em] text-maroon">
          {[t('codTrust'), t('openParcel'), t('refund15'), t('secureShip'), s.deliveryDays].map((x, i, a) => (
            <li key={i} className="flex items-center gap-6">{x}{i < a.length - 1 && <span className="text-gold">◆</span>}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-5 pt-16">
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-display text-2xl italic text-ink/70 md:text-3xl">
          {CITIES.slice(0, 6).map((c) => (<li key={c.slug}><Link href={`/suits-in-${c.slug}`} className="hover:text-maroon">{c.name}</Link></li>))}
          <li className="text-gold not-italic">and all across Punjab</li>
        </ul>
      </section>
    </>
  )
}
