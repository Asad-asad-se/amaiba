'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from './Providers'
import { Bag, Search, Menu, Close } from './Icons'

export default function Header() {
  const { t, count, lang, setLang, settings } = useApp()
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [q, setQ] = useState('')
  const router = useRouter()

  const sb = settings.saleBanner || {}
  const saleLive = sb.text && (!sb.endsAt || sb.endsAt > Date.now())
  const bar = saleLive ? sb.text : settings.announcement

  const links = [
    { href: '/shop', label: t('shop') },
    { href: '/shop?tag=new', label: t('newIn') },
    { href: '/shop?sale=1', label: t('sale') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ]

  const submit = (e) => {
    e.preventDefault()
    setSearching(false); setOpen(false)
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-gold/25">
      {bar && (
        <div className="bg-maroon text-cream text-[.72rem] tracking-[.18em] uppercase text-center py-2 px-4">{bar}</div>
      )}
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-[68px] md:h-[84px] grid grid-cols-[1fr_auto_1fr] items-center">
        <nav className="hidden md:flex items-center gap-7 text-sm tracking-wide">
          {links.slice(0, 3).map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-maroon transition-colors">{l.label}</Link>
          ))}
        </nav>
        <button className="md:hidden justify-self-start p-1 -ml-1" onClick={() => setOpen(true)} aria-label="Menu"><Menu /></button>

        <Link href="/" aria-label="Amaiba Collection home" className="justify-self-center">
          <Image src="/wordmark.png" alt="Amaiba Collection" width={1094} height={329} priority className="h-10 md:h-14 w-auto" sizes="(max-width:768px) 140px, 200px" />
        </Link>

        <div className="flex items-center justify-self-end gap-4 md:gap-6">
          <nav className="hidden md:flex items-center gap-7 text-sm tracking-wide">
            {links.slice(3).map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-maroon transition-colors">{l.label}</Link>
            ))}
          </nav>
          <button onClick={() => setSearching((s) => !s)} aria-label={t('search')} className="hover:text-maroon"><Search /></button>
          <Link href="/cart" aria-label={t('cart')} className="relative hover:text-maroon">
            <Bag />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-maroon px-1 text-[10px] text-cream">{count}</span>
            )}
          </Link>
        </div>
      </div>

      {searching && (
        <form onSubmit={submit} className="border-t border-gold/25 bg-cream">
          <div className="mx-auto max-w-3xl px-5 py-3 flex gap-3">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} className="field" />
            <button className="btn btn-primary">{t('search').split(' ')[0]}</button>
          </div>
        </form>
      )}

      {open && (
        <div className="fixed inset-0 z-[80] bg-cream flex flex-col px-7 py-6">
          <div className="flex justify-between items-center">
            <Image src="/wordmark.png" alt="" width={1094} height={329} className="h-10 w-auto" sizes="(max-width:768px) 140px, 200px" />
            <button onClick={() => setOpen(false)} aria-label="Close"><Close size={28} /></button>
          </div>
          <nav className="mt-10 flex flex-col">
            {links.map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="font-display text-5xl text-maroon py-3 border-b border-gold/25 flex items-baseline gap-4">
                <span className="text-xs text-gold tracking-widest">0{i + 1}</span>{l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
