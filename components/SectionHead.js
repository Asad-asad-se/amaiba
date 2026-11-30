import Link from 'next/link'

export default function SectionHead({ num, title, href, link, light }) {
  return (
    <div className="flex items-end gap-5 mb-8 md:mb-12">
      <div>
        <span className="eyebrow">{num}</span>
        <h2 className={`font-display text-4xl md:text-6xl leading-none mt-2 ${light ? 'text-cream' : 'text-maroon'}`}>{title}</h2>
      </div>
      <span className="mb-2 hidden h-px flex-1 bg-gold/40 sm:block" />
      {href && <Link href={href} className="mb-1 ml-auto sm:ml-0 whitespace-nowrap border-b border-gold pb-0.5 text-xs uppercase tracking-[.2em] text-maroon">{link}</Link>}
    </div>
  )
}
