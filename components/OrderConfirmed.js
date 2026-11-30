'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useApp } from './Providers'
import { rs } from '@/lib/price'
import { waLink } from '@/lib/config'

export default function OrderConfirmed() {
  const { t, settings } = useApp()
  const [o, setO] = useState(null)
  useEffect(() => { try { setO(JSON.parse(sessionStorage.getItem('amaiba_last_order'))) } catch {} }, [])

  if (!o) return (<div className="mx-auto max-w-xl px-5 py-28 text-center"><Link href="/shop" className="btn btn-primary">{t('continue')}</Link></div>)

  const msg = `Assalam o Alaikum, I placed order ${o.orderNo}.\n${o.items.map((x) => `${x.qty} x ${x.name}${x.size ? ' (' + x.size + ')' : ''}`).join('\n')}\nTotal: ${rs(o.total)}\nName: ${o.customer.name}\nCity: ${o.customer.city}`
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center">
      <Image src="/paisley.png" alt="" width={563} height={368} className="mx-auto h-16 w-auto" sizes="(max-width:768px) 60vw, 420px" />
      <h1 className="mt-6 font-display text-5xl text-maroon md:text-6xl">{t('thanks')}</h1>
      <p className="mt-5 text-ink/70">{t('orderNo')}: <b className="text-maroon">{o.orderNo}</b></p>
      <p className="mt-2 text-ink/70">{o.payment.method === 'cod' ? t('codNote') : t('advanceNote')}</p>
      <div className="mx-auto mt-8 max-w-md bg-sand p-6 text-left text-sm">
        {o.items.map((x, i) => <p key={i} className="flex justify-between py-1"><span>{x.qty} × {x.name}{x.size ? ` (${x.size})` : ''}</span><span>{rs(x.price * x.qty)}</span></p>)}
        <p className="mt-3 flex justify-between border-t border-gold/40 pt-3 font-semibold text-maroon"><span>{t('total')}</span><span>{rs(o.total)}</span></p>
      </div>
      <a href={waLink(settings.whatsapp, msg)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">{t('sendWa')}</a>
      <div className="mt-6"><Link href="/shop" className="text-sm underline">{t('continue')}</Link></div>
    </div>
  )
}
