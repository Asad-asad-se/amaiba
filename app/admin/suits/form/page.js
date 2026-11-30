'use client'
import { Suspense, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { doc, getDoc, updateDoc, addDoc, collection } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getSettings } from '@/lib/data'
import { uploadImage, deleteImage } from '@/lib/upload'
import { priceInfo, rs, slugify, categoryLabel } from '@/lib/price'
import { DEFAULT_SETTINGS, DEMO } from '@/lib/config'
import { PageTitle, Label, Toggle, Card } from '@/components/admin/UI'
import { Image as ImgIcon, Back } from '@/components/Icons'

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Unstitched']
const COLORS = ['Maroon', 'Black', 'White', 'Ivory', 'Navy Blue', 'Sky Blue', 'Pink', 'Peach', 'Green', 'Mint', 'Yellow', 'Mustard', 'Grey', 'Beige', 'Red', 'Purple', 'Brown', 'Gold']

const blank = { name: '', category: '', fabric: '', price: '', salePrice: '', saleEndsAt: '', sizes: [], colors: [], description: '', images: [], tags: [], inStock: true }
const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
const dateStr = (ms) => (ms ? new Date(ms).toISOString().slice(0, 10) : '')

function Form() {
  const id = useSearchParams().get('id')
  const router = useRouter()
  const [f, setF] = useState(blank)
  const [cats, setCats] = useState(DEFAULT_SETTINGS.categories)
  const [removed, setRemoved] = useState([])
  const [uploading, setUploading] = useState(0)
  const [busy, setBusy] = useState(false)
  const [custom, setCustom] = useState('')
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }))

  useEffect(() => {
    getSettings().then((s) => { setCats(s.categories); setF((x) => ({ ...x, category: x.category || s.categories[0] })) })
    if (id && !DEMO) getDoc(doc(getDb(), 'products', id)).then((d) => d.exists() && setF({ ...blank, ...d.data(), price: d.data().price, salePrice: d.data().salePrice || '', saleEndsAt: dateStr(d.data().saleEndsAt) }))
  }, [id])

  async function addPhotos(e) {
    const files = [...e.target.files]; e.target.value = ''
    for (const file of files) {
      setUploading((n) => n + 1)
      try { const url = await uploadImage(file); setF((x) => ({ ...x, images: [...x.images, url] })) }
      catch { alert('One photo could not be uploaded. Please try again.') }
      setUploading((n) => n - 1)
    }
  }
  const move = (i, d) => setF((x) => { const a = [...x.images]; const j = i + d; if (j < 0 || j >= a.length) return x; [a[i], a[j]] = [a[j], a[i]]; return { ...x, images: a } })
  const cover = (i) => setF((x) => ({ ...x, images: [x.images[i], ...x.images.filter((_, k) => k !== i)] }))
  const drop = (i) => { setRemoved((r) => [...r, f.images[i]]); setF((x) => ({ ...x, images: x.images.filter((_, k) => k !== i) })) }

  const price = Number(f.price), sale = Number(f.salePrice)
  const preview = price && sale && sale < price ? priceInfo({ price, salePrice: sale }) : null

  async function save(e) {
    e.preventDefault()
    if (!price) return alert('Please enter the original price.')
    if (f.salePrice && sale >= price) return alert('The sale price must be lower than the original price.')
    if (uploading) return alert('Please wait, photos are still uploading.')
    if (DEMO) return alert('Demo mode: nothing is saved.')
    setBusy(true)
    const piece = f.category === '2-piece' ? '2-Piece' : f.category === '3-piece' ? '3-Piece' : categoryLabel(f.category).replace(' Suits', '')
    const name = f.name.trim() || `${f.colors[0] ? f.colors[0] + ' ' : ''}${f.fabric ? f.fabric + ' ' : ''}${piece} Suit`
    const description = f.description.trim() || `Elegant ${f.fabric ? f.fabric.toLowerCase() + ' ' : ''}${piece.toLowerCase()} suit for women from Amaiba Collection. Cash on delivery all over Punjab and Islamabad.`
    const data = {
      name, description, category: f.category, fabric: f.fabric.trim(), price, salePrice: f.salePrice ? sale : null,
      saleEndsAt: f.salePrice && f.saleEndsAt ? new Date(f.saleEndsAt + 'T23:59:59').getTime() : 0,
      sizes: f.sizes, colors: f.colors, images: f.images, tags: f.tags, inStock: f.inStock, updatedAt: Date.now(),
    }
    try {
      if (id) await updateDoc(doc(getDb(), 'products', id), data)
      else await addDoc(collection(getDb(), 'products'), { ...data, slug: slugify(name) + '-' + Math.random().toString(36).slice(2, 6), createdAt: Date.now() })
      for (const u of removed) await deleteImage(u)
      router.push('/admin/suits')
    } catch { alert('Could not save. Please check your internet and try again.'); setBusy(false) }
  }

  return (
    <form onSubmit={save}>
      <Link href="/admin/suits" className="mb-4 inline-flex items-center gap-2 text-sm underline"><Back size={18} /> Back</Link>
      <PageTitle>{id ? 'Edit suit' : 'Add a new suit'}</PageTitle>

      <Card>
        <Label hint="First photo is the cover">1. Photos</Label>
        <div className="grid grid-cols-3 gap-3">
          {f.images.map((src, i) => (
            <div key={src} className="space-y-1">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Image src={src} alt="" fill sizes="150px" className="object-cover" />
                {i === 0 && <span className="absolute left-0 top-0 bg-maroon px-2 py-0.5 text-xs text-cream">Cover</span>}
              </div>
              <div className="flex justify-between text-lg">
                <button type="button" onClick={() => move(i, -1)} aria-label="Move left">←</button>
                <button type="button" onClick={() => move(i, 1)} aria-label="Move right">→</button>
                <button type="button" onClick={() => drop(i)} className="text-red-700" aria-label="Remove">✕</button>
              </div>
              {i > 0 && <button type="button" onClick={() => cover(i)} className="text-xs underline">Make cover</button>}
            </div>
          ))}
          {uploading > 0 && <div className="grid aspect-[3/4] place-items-center bg-sand text-sm">Uploading...</div>}
        </div>
        <label className="btn btn-outline mt-4 w-full cursor-pointer"><ImgIcon size={22} /> Choose photos from gallery
          <input type="file" accept="image/*" multiple className="hidden" onChange={addPhotos} />
        </label>
      </Card>

      <Card>
        <Label>2. Prices (Rs)</Label>
        <input className="field" type="number" inputMode="numeric" placeholder="Original price, e.g. 6000" value={f.price} onChange={(e) => set('price', e.target.value)} />
        <Label hint="Optional">Sale price</Label>
        <input className="field" type="number" inputMode="numeric" placeholder="Sale price, e.g. 3000" value={f.salePrice} onChange={(e) => set('salePrice', e.target.value)} />
        {preview && (
          <p className="mt-3 border border-gold bg-sand p-3 text-lg">Customers will see: <s>{rs(price)}</s> <b className="text-maroon">{rs(sale)}</b> <span className="text-gold">({preview.off}% OFF)</span></p>
        )}
        {f.salePrice && (<><Label hint="Optional">Sale ends on</Label><input className="field" type="date" value={f.saleEndsAt} onChange={(e) => set('saleEndsAt', e.target.value)} /></>)}
      </Card>

      <Card>
        <Label>3. Style</Label>
        <select className="field" value={f.category} onChange={(e) => set('category', e.target.value)}>{cats.map((c) => <option key={c} value={c}>{categoryLabel(c)}</option>)}</select>
        <Label hint="e.g. Lawn, Khaddar, Cotton, Chiffon">Fabric</Label>
        <input className="field" value={f.fabric} onChange={(e) => set('fabric', e.target.value)} />
        <Label hint="Tap all that are available">Sizes</Label>
        <div className="flex flex-wrap gap-2">{SIZES.map((s) => <button type="button" key={s} onClick={() => set('sizes', toggle(f.sizes, s))} className={`chip ${f.sizes.includes(s) ? 'chip-on' : ''}`}>{s}</button>)}</div>
        <Label hint="Tap all that are available">Colors</Label>
        <div className="flex flex-wrap gap-2">
          {[...new Set([...COLORS, ...f.colors])].map((c) => <button type="button" key={c} onClick={() => set('colors', toggle(f.colors, c))} className={`chip ${f.colors.includes(c) ? 'chip-on' : ''}`}>{c}</button>)}
        </div>
        <div className="mt-3 flex gap-2">
          <input className="field" placeholder="Other color" value={custom} onChange={(e) => setCustom(e.target.value)} />
          <button type="button" className="btn btn-outline" onClick={() => { const c = custom.trim(); if (c) { set('colors', [...new Set([...f.colors, c])]); setCustom('') } }}>Add</button>
        </div>
      </Card>

      <Card>
        <Label hint="Optional. We write one for you if you skip it">4. Name</Label>
        <input className="field" placeholder="e.g. Maroon Embroidered Lawn" value={f.name} onChange={(e) => set('name', e.target.value)} />
        <Label hint="Optional">Short description</Label>
        <textarea className="field" rows={3} value={f.description} onChange={(e) => set('description', e.target.value)} />
        <Label>Tags</Label>
        <div className="flex gap-2">{[['new', 'New Arrival'], ['best', 'Best Seller']].map(([k, l]) => <button type="button" key={k} onClick={() => set('tags', toggle(f.tags, k))} className={`chip ${f.tags.includes(k) ? 'chip-on' : ''}`}>{l}</button>)}</div>
        <div className="mt-3"><Toggle on={f.inStock} onChange={(v) => set('inStock', v)} label={f.inStock ? 'In stock' : 'Sold out'} /></div>
      </Card>

      <button disabled={busy || uploading > 0} className="btn btn-primary w-full text-lg">{busy ? 'Saving...' : 'Save suit'}</button>
    </form>
  )
}

export default function Page() { return <Suspense><Form /></Suspense> }
