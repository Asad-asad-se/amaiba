import PolicyPage from '@/components/PolicyPage'
import { getSettings } from '@/lib/data'
import { policyPages, overrideSections } from '@/lib/policies'

export const revalidate = 60

export async function generateMetadata() {
  const s = await getSettings()
  const p = policyPages(s).privacy
  return { title: p.title, description: p.desc, alternates: { canonical: '/privacy' } }
}

export default async function Page() {
  const s = await getSettings()
  const p = policyPages(s).privacy
  const custom = s.policies?.privacy?.trim()
  return <PolicyPage title={p.title} sections={custom ? overrideSections(custom) : p.sections} />
}
