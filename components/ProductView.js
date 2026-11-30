'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useApp } from './Providers'
import ProductCard from './ProductCard'
import Placeholder from './Placeholder'
import { priceInfo, rs, categoryLabel } from '@/lib/price'
import { waLink, SITE_URL } from '@/lib/config'
import { WhatsApp, Close } from './Icons'

export default function ProductView({ p, related }) {
  const { t, add, settings, flash } = useApp()
  const router = useRouter()
  const [i, setI] = useState(0)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [zoom, setZoom] = useState(false)
  const [err, setErr] = useState('')
  const { on, now, off } = priceInfo(p)
  const imgs = p.images || []
  const out = p.inStock === false

  const ok = () => {
    if (p.sizes?.length && !size) { setErr(t('pickSize')); return false }
    if (p.colors?.length && !color) { setErr(t('pickColor')); return false }
    setErr(''); return true
  }
  const item = () => ({ id: p.id, slug: p.slug, name: p.name, image: imgs[0] || '', price: now, size, color })
  const wa = waLink(settings.whatsapp, `Assalam o Alaikum, I want to order:\n${p.name}\nPrice: ${rs(now)}\nSize: ${size || '-'}\nColor: ${color || '-'}\n${SITE_URL}/product/${p.slug}`)

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-14">
      <nav className="mb-6 text-xs uppercase tracking-[.16em] text-ink/50">
        <Link href="/" className="hover:text-maroon">Home</Link> / <Link href="/shop" className="hover:text-maroon">{t('shop')}</Link> / <span className="text-maroon">{p.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            {imgs.length > 1 && (
              <div className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col md:overflow-visible">
                {imgs.map((src, k) => (
                  <button key={src} onClick={() => setI(k)} className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden border md:w-full ${k === i ? 'border-maroon' : 'border-transparent opacity-70'}`}>
                    <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
            <button onClick={() => imgs[i] && setZoom(true)} className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-sand" aria-label="Zoom">
              {imgs[i] ? <Image src={imgs[i]} alt={`${p.name} by Amaiba Collection`} fill priority sizes="(max-width:768px) 100vw, 55vw" className="object-cover" /> : <Placeholder seed={p.id} />}
              {on && !out && <span className="absolute left-0 top-5 bg-maroon px-4 py-2 text-sm font-semibold tracking-wider text-cream">-{off}%</span>}
            </button>
          </div>
        </div>

        <div className="min-w-0 md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="eyebrow">{categoryLabel(p.category)}{p.fabric ? ` · ${p.fabric}` : ''}</p>
            <h1 className="mt-3 font-display text-5xl leading-[1] text-maroon md:text-5xl lg:text-6xl break-words">{p.name}</h1>
            <div className="mt-5 flex items-baseline gap-4">
              <span className="font-display text-4xl text-maroon">{rs(now)}</span>
              {on && <span className="text-lg text-ink/45 line-through">{rs(p.price)}</span>}
              {on && <span className="text-sm font-semibold text-gold">{off}% {t('off')}</span>}
            </div>
            {p.description && <p className="mt-6 leading-relaxed text-ink/75">{p.description}</p>}

            {p.sizes?.length > 0 && (
              <div className="mt-7">
                <div className="mb-3 flex justify-between"><span className="eyebrow">{t('size')}</span><Link href="/size-guide" className="text-xs underline">{t('sizeGuide')}</Link></div>
                <div className="flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`chip ${size === s ? 'chip-on' : ''}`}>{s}</button>)}</div>
              </div>
            )}
            {p.colors?.length > 0 && (
              <div className="mt-6">
                <span className="eyebrow mb-3 block">{t('color')}</span>
                <div className="flex flex-wrap gap-2">{p.colors.map((c) => <button key={c} onClick={() => setColor(c)} className={`chip ${color === c ? 'chip-on' : ''}`}>{c}</button>)}</div>
              </div>
            )}
            {err && <p className="mt-4 text-sm font-semibold text-maroon">{err}</p>}

            <div className="mt-8 space-y-3">
              {out ? <p className="border border-maroon p-4 text-center font-display text-2xl italic text-maroon">{t('soldOut')}</p> : (
                <>
                  <button className="btn btn-primary w-full" onClick={() => { if (ok()) { add(item()); flash(t('added')) } }}>{t('addToCart')}</button>
                  <button className="btn btn-outline w-full" onClick={() => { if (ok()) { add(item()); router.push('/checkout') } }}>{t('buyNow')}</button>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn w-full border-[#1c9a52] text-[#1c9a52] hover:bg-[#1c9a52] hover:text-white"><WhatsApp size={18} /> {t('orderWa')}</a>
                </>
              )}
            </div>
            <ul className="mt-8 space-y-2 border-t border-gold/30 pt-6 text-sm text-ink/70">
              <li>{t('codTrust')} · {t('openParcel')}</li>
              <li>{t('refund15')} · {settings.deliveryDays}</li>
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 font-display text-4xl text-maroon md:text-5xl">{t('related')}</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
        </section>
      )}

      {zoom && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/90 p-4" onClick={() => setZoom(false)}>
          <button className="absolute right-5 top-5 text-cream" aria-label="Close"><Close size={30} /></button>
          <div className="relative h-full w-full max-w-3xl"><Image src={imgs[i]} alt={p.name} fill sizes="100vw" className="object-contain" /></div>
        </div>
      )}
    </div>
  )
}
