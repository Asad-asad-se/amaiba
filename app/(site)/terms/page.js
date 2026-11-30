import PolicyPage from '@/components/PolicyPage'
import { getSettings } from '@/lib/data'
import { policyPages, overrideSections } from '@/lib/policies'

export const revalidate = 60

export async function generateMetadata() {
  const s = await getSettings()
  const p = policyPages(s).terms
  return { title: p.title, description: p.desc, alternates: { canonical: '/terms' } }
}

export default async function Page() {
  const s = await getSettings()
  const p = policyPages(s).terms
  const custom = s.policies?.terms?.trim()
  return <PolicyPage title={p.title} sections={custom ? overrideSections(custom) : p.sections} />
}
