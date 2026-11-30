'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth'
import { getAuthInstance } from '@/lib/firebase'
import { DEMO } from '@/lib/config'
import { Home, Hanger, Tag, Box, Gear } from '../Icons'

const NAV = [['/admin', 'Home', Home], ['/admin/suits', 'Suits', Hanger], ['/admin/sales', 'Sales', Tag], ['/admin/orders', 'Orders', Box], ['/admin/settings', 'Settings', Gear]]

function Login() {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  async function login(e) {
    e.preventDefault(); setBusy(true); setMsg('')
    try { await signInWithEmailAndPassword(getAuthInstance(), email.trim(), pass) }
    catch { setMsg('The email or password is not correct. Please try again.') }
    setBusy(false)
  }
  async function reset() {
    if (!email) return setMsg('Type your email above first, then tap "Forgot password".')
    try { await sendPasswordResetEmail(getAuthInstance(), email.trim()); setMsg('We sent a password reset link to your email.') }
    catch { setMsg('Could not send the email. Please check the address.') }
  }
  return (
    <div className="adm grid min-h-screen place-items-center bg-cream px-5">
      <form onSubmit={login} className="w-full max-w-sm">
        <Image src="/monogram.png" alt="Amaiba" width={512} height={512} className="mx-auto h-28 w-28 rounded-full" sizes="(max-width:768px) 150px, 200px" />
        <h1 className="mt-5 text-center font-display text-4xl text-maroon">Shop Admin</h1>
        <p className="mb-6 text-center text-ink/60">Sign in to manage your store</p>
        <input className="field mb-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        <input className="field mb-4" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" />
        {msg && <p className="mb-3 text-sm font-semibold text-maroon">{msg}</p>}
        <button disabled={busy} className="btn btn-primary w-full">{busy ? 'Please wait...' : 'Sign in'}</button>
        <button type="button" onClick={reset} className="mt-4 block w-full text-center text-sm underline">Forgot password</button>
      </form>
    </div>
  )
}

export default function AdminShell({ children }) {
  const [user, setUser] = useState(DEMO ? { email: 'demo' } : undefined)
  const path = usePathname()

  useEffect(() => {
    if (DEMO) return
    return onAuthStateChanged(getAuthInstance(), (u) => setUser(u || null))
  }, [])

  if (user === undefined) return <div className="grid min-h-screen place-items-center">Loading...</div>
  if (!user) return <Login />

  return (
    <div className="adm min-h-screen bg-cream pb-32">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gold/30 bg-cream/95 px-4 py-3 backdrop-blur">
        <Link href="/admin" className="flex items-center gap-3">
          <Image src="/monogram.png" alt="" width={64} height={64} className="h-10 w-10 rounded-full" sizes="(max-width:768px) 150px, 200px" />
          <span className="font-display text-2xl text-maroon">Amaiba Admin</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" target="_blank" className="underline">View website</Link>
          {!DEMO && <button onClick={() => signOut(getAuthInstance())} className="underline">Log out</button>}
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-gold/40 bg-cream">
        {NAV.map(([href, label, Icon]) => {
          const on = href === '/admin' ? path === '/admin' : path.startsWith(href)
          return (
            <Link key={href} href={href} className={`flex flex-col items-center gap-1 py-3 text-xs ${on ? 'text-maroon font-semibold' : 'text-ink/60'}`}>
              <Icon size={26} />{label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
