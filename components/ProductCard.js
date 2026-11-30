'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useApp } from './Providers'
import { priceInfo, rs } from '@/lib/price'
import Placeholder from './Placeholder'

export default function ProductCard({ p, ratio = '3/4', priority = false }) {
  const { t, add, flash } = useApp()
  const { on, now, off } = priceInfo(p)
  const imgs = p.images || []
  const needsOptions = (p.sizes?.length || 0) > 0 || (p.colors?.length || 0) > 0
  const href = `/product/${p.slug}`
  const tag = p.tags?.includes('new') ? 'New Arrival' : p.tags?.includes('best') ? 'Best Seller' : ''

  return (
    <article className="group">
      <Link href={href} className="relative block overflow-hidden bg-sand" style={{ aspectRatio: ratio }}>
        {imgs[0] ? (
          <Image src={imgs[0]} alt={`${p.name} ${p.category} suit by Amaiba Collection`} fill priority={priority}
            sizes="(max-width: 768px) 60vw, 25vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]" />
        ) : <Placeholder seed={p.id} />}
        {imgs[1] && (
          <Image src={imgs[1]} alt="" fill sizes="(max-width: 768px) 60vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
        {on && p.inStock !== false && (
          <span className="absolute left-0 top-4 bg-maroon px-3 py-1.5 text-xs font-semibold tracking-wider text-cream">-{off}%</span>
        )}
        {tag && p.inStock !== false && (
          <span className="absolute right-3 top-3 border border-gold bg-cream/90 px-2 py-1 text-[.62rem] uppercase tracking-[.18em] text-maroon">{tag}</span>
        )}
        {p.inStock === false && (
          <span className="absolute inset-0 grid place-items-center bg-cream/70 font-display text-3xl italic text-maroon">{t('soldOut')}</span>
        )}
      </Link>

      <div className="pt-3.5">
        <p className="eyebrow !text-[.62rem]">{p.fabric || p.category}</p>
        <h3 className="mt-1 font-display text-[1.35rem] leading-tight">
          <Link href={href} className="hover:text-maroon">{p.name}</Link>
        </h3>
        <div className="mt-1.5 flex items-baseline gap-2.5">
          <span className={`font-semibold ${on ? 'text-maroon' : ''}`}>{rs(now)}</span>
          {on && <span className="text-sm text-ink/45 line-through">{rs(p.price)}</span>}
        </div>
        {p.inStock !== false && (
          needsOptions ? (
            <Link href={href} className="mt-2 inline-block border-b border-gold pb-0.5 text-xs uppercase tracking-[.18em] text-maroon">{t('chooseOptions')}</Link>
          ) : (
            <button onClick={() => { add({ id: p.id, slug: p.slug, name: p.name, image: imgs[0] || '', price: now }); flash(t('added')) }}
              className="mt-2 border-b border-gold pb-0.5 text-xs uppercase tracking-[.18em] text-maroon">{t('addToCart')}</button>
          )
        )}
      </div>
    </article>
  )
}
