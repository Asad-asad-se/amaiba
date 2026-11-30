'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { doc, updateDoc, deleteDoc, addDoc, collection } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getProducts } from '@/lib/data'
import { deleteImage } from '@/lib/upload'
import { priceInfo, rs, slugify } from '@/lib/price'
import { DEMO } from '@/lib/config'
import { PageTitle, Card, Toggle } from '@/components/admin/UI'
import { Plus } from '@/components/Icons'
import Placeholder from '@/components/Placeholder'

export default function Suits() {
  const [items, setItems] = useState(null)
  const [edit, setEdit] = useState(null)
  const [price, setPrice] = useState('')
  const [sale, setSale] = useState('')

  const load = () => getProducts().then(setItems)
  useEffect(() => { load() }, [])

  const patch = async (p, data) => {
    if (DEMO) return alert('Demo mode: changes are not saved.')
    await updateDoc(doc(getDb(), 'products', p.id), data); load()
  }
  const toggleTag = (p, tag) => patch(p, { tags: p.tags?.includes(tag) ? p.tags.filter((x) => x !== tag) : [...(p.tags || []), tag] })

  const remove = async (p) => {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return
    if (DEMO) return
    await deleteDoc(doc(getDb(), 'products', p.id))
    for (const u of p.images || []) await deleteImage(u)
    load()
  }
  const duplicate = async (p) => {
    if (DEMO) return
    const { id, ...rest } = p
    await addDoc(collection(getDb(), 'products'), { ...rest, name: p.name + ' (copy)', slug: slugify(p.name) + '-' + Math.random().toString(36).slice(2, 6), createdAt: Date.now() })
    load()
  }
  const savePrices = async (p) => {
    const pr = Number(price), sp = sale ? Number(sale) : null
    if (!pr) return alert('Please enter the original price.')
    if (sp && sp >= pr) return alert('The sale price must be lower than the original price.')
    await patch(p, { price: pr, salePrice: sp, ...(sp ? {} : { saleEndsAt: 0 }) })
    setEdit(null)
  }

  return (
    <>
      <PageTitle sub={items ? `${items.length} suits in your shop` : ''}>My suits</PageTitle>
      <Link href="/admin/suits/form" className="btn btn-primary mb-6 w-full text-lg"><Plus /> Add a new suit</Link>
      {items?.length === 0 && <p className="py-10 text-center text-ink/60">No suits yet. Tap the button above to add your first one.</p>}
      {items?.map((p) => {
        const { on, now, off } = priceInfo(p)
        return (
          <Card key={p.id}>
            <div className="flex gap-4">
              <div className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-sand">
                {p.images?.[0] ? <Image src={p.images[0]} alt="" fill sizes="100px" className="object-cover" /> : <Placeholder seed={p.id} label={false} />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-semibold">{p.name}</p>
                <p className="text-ink/60">{p.category}{p.fabric ? ` · ${p.fabric}` : ''}</p>
                <p className="mt-1 text-lg"><b className="text-maroon">{rs(now)}</b> {on && <><s className="text-ink/40">{rs(p.price)}</s> <span className="text-sm text-gold">-{off}%</span></>}</p>
              </div>
            </div>
            <div className="mt-3 border-t border-gold/20 pt-2">
              <Toggle on={p.inStock !== false} onChange={(v) => patch(p, { inStock: v })} label={p.inStock !== false ? 'In stock' : 'Sold out'} />
              <div className="flex flex-wrap gap-2 py-2">
                {[['new', 'New Arrival'], ['best', 'Best Seller']].map(([k, l]) => (
                  <button key={k} onClick={() => toggleTag(p, k)} className={`chip ${p.tags?.includes(k) ? 'chip-on' : ''}`}>{l}</button>
                ))}
              </div>
            </div>
            {edit === p.id ? (
              <div className="mt-3 space-y-3 bg-sand p-3">
                <input className="field" inputMode="numeric" placeholder="Original price" value={price} onChange={(e) => setPrice(e.target.value)} />
                <input className="field" inputMode="numeric" placeholder="Sale price (leave empty for no sale)" value={sale} onChange={(e) => setSale(e.target.value)} />
                <div className="flex gap-3"><button onClick={() => savePrices(p)} className="btn btn-primary flex-1">Save</button><button onClick={() => setEdit(null)} className="btn btn-outline flex-1">Cancel</button></div>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button onClick={() => { setEdit(p.id); setPrice(p.price); setSale(p.salePrice || '') }} className="btn btn-outline">Change prices</button>
                <Link href={`/admin/suits/form?id=${p.id}`} className="btn btn-outline">Edit all</Link>
                <button onClick={() => duplicate(p)} className="btn btn-outline">Copy</button>
                <button onClick={() => remove(p)} className="btn !border-red-700 text-red-700">Delete</button>
              </div>
            )}
          </Card>
        )
      })}
    </>
  )
}
