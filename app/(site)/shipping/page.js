import PolicyPage from '@/components/PolicyPage'
import { getSettings } from '@/lib/data'
import { policyPages, overrideSections } from '@/lib/policies'

export const revalidate = 60

export async function generateMetadata() {
  const s = await getSettings()
  const p = policyPages(s).shipping
  return { title: p.title, description: p.desc, alternates: { canonical: '/shipping' } }
}

export default async function Page() {
  const s = await getSettings()
  const p = policyPages(s).shipping
  const custom = s.policies?.shipping?.trim()
  return <PolicyPage title={p.title} sections={custom ? overrideSections(custom) : p.sections} />
}
