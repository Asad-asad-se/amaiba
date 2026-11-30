'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { doc, setDoc } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getSettings } from '@/lib/data'
import { uploadImage } from '@/lib/upload'
import { DEFAULT_SETTINGS, DEMO } from '@/lib/config'
import { PageTitle, Card, Label } from '@/components/admin/UI'

const POLICY_HINT = 'Leave empty to use the standard text. Start a line with "# " for a heading. Separate paragraphs with a blank line.'

export default function Settings() {
  const [s, setS] = useState(DEFAULT_SETTINGS)
  const [cats, setCats] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [up, setUp] = useState(false)

  useEffect(() => { getSettings().then((x) => { setS(x); setCats(x.categories.join(', ')) }) }, [])
  const set = (k, v) => setS((x) => ({ ...x, [k]: v }))
  const nest = (g, k, v) => setS((x) => ({ ...x, [g]: { ...x[g], [k]: v } }))

  async function hero(e) {
    const file = e.target.files?.[0]; if (!file) return
    setUp(true)
    try { set('heroImage', await uploadImage(file, 'site')) } catch { alert('Could not upload the photo.') }
    setUp(false)
  }

  async function save() {
    if (DEMO) return alert('Demo mode: nothing is saved.')
    setBusy(true); setMsg('')
    const categories = cats.split(',').map((c) => c.trim().toLowerCase()).filter(Boolean)
    const { saleBanner, ...rest } = s
    try {
      await setDoc(doc(getDb(), 'settings', 'site'), {
        ...rest, whatsapp: s.whatsapp.replace(/\D/g, ''), deliveryCharge: Number(s.deliveryCharge) || 0, freeAbove: Number(s.freeAbove) || 0,
        categories: categories.length ? categories : DEFAULT_SETTINGS.categories,
      }, { merge: true })
      setMsg('Saved. Your website will show the changes within a minute.')
    } catch { setMsg('Could not save. Please try again.') }
    setBusy(false)
  }

  const T = ({ k, ph }) => <input className="field" placeholder={ph} value={s[k] ?? ''} onChange={(e) => set(k, e.target.value)} />

  return (
    <>
      <PageTitle sub="Change your shop details. Tap Save at the bottom when you are done.">Settings</PageTitle>

      <Card>
        <p className="font-semibold text-maroon">Contact and social</p>
        <Label hint="with 92, e.g. 923036564690">WhatsApp number</Label><T k="whatsapp" />
        <Label>Email</Label><T k="email" />
        <Label>Instagram link</Label><T k="instagram" />
        <Label>Facebook link</Label><T k="facebook" />
      </Card>

      <Card>
        <p className="font-semibold text-maroon">Top bar and home page</p>
        <Label hint="Small line at the very top">Announcement</Label><T k="announcement" />
        <Label hint="Put a comma where the line should break">Big heading</Label><T k="heroTitle" />
        <Label>Short text under heading</Label>
        <textarea className="field" rows={3} value={s.heroText} onChange={(e) => set('heroText', e.target.value)} />
        <Label>Home page photo</Label>
        {s.heroImage && <div className="relative mb-3 aspect-[4/5] w-40 overflow-hidden bg-sand"><Image src={s.heroImage} alt="" fill sizes="160px" className="object-cover" /></div>}
        <label className="btn btn-outline w-full cursor-pointer">{up ? 'Uploading...' : s.heroImage ? 'Change photo' : 'Choose photo'}<input type="file" accept="image/*" className="hidden" onChange={hero} /></label>
        {s.heroImage && <button type="button" onClick={() => set('heroImage', '')} className="mt-3 text-sm underline">Remove photo</button>}
      </Card>

      <Card>
        <p className="font-semibold text-maroon">Delivery</p>
        <Label>Delivery charges (Rs)</Label><input className="field" type="number" inputMode="numeric" value={s.deliveryCharge} onChange={(e) => set('deliveryCharge', e.target.value)} />
        <Label hint="Orders at or above this get free delivery">Free delivery above (Rs)</Label><input className="field" type="number" inputMode="numeric" value={s.freeAbove} onChange={(e) => set('freeAbove', e.target.value)} />
        <Label>Delivery time</Label><T k="deliveryDays" ph="3 to 5 working days" />
      </Card>

      <Card>
        <p className="font-semibold text-maroon">Advance payment details</p>
        <p className="text-sm text-ink/60">Leave empty to ask customers to message you on WhatsApp.</p>
        <Label>JazzCash number</Label><input className="field" value={s.advance.jazzcash} onChange={(e) => nest('advance', 'jazzcash', e.target.value)} />
        <Label>EasyPaisa number</Label><input className="field" value={s.advance.easypaisa} onChange={(e) => nest('advance', 'easypaisa', e.target.value)} />
        <Label>Bank account details</Label><textarea className="field" rows={3} value={s.advance.bank} onChange={(e) => nest('advance', 'bank', e.target.value)} />
      </Card>

      <Card>
        <p className="font-semibold text-maroon">Styles (categories)</p>
        <Label hint="Separate with commas">Style list</Label>
        <input className="field" value={cats} onChange={(e) => setCats(e.target.value)} placeholder="2-piece, 3-piece" />
      </Card>

      <Card>
        <p className="font-semibold text-maroon">Policy pages</p>
        <p className="text-sm text-ink/60">{POLICY_HINT}</p>
        {[['returns', 'Return and refund'], ['shipping', 'Shipping and delivery'], ['privacy', 'Privacy policy'], ['terms', 'Terms and conditions']].map(([k, l]) => (
          <div key={k}><Label>{l}</Label><textarea className="field" rows={5} value={s.policies[k]} onChange={(e) => nest('policies', k, e.target.value)} /></div>
        ))}
      </Card>

      <div className="sticky bottom-24 z-30">
        <button disabled={busy} onClick={save} className="btn btn-primary w-full text-lg shadow-lg">{busy ? 'Saving...' : 'Save changes'}</button>
        {msg && <p className="mt-3 bg-cream p-2 text-center font-semibold text-maroon">{msg}</p>}
      </div>
    </>
  )
}
