'use client'
import { useEffect, useState } from 'react'
import { collection, getDocs, query, orderBy, limit, doc, updateDoc } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getSettings } from '@/lib/data'
import { rs } from '@/lib/price'
import { DEMO, waLink } from '@/lib/config'
import { PageTitle, Card } from '@/components/admin/UI'

const STATUSES = ['Pending', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled']
const phone92 = (p) => { const d = p.replace(/\D/g, ''); return d.startsWith('92') ? d : '92' + d.replace(/^0/, '') }

function printSlip(o) {
  const w = window.open('', '_blank')
  if (!w) return
  w.document.write(`<html><head><title>${o.orderNo}</title><style>body{font-family:sans-serif;padding:24px;max-width:420px}h2{margin:0 0 4px}hr{margin:12px 0}td{padding:2px 8px 2px 0}</style></head><body>
  <h2>Amaiba Collection</h2><div>Order ${o.orderNo}</div><hr>
  <b>${o.customer.name}</b><br>${o.customer.phone}<br>${o.customer.address}, ${o.customer.city}<hr>
  <table>${o.items.map((x) => `<tr><td>${x.qty} x ${x.name}${x.size ? ' (' + x.size + ')' : ''}${x.color ? ' ' + x.color : ''}</td><td>${rs(x.price * x.qty)}</td></tr>`).join('')}</table><hr>
  Delivery: ${rs(o.delivery)}<br><b>${o.payment.method === 'cod' ? 'COLLECT ON DELIVERY: ' : 'Paid in advance. Total: '}${rs(o.total)}</b>
  ${o.customer.notes ? `<hr>Notes: ${o.customer.notes}` : ''}<script>window.onload=()=>window.print()<\/script></body></html>`)
  w.document.close()
}

export default function Orders() {
  const [orders, setOrders] = useState(null)
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const [track, setTrack] = useState({})
  const [wa, setWa] = useState('')

  const load = () => {
    if (DEMO) return setOrders([])
    getDocs(query(collection(getDb(), 'orders'), orderBy('createdAt', 'desc'), limit(300)))
      .then((s) => setOrders(s.docs.map((d) => ({ id: d.id, ...d.data() })))).catch(() => setOrders([]))
  }
  useEffect(() => { load(); getSettings().then((s) => setWa(s.whatsapp)) }, [])

  const patch = async (o, data) => { await updateDoc(doc(getDb(), 'orders', o.id), data); load() }
  const list = (orders || []).filter((o) => filter === 'All' || o.status === filter)

  return (
    <>
      <PageTitle sub="Tap an order to see details and change its status.">Orders</PageTitle>
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {['All', ...STATUSES].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`chip whitespace-nowrap ${filter === s ? 'chip-on' : ''}`}>{s}{s !== 'All' && orders ? ` (${orders.filter((o) => o.status === s).length})` : ''}</button>
        ))}
      </div>
      {orders && list.length === 0 && <p className="py-10 text-center text-ink/60">No orders here yet.</p>}
      {list.map((o) => (
        <Card key={o.id}>
          <button className="flex w-full items-start justify-between text-left" onClick={() => setOpen(open === o.id ? null : o.id)}>
            <div>
              <p className="text-lg font-semibold">{o.customer.name} <span className="text-sm font-normal text-ink/50">{o.orderNo}</span></p>
              <p className="text-ink/60">{o.customer.city} · {new Date(o.createdAt).toLocaleDateString('en-GB')}</p>
            </div>
            <div className="text-right"><p className="font-semibold text-maroon">{rs(o.total)}</p><p className="text-sm">{o.status}</p></div>
          </button>
          {open === o.id && (
            <div className="mt-4 space-y-4 border-t border-gold/30 pt-4">
              <ul>{o.items.map((x, i) => <li key={i}>{x.qty} × {x.name}{x.size ? ` (${x.size})` : ''}{x.color ? `, ${x.color}` : ''} <span className="float-right">{rs(x.price * x.qty)}</span></li>)}</ul>
              <p className="text-ink/70">Delivery {rs(o.delivery)} · <b>{o.payment.method === 'cod' ? 'Cash on delivery' : 'Advance payment'}</b></p>
              <p><b>{o.customer.phone}</b><br />{o.customer.address}, {o.customer.city}{o.customer.notes && <><br /><i>Note: {o.customer.notes}</i></>}</p>
              {o.payment.screenshot && <a className="underline" href={o.payment.screenshot} target="_blank" rel="noreferrer">View payment screenshot</a>}
              <div className="flex flex-wrap gap-2">{STATUSES.map((s) => <button key={s} onClick={() => patch(o, { status: s })} className={`chip ${o.status === s ? 'chip-on' : ''}`}>{s}</button>)}</div>
              <div className="grid grid-cols-2 gap-2">
                <input className="field" placeholder="Courier name" defaultValue={o.courier} onChange={(e) => setTrack({ ...track, [o.id + 'c']: e.target.value })} />
                <input className="field" placeholder="Tracking number" defaultValue={o.trackingNumber} onChange={(e) => setTrack({ ...track, [o.id + 't']: e.target.value })} />
              </div>
              <button className="btn btn-outline w-full" onClick={() => patch(o, { courier: track[o.id + 'c'] ?? o.courier, trackingNumber: track[o.id + 't'] ?? o.trackingNumber })}>Save courier details</button>
              <div className="grid grid-cols-2 gap-2">
                <a className="btn btn-primary" target="_blank" rel="noreferrer" href={`https://wa.me/${phone92(o.customer.phone)}?text=${encodeURIComponent(`Assalam o Alaikum ${o.customer.name}, your Amaiba Collection order ${o.orderNo} is ${o.status.toLowerCase()}.${o.trackingNumber ? ` Courier: ${o.courier || ''} Tracking: ${o.trackingNumber}` : ''}`)}`}>WhatsApp customer</a>
                <button className="btn btn-outline" onClick={() => printSlip(o)}>Print slip</button>
              </div>
            </div>
          )}
        </Card>
      ))}
    </>
  )
}
