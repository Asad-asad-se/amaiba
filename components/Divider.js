import Image from 'next/image'

export default function Divider({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gold/40" />
      <Image src="/paisley.png" alt="" width={563} height={368} className="h-8 w-auto opacity-90" sizes="(max-width:768px) 60vw, 420px" />
      <span className="h-px flex-1 bg-gold/40" />
    </div>
  )
}
