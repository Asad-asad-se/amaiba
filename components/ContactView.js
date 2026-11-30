'use client'
import { useState } from 'react'
import { useApp } from './Providers'
import { waDisplay, waLink } from '@/lib/config'

export default function ContactView() {
  const { settings: s } = useApp()
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const send = (e) => {
    e.preventDefault()
    window.open(waLink(s.whatsapp, `Assalam o Alaikum, my name is ${name}.\n${msg}`), '_blank')
  }
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 font-display text-5xl leading-[.95] text-maroon md:text-7xl">We are one message away.</h1>
        <p className="mt-6 max-w-md text-lg text-ink/70">Support is available 24/7 on WhatsApp. Ask about sizes, colors, orders or delivery.</p>
        <dl className="mt-10 space-y-6 border-t border-gold/40 pt-8">
          <div><dt className="eyebrow">WhatsApp</dt><dd className="mt-1 font-display text-3xl"><a href={waLink(s.whatsapp)}>{waDisplay(s.whatsapp)}</a></dd></div>
          <div><dt className="eyebrow">Email</dt><dd className="mt-1 text-lg"><a href={`mailto:${s.email}`}>{s.email}</a></dd></div>
          <div><dt className="eyebrow">Social</dt><dd className="mt-1 text-lg"><a className="underline" href={s.instagram}>Instagram</a> · <a className="underline" href={s.facebook}>Facebook</a></dd></div>
          <div><dt className="eyebrow">Location</dt><dd className="mt-1 text-lg">Online store, delivering across Pakistan</dd></div>
        </dl>
      </div>
      <form onSubmit={send} className="h-fit space-y-4 bg-sand p-7">
        <p className="font-display text-3xl text-maroon">Send us a message</p>
        <input className="field" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <textarea className="field" required rows={5} placeholder="How can we help?" value={msg} onChange={(e) => setMsg(e.target.value)} />
        <button className="btn btn-primary w-full">Send on WhatsApp</button>
      </form>
    </div>
  )
}
