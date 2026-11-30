'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { getProducts } from '@/lib/data'
import { rs } from '@/lib/price'
import { DEMO } from '@/lib/config'
import { PageTitle, Card } from '@/components/admin/UI'
import { Plus } from '@/components/Icons'

export default function Dashboard() {
  const [orders, setOrders] = useState([])
  const [suits, setSuits] = useState(0)

  useEffect(() => {
    getProducts().then((p) => setSuits(p.length))
    if (DEMO) return
    getDocs(query(collection(getDb(), 'orders'), orderBy('createdAt', 'desc'), limit(500)))
      .then((s) => setOrders(s.docs.map((d) => ({ id: d.id, ...d.data() })))).catch(() => {})
  }, [])

  const today = new Date(); today.setHours(0, 0, 0, 0)
  const stats = [
    ['Orders today', orders.filter((o) => o.createdAt >= today.getTime()).length],
    ['Waiting for you', orders.filter((o) => o.status === 'Pending').length],
    ['Sales (delivered)', rs(orders.filter((o) => o.status === 'Delivered').reduce((a, o) => a + o.total, 0))],
    ['Suits in shop', suits],
  ]
  return (
    <>
      <PageTitle sub="Everything you need, in one place.">Welcome</PageTitle>
      <Link href="/admin/suits/form" className="btn btn-primary mb-6 w-full text-lg"><Plus /> Add a new suit</Link>
      <div className="grid grid-cols-2 gap-3">
        {stats.map(([k, v]) => (
          <Card key={k} className="!mb-0"><p className="text-sm text-ink/60">{k}</p><p className="mt-1 font-display text-4xl text-maroon">{v}</p></Card>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        <Link href="/admin/orders" className="btn btn-outline w-full">See orders</Link>
        <Link href="/admin/sales" className="btn btn-outline w-full">Run a sale</Link>
      </div>
    </>
  )
}
