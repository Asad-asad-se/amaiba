'use client'
import { useApp } from './Providers'
import { WhatsApp } from './Icons'
import { waLink } from '@/lib/config'

export default function WhatsAppFloat() {
  const { settings, t } = useApp()
  return (
    <a
      href={waLink(settings.whatsapp, 'Assalam o Alaikum, I have a question about Amaiba Collection.')}
      target="_blank" rel="noopener noreferrer" aria-label={t('orderWa')}
      className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105"
    >
      <WhatsApp size={30} />
    </a>
  )
}
