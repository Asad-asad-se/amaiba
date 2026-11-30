import PolicyPage from '@/components/PolicyPage'
import JsonLd from '@/components/JsonLd'
import { getSettings } from '@/lib/data'
import { faqs } from '@/lib/policies'

export const revalidate = 60
export const metadata = {
  title: 'FAQ: Delivery, COD, Refund and Exchange',
  description: 'Answers about cash on delivery, delivery time, charges, refund, exchange and sizes at Amaiba Collection.',
  alternates: { canonical: '/faq' },
}

export default async function Page() {
  const s = await getSettings()
  const list = faqs(s)
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  return (<><JsonLd data={ld} /><PolicyPage title="Frequently asked questions" sections={list.map(([q, a]) => ({ h: q, p: [a] }))} /></>)
}
