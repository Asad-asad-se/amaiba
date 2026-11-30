import Image from 'next/image'

const tones = ['bg-blush', 'bg-mist/70', 'bg-sand', 'bg-[#e4cfc4]']

// Shown until real photos are uploaded
export default function Placeholder({ seed = 0, label = true }) {
  const n = String(seed).split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  return (
    <div className={`absolute inset-0 grid place-items-center ${tones[n % tones.length]}`}>
      <Image src="/paisley.png" alt="" width={563} height={368} className="w-[70%] opacity-60 mix-blend-multiply" sizes="(max-width:768px) 60vw, 420px" />
      {label && <span className="absolute bottom-3 text-[.65rem] tracking-[.25em] uppercase text-maroon/60">Photo soon</span>}
    </div>
  )
}
