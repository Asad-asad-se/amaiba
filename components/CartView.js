'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useApp } from './Providers'
import Placeholder from './Placeholder'
import { rs } from '@/lib/price'
import { Trash } from './Icons'

export default function CartView() {
  const { t, items, setQty, remove, subtotal, delivery, settings } = useApp()
  if (!items.length)
    return (
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <h1 className="font-display text-5xl text-maroon">{t('emptyCart')}</h1>
        <Link href="/shop" className="btn btn-primary mt-8">{t('continue')}</Link>
      </div>
    )
  const left = Number(settings.freeAbove) - subtotal
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-5xl text-maroon md:text-7xl">{t('yourCart')}</h1>
      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_340px]">
        <ul className="divide-y divide-gold/30 border-y border-gold/30">
          {items.map((x) => (
            <li key={x.key} className="flex gap-4 py-5">
              <Link href={`/product/${x.slug}`} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-sand">
                {x.image ? <Image src={x.image} alt={x.name} fill sizes="100px" className="object-cover" /> : <Placeholder seed={x.id} label={false} />}
              </Link>
              <div className="flex-1">
                <p className="font-display text-2xl leading-tight">{x.name}</p>
                <p className="mt-1 text-sm text-ink/60">{[x.size && `${t('size')}: ${x.size}`, x.color].filter(Boolean).join(' · ')}</p>
                <p className="mt-1 font-semibold text-maroon">{rs(x.price)}</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center border border-gold/50">
                    <button className="px-3 py-1.5" onClick={() => setQty(x.key, x.qty - 1)} aria-label="-">−</button>
                    <span className="w-8 text-center">{x.qty}</span>
                    <button className="px-3 py-1.5" onClick={() => setQty(x.key, x.qty + 1)} aria-label="+">+</button>
                  </div>
                  <button onClick={() => remove(x.key)} className="flex items-center gap-1 text-sm text-ink/60 hover:text-maroon"><Trash size={16} /> {t('remove')}</button>
                </div>
              </div>
              <p className="hidden font-semibold sm:block">{rs(x.price * x.qty)}</p>
            </li>
          ))}
        </ul>

        <aside className="h-fit bg-sand p-6">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt>{t('subtotal')}</dt><dd>{rs(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>{t('delivery')}</dt><dd>{delivery ? rs(delivery) : t('free')}</dd></div>
            <div className="flex justify-between border-t border-gold/40 pt-3 text-lg font-semibold text-maroon"><dt>{t('total')}</dt><dd>{rs(subtotal + delivery)}</dd></div>
          </dl>
          {left > 0 && <p className="mt-4 text-xs text-ink/60">Add {rs(left)} more for free delivery.</p>}
          <Link href="/checkout" className="btn btn-primary mt-6 w-full">{t('checkout')}</Link>
          <p className="mt-4 text-center text-xs text-ink/60">{t('codTrust')} · {t('openParcel')}</p>
        </aside>
      </div>
    </div>
  )
}
