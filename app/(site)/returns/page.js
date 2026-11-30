import PolicyPage from '@/components/PolicyPage'
import { getSettings } from '@/lib/data'
import { policyPages, overrideSections } from '@/lib/policies'

export const revalidate = 60

export async function generateMetadata() {
  const s = await getSettings()
  const p = policyPages(s).returns
  return { title: p.title, description: p.desc, alternates: { canonical: '/returns' } }
}

export default async function Page() {
  const s = await getSettings()
  const p = policyPages(s).returns
  const custom = s.policies?.returns?.trim()
  return <PolicyPage title={p.title} sections={custom ? overrideSections(custom) : p.sections} />
}
