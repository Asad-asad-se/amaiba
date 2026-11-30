'use client'
import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { dict } from '@/lib/i18n'
import { deliveryFor } from '@/lib/price'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export default function Providers({ settings, children }) {
  const [lang, setLang] = useState('en')
  const [items, setItems] = useState([])
  const [ready, setReady] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem('amaiba_cart') || '[]'))
  
    } catch {}
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem('amaiba_cart', JSON.stringify(items)) } catch {}
  }, [items, ready])

  useEffect(() => {
    const el = document.documentElement
    el.lang = lang
    el.dir = lang === 'ur' ? 'rtl' : 'ltr'
    if (ready) try { localStorage.setItem('amaiba_lang', lang) } catch {}
  }, [lang, ready])

  const flash = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }, [])

  const add = useCallback((it, qty = 1) => {
    setItems((cur) => {
      const key = [it.id, it.size, it.color].join('|')
      const f = cur.find((x) => x.key === key)
      return f ? cur.map((x) => (x.key === key ? { ...x, qty: Math.min(10, x.qty + qty) } : x)) : [...cur, { ...it, key, qty }]
    })
  }, [])
  const setQty = (key, qty) => setItems((c) => c.map((x) => (x.key === key ? { ...x, qty: Math.max(1, Math.min(10, qty)) } : x)))
  const remove = (key) => setItems((c) => c.filter((x) => x.key !== key))
  const clear = () => setItems([])

  const subtotal = items.reduce((a, x) => a + x.price * x.qty, 0)
  const count = items.reduce((a, x) => a + x.qty, 0)
  const delivery = deliveryFor(subtotal, settings)
  const t = (k) => dict[lang]?.[k] ?? dict.en[k] ?? k

  return (
    <Ctx.Provider value={{ settings, lang, setLang, t, items, add, setQty, remove, clear, subtotal, count, delivery, flash }}>
      {children}
      <div
        aria-live="polite"
        className={`fixed left-1/2 -translate-x-1/2 bottom-24 z-[70] bg-maroon text-cream text-sm px-5 py-3 shadow-lg transition-all duration-300 ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
      >
        {toast}
      </div>
    </Ctx.Provider>
  )
}
