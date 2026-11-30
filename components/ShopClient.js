'use client'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useApp } from './Providers'
import ProductCard from './ProductCard'
import { priceInfo, categoryLabel } from '@/lib/price'

const uniq = (a) => [...new Set(a.filter(Boolean))]

export default function ShopClient({ products, heading, intro, fixedCat }) {
  const { t, settings } = useApp()
  const sp = useSearchParams()
  const [cat, setCat] = useState(fixedCat || sp.get('cat') || '')
  const [fabric, setFabric] = useState('')
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')
  const [sale, setSale] = useState(sp.get('sale') === '1')
  const [tag, setTag] = useState(sp.get('tag') || '')
  const [q, setQ] = useState(sp.get('q') || '')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [sort, setSort] = useState('new')
  const [open, setOpen] = useState(false)

  const fabrics = useMemo(() => uniq(products.map((p) => p.fabric)), [products])
  const colors = useMemo(() => uniq(products.flatMap((p) => p.colors || [])), [products])
  const sizes = useMemo(() => uniq(products.flatMap((p) => p.sizes || [])), [products])

  const list = useMemo(() => {
    let r = products.filter((p) => {
      const pi = priceInfo(p)
      if (cat && p.category !== cat) return false
      if (fabric && p.fabric !== fabric) return false
      if (color && !p.colors?.includes(color)) return false
      if (size && !p.sizes?.includes(size)) return false
      if (sale && !pi.on) return false
      if (tag && !p.tags?.includes(tag)) return false
      if (min && pi.now < Number(min)) return false
      if (max && pi.now > Number(max)) return false
      if (q && !`${p.name} ${p.fabric} ${p.category} ${(p.colors || []).join(' ')} ${p.description || ''}`.toLowerCase().includes(q.toLowerCase())) return false
      return true
    })
    const by = { low: (a, b) => priceInfo(a).now - priceInfo(b).now, high: (a, b) => priceInfo(b).now - priceInfo(a).now, off: (a, b) => priceInfo(b).off - priceInfo(a).off }
    if (by[sort]) r = [...r].sort(by[sort])
    return r
  }, [products, cat, fabric, color, size, sale, tag, q, min, max, sort])

  const Group = ({ title, value, set, options, label = (x) => x }) =>
    options.length > 0 && (
      <div className="border-b border-gold/30 py-5">
        <p className="eyebrow mb-3">{title}</p>
        <ul className="space-y-2">
          <li><button onClick={() => set('')} className={!value ? 'text-maroon font-semibold' : 'text-ink/70'}>{t('all')}</button></li>
          {options.map((o) => (
            <li key={o}><button onClick={() => set(o)} className={value === o ? 'text-maroon font-semibold' : 'text-ink/70 hover:text-maroon'}>{label(o)}</button></li>
          ))}
        </ul>
      </div>
    )

  const filters = (
    <div>
      {!fixedCat && <Group title="Style" value={cat} set={setCat} options={settings.categories} label={categoryLabel} />}
      <Group title={t('fabric')} value={fabric} set={setFabric} options={fabrics} />
      <Group title={t('color')} value={color} set={setColor} options={colors} />
      <Group title={t('size')} value={size} set={setSize} options={sizes} />
      <div className="border-b border-gold/30 py-5">
        <p className="eyebrow mb-3">{t('price')} (Rs)</p>
        <div className="flex gap-2">
          <input className="field !py-2" inputMode="numeric" placeholder="Min" value={min} onChange={(e) => setMin(e.target.value)} />
          <input className="field !py-2" inputMode="numeric" placeholder="Max" value={max} onChange={(e) => setMax(e.target.value)} />
        </div>
      </div>
      <label className="flex cursor-pointer items-center gap-3 py-5">
        <input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} className="h-4 w-4 accent-[#6B1A2E]" /> {t('onSale')}
      </label>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className="eyebrow">Amaiba Collection</p>
      <h1 className="mt-3 font-display text-5xl text-maroon md:text-7xl">{heading || (tag === 'new' ? t('newIn') : tag === 'best' ? t('bestSellers') : sale ? t('sale') : cat ? categoryLabel(cat) : t('shop'))}</h1>
      {intro && <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">{intro}</p>}

      <div className="mt-8 flex items-center justify-between border-y border-gold/40 py-3 text-sm">
        <button className="md:hidden uppercase tracking-[.18em] text-maroon" onClick={() => setOpen((o) => !o)}>{t('filters')} {open ? '–' : '+'}</button>
        <span className="hidden text-ink/60 md:block">{list.length} styles</span>
        <div className="flex items-center gap-3">
          <input className="field !w-28 !py-1.5 !text-sm sm:!w-40 md:!w-56" placeholder={t('search')} value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="max-w-[120px] bg-transparent py-1.5 text-sm outline-none sm:max-w-none" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">{t('sortNew')}</option><option value="low">{t('sortLow')}</option>
            <option value="high">{t('sortHigh')}</option><option value="off">{t('sortOff')}</option>
          </select>
        </div>
      </div>
      {open && <div className="md:hidden">{filters}</div>}

      <div className="mt-8 grid gap-10 md:grid-cols-[210px_1fr]">
        <aside className="hidden md:block"><div className="sticky top-32">{filters}</div></aside>
        <div>
          {list.length ? (
            <div className="columns-2 gap-5 lg:columns-3 md:gap-8">
              {list.map((p, i) => (
                <div key={p.id} className="mb-10 break-inside-avoid">
                  <ProductCard p={p} ratio={['3/4', '4/5', '3/4', '1/1'][i % 4]} />
                </div>
              ))}
            </div>
          ) : (
            <p className="py-20 text-center font-display text-3xl italic text-ink/60">{products.length ? t('noResults') : t('comingSoon')}</p>
          )}
        </div>
      </div>
    </div>
  )
}
