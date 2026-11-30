import Divider from './Divider'

export default function PolicyPage({ title, intro, sections }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <p className="eyebrow">Amaiba Collection</p>
      <h1 className="mt-3 font-display text-5xl leading-none text-maroon md:text-7xl">{title}</h1>
      {intro && <p className="mt-5 text-lg text-ink/70">{intro}</p>}
      <Divider className="my-10" />
      <div className="prose-amaiba">
        {sections.map((s, i) => (
          <div key={i}>
            {s.h && <h2 className="font-display">{s.h}</h2>}
            {s.p?.map((t, k) => <p key={k}>{t}</p>)}
          </div>
        ))}
      </div>
    </div>
  )
}
