'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { doc, setDoc, writeBatch } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getProducts, getSettings } from '@/lib/data'
import { priceInfo } from '@/lib/price'
import { DEMO } from '@/lib/config'
import { PageTitle, Card, Label } from '@/components/admin/UI'

export default function Sales() {
  const [pct, setPct] = useState('')
  const [ends, setEnds] = useState('')
  const [text, setText] = useState('')
  const [live, setLive] = useState(0)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const [p, s] = await Promise.all([getProducts(), getSettings()])
    setLive(p.filter((x) => priceInfo(x).on).length); setText(s.saleBanner?.text || '')
  }
  useEffect(() => { load() }, [])

  const run = async (fn) => {
    if (DEMO) return alert('Demo mode: nothing is saved.')
    setBusy(true); setMsg('')
    try { await fn(); await load(); setMsg('Done. Your website is updated.') } catch { setMsg('Something went wrong. Please try again.') }
    setBusy(false)
  }

  const start = () => {
    const n = Number(pct)
    if (!(n > 0 && n < 95)) return alert('Please enter a discount between 1 and 94.')
    if (!confirm(`Put EVERY suit on ${n}% off? This replaces any sale prices you set before.`)) return
    const endsAt = ends ? new Date(ends + 'T23:59:59').getTime() : 0
    run(async () => {
      const products = await getProducts()
      for (let i = 0; i < products.length; i += 400) {
        const b = writeBatch(getDb())
        products.slice(i, i + 400).forEach((p) => b.update(doc(getDb(), 'products', p.id), { salePrice: Math.round((p.price * (1 - n / 100)) / 10) * 10, saleEndsAt: endsAt }))
        await b.commit()
      }
      await setDoc(doc(getDb(), 'settings', 'site'), { saleBanner: { text: text || `Flat ${n}% off on everything`, endsAt } }, { merge: true })
    })
  }
  const stop = () => {
    if (!confirm('End all sales and go back to the original prices?')) return
    run(async () => {
      const products = await getProducts()
      for (let i = 0; i < products.length; i += 400) {
        const b = writeBatch(getDb())
        products.slice(i, i + 400).forEach((p) => b.update(doc(getDb(), 'products', p.id), { salePrice: null, saleEndsAt: 0 }))
        await b.commit()
      }
      await setDoc(doc(getDb(), 'settings', 'site'), { saleBanner: { text: '', endsAt: 0 } }, { merge: true })
    })
  }
  const saveBanner = () => run(() => setDoc(doc(getDb(), 'settings', 'site'), { saleBanner: { text, endsAt: ends ? new Date(ends + 'T23:59:59').getTime() : 0 } }, { merge: true }))

  return (
    <>
      <PageTitle sub={`${live} suits are on sale right now`}>Sales</PageTitle>
      <Card>
        <p className="font-semibold text-maroon">Sale on everything</p>
        <Label>Discount percent</Label>
        <input className="field" type="number" inputMode="numeric" placeholder="e.g. 20" value={pct} onChange={(e) => setPct(e.target.value)} />
        <Label hint="Optional">Sale ends on</Label>
        <input className="field" type="date" value={ends} onChange={(e) => setEnds(e.target.value)} />
        <Label hint="Shown at the top of the website">Banner text</Label>
        <input className="field" placeholder="e.g. Winter Sale: Flat 20% off" value={text} onChange={(e) => setText(e.target.value)} />
        <button disabled={busy} onClick={start} className="btn btn-primary mt-5 w-full">Start sale on all suits</button>
        <button disabled={busy} onClick={saveBanner} className="btn btn-outline mt-3 w-full">Save banner text only</button>
      </Card>
      <Card>
        <p className="font-semibold text-maroon">Different discount on each suit</p>
        <p className="mt-1 text-ink/60">Open any suit and type its own original price and sale price. The website shows the crossed-out price and the % off automatically.</p>
        <Link href="/admin/suits" className="btn btn-outline mt-4 w-full">Go to my suits</Link>
      </Card>
      <button disabled={busy} onClick={stop} className="btn w-full !border-red-700 text-red-700">End all sales</button>
      {msg && <p className="mt-4 text-center font-semibold text-maroon">{msg}</p>}
    </>
  )
}
