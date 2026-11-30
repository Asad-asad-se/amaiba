'use client'

export const Label = ({ children, hint }) => (
  <label className="lbl">{children}{hint && <span className="ml-2 text-sm font-normal text-ink/50">{hint}</span>}</label>
)

export function Toggle({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex items-center gap-3 py-2">
      <span className={`relative h-8 w-14 rounded-full transition-colors ${on ? 'bg-maroon' : 'bg-ink/25'}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${on ? 'left-7' : 'left-1'}`} />
      </span>
      <span className="text-base">{label}</span>
    </button>
  )
}

export const Card = ({ children, className = '' }) => <div className={`mb-4 border border-gold/30 bg-white p-4 ${className}`}>{children}</div>

export const PageTitle = ({ children, sub }) => (
  <div className="mb-6">
    <h1 className="font-display text-4xl text-maroon">{children}</h1>
    {sub && <p className="mt-1 text-ink/60">{sub}</p>}
  </div>
)
