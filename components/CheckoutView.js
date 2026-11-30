'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { addDoc, collection } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { uploadImage } from '@/lib/upload'
import { useApp } from './Providers'
import { rs } from '@/lib/price'
import { CHECKOUT_CITIES, DEMO, waLink } from '@/lib/config'

const phoneOk = (v) => /^(03\d{9}|923\d{9})$/.test(v.replace(/[\s\-+]/g, ''))

export default function CheckoutView() {
  const { t, items, subtotal, delivery, settings, clear } = useApp()
  const router = useRouter()
  const [f, setF] = useState({ name: '', phone: '', city: '', address: '', notes: '' })
  const [pay, setPay] = useState('cod')
  const [shot, setShot] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const total = subtotal + delivery
  const adv = settings.advance || {}
  const hasAdv = adv.jazzcash || adv.easypaisa || adv.bank

  if (!items.length)
    return (<div className="mx-auto max-w-xl px-5 py-28 text-center"><h1 className="font-display text-5xl text-maroon">{t('emptyCart')}</h1><Link href="/shop" className="btn btn-primary mt-8">{t('continue')}</Link></div>)

  async function submit(e) {
    e.preventDefault()
    setErr('')
    if (f.name.trim().length < 3) return setErr('Please enter your full name.')
    if (!phoneOk(f.phone)) return setErr('Please enter a valid mobile number, for example 0300 1234567.')
    if (!f.city) return setErr('Please choose your city.')
    if (f.address.trim().length < 10) return setErr('Please enter your complete address.')
    setBusy(true)
    try {
      const orderNo = 'AC-' + Date.now().toString(36).toUpperCase().slice(-6)
      let screenshot = ''
      if (pay === 'advance' && shot && !DEMO) screenshot = await uploadImage(shot, 'payments')
      const order = {
        orderNo,
        items: items.map((x) => ({ id: x.id, name: x.name, price: x.price, qty: x.qty, size: x.size || '', color: x.color || '', image: x.image || '' })),
        customer: { name: f.name.trim(), phone: f.phone.trim(), city: f.city, address: f.address.trim(), notes: f.notes.trim() },
        payment: { method: pay, screenshot },
        subtotal, delivery, total, status: 'Pending', courier: '', trackingNumber: '', createdAt: Date.now(),
      }
      if (!DEMO) await addDoc(collection(getDb(), 'orders'), order)
      sessionStorage.setItem('amaiba_last_order', JSON.stringify(order))
      clear()
      router.push('/order-confirmed')
    } catch (x) {
      setErr('Sorry, we could not place your order. Please try again or order on WhatsApp.')
      setBusy(false)
    }
  }

  const waOrder = waLink(settings.whatsapp, `Assalam o Alaikum, I want to order:\n${items.map((x) => `${x.qty} x ${x.name}${x.size ? ' (' + x.size + ')' : ''} - ${rs(x.price * x.qty)}`).join('\n')}\nTotal: ${rs(total)}`)

  return (
    <form onSubmit={submit} className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-5xl text-maroon md:text-7xl">{t('checkout')}</h1>
      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <input className="field" placeholder={t('fullName')} value={f.name} onChange={set('name')} autoComplete="name" />
          <input className="field" placeholder={t('phone')} inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />
          <select className="field" value={f.city} onChange={set('city')}>
            <option value="">{t('city')}</option>
            {CHECKOUT_CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <textarea className="field" rows={3} placeholder={t('address')} value={f.address} onChange={set('address')} autoComplete="street-address" />
          <textarea className="field" rows={2} placeholder={t('notes')} value={f.notes} onChange={set('notes')} />

          <div className="pt-4">
            <p className="eyebrow mb-3">{t('payment')}</p>
            {[['cod', t('cod'), t('codNote')], ['advance', t('advance'), t('advanceNote')]].map(([v, title, note]) => (
              <label key={v} className={`mb-3 flex cursor-pointer gap-4 border p-4 ${pay === v ? 'border-maroon bg-sand' : 'border-gold/40'}`}>
                <input type="radio" name="pay" checked={pay === v} onChange={() => setPay(v)} className="mt-1 accent-[#6B1A2E]" />
                <span><span className="block font-semibold">{title}</span><span className="text-sm text-ink/65">{note}</span></span>
              </label>
            ))}
            {pay === 'advance' && (
              <div className="border border-gold/40 bg-cream p-4 text-sm leading-relaxed">
                {hasAdv ? (
                  <ul className="space-y-1">
                    {adv.jazzcash && <li><b>JazzCash:</b> {adv.jazzcash}</li>}
                    {adv.easypaisa && <li><b>EasyPaisa:</b> {adv.easypaisa}</li>}
                    {adv.bank && <li className="whitespace-pre-line"><b>Bank:</b> {adv.bank}</li>}
                  </ul>
                ) : (
                  <p>Message us on <a className="underline" href={waLink(settings.whatsapp, 'Assalam o Alaikum, please share payment details for advance payment.')}>WhatsApp</a> to get the payment details.</p>
                )}
                <label className="mt-3 block">Payment screenshot (optional)
                  <input type="file" accept="image/*" className="mt-1 block text-sm" onChange={(e) => setShot(e.target.files?.[0] || null)} />
                </label>
              </div>
            )}
          </div>
        </div>

        <aside className="h-fit bg-sand p-6">
          <ul className="space-y-3 text-sm">
            {items.map((x) => (
              <li key={x.key} className="flex justify-between gap-3"><span>{x.qty} × {x.name}{x.size ? ` (${x.size})` : ''}</span><span>{rs(x.price * x.qty)}</span></li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-gold/40 pt-4 text-sm">
            <div className="flex justify-between"><dt>{t('delivery')}</dt><dd>{delivery ? rs(delivery) : t('free')}</dd></div>
            <div className="flex justify-between text-lg font-semibold text-maroon"><dt>{t('total')}</dt><dd>{rs(total)}</dd></div>
          </dl>
          {err && <p className="mt-4 text-sm font-semibold text-maroon">{err}</p>}
          <button disabled={busy} className="btn btn-primary mt-6 w-full">{busy ? t('placing') : t('placeOrder')}</button>
          <a href={waOrder} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center text-sm underline">{t('orderWa')}</a>
        </aside>
      </div>
    </form>
  )
}
