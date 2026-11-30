import Divider from '@/components/Divider'

export const metadata = {
  title: "Women's Suit Size Guide",
  description: 'Size chart for Amaiba Collection women\'s suits. Find your size in inches.',
  alternates: { canonical: '/size-guide' },
}

const rows = [['XS', 32, 38], ['S', 34, 38], ['M', 36, 40], ['L', 38, 40], ['XL', 40, 42], ['XXL', 42, 42]]

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <p className="eyebrow">Amaiba Collection</p>
      <h1 className="mt-3 font-display text-5xl text-maroon md:text-7xl">Size guide</h1>
      <p className="mt-5 text-lg text-ink/70">Measurements are in inches and are approximate. Measure a shirt that fits you well and compare.</p>
      <Divider className="my-10" />
      <table className="w-full text-left">
        <thead><tr className="border-b border-maroon text-xs uppercase tracking-[.18em] text-gold"><th className="py-3">Size</th><th>Bust</th><th>Shirt length</th></tr></thead>
        <tbody>{rows.map(([s, b, l]) => (<tr key={s} className="border-b border-gold/30"><td className="py-4 font-display text-2xl text-maroon">{s}</td><td>{b}"</td><td>{l}"</td></tr>))}</tbody>
      </table>
      <p className="mt-8 leading-relaxed text-ink/70">Unstitched suits do not come in sizes. Not sure what to choose? Message us on WhatsApp and we will help you pick.</p>
    </div>
  )
}
