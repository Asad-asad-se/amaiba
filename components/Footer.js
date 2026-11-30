'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useApp } from './Providers'
import { CITIES, waDisplay, waLink } from '@/lib/config'
import { Instagram, Facebook, WhatsApp } from './Icons'

const help = [
  ['/shipping', 'Shipping and delivery'], ['/returns', 'Return and refund'], ['/exchange', 'Exchange policy'],
  ['/size-guide', 'Size guide'], ['/faq', 'FAQ'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms and conditions'],
]

export default function Footer() {
  const { settings: s, t } = useApp()
  return (
    <footer className="relative mt-24 bg-maroon-deep text-cream overflow-hidden">
      <Image src="/paisley-cream.png" alt="" width={563} height={368} className="pointer-events-none absolute -right-16 -top-10 w-[420px] opacity-[.07]" sizes="420px" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-8 relative">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-5xl md:text-6xl leading-none">Amaiba<br /><span className="italic text-gold-soft">Collection</span></p>
            <p className="mt-5 max-w-sm text-cream/70 leading-relaxed">Elegant 2 and 3-piece suits for women. Cash on delivery, open parcel, delivered all over Punjab and Islamabad.</p>
            <div className="mt-6 flex items-center gap-5 text-cream/80">
              <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold-soft"><Instagram /></a>
              <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-gold-soft"><Facebook /></a>
              <a href={waLink(s.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-gold-soft"><WhatsApp size={22} /></a>
            </div>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow !text-gold-soft mb-4">{t('helpTitle')}</p>
            <ul className="space-y-2.5 text-cream/80">
              {help.map(([h, l]) => <li key={h}><Link href={h} className="hover:text-gold-soft">{l}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow !text-gold-soft mb-4">{t('contact')}</p>
            <ul className="space-y-2.5 text-cream/80">
              <li><a href={waLink(s.whatsapp)} className="hover:text-gold-soft">WhatsApp {waDisplay(s.whatsapp)}</a></li>
              <li><a href={`mailto:${s.email}`} className="hover:text-gold-soft break-all">{s.email}</a></li>
              <li>Online store, Pakistan</li>
              <li>Support 24/7 on WhatsApp</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/15 pt-6">
          <p className="mb-2 text-sm text-cream/90">{t('delivering')}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-cream/60">
            {CITIES.map((c) => (<li key={c.slug}><Link href={`/suits-in-${c.slug}`} className="hover:text-gold-soft">{c.name}</Link></li>))}
          </ul>
          <p className="mt-6 text-xs text-cream/45">© {new Date().getFullYear()} Amaiba Collection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
