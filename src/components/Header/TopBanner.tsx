'use client'

import ContactTarget from '../shared/ContactTarget'
import { useLocale } from '@/lib/providers'
import { textFor } from '@/lib/i18n'
import { useTopBanner } from '@/hooks/useTopBanner'

export function TopBanner() {
  const { isAtTop } = useTopBanner()
  const lang = useLocale()

  return (
    <div
      inert={!isAtTop}
      className={`w-full overflow-hidden bg-violet-600 text-white motion-safe:transition-all motion-safe:duration-300 ease-in-out ${
        isAtTop ? 'max-h-12 opacity-100' : 'max-h-0 opacity-0'
      }`}
      aria-hidden={!isAtTop}
    >
      <div className="w-full px-4 md:px-[84px]">
        <div className="flex items-center justify-center gap-2 border-x border-gray-stroke-500 px-6 py-2 text-xs font-medium">
          <span>{textFor(lang, "Przyjmujemy projekty na 2027 rok.", "We are open for new projects in 2027.", "Wir nehmen Projekte für 2027 an.")}</span>
          <ContactTarget className="underline hover:decoration-2">
            {textFor(lang, "Omów projekt", "Discuss a project", "Projekt besprechen")}
          </ContactTarget>
        </div>
      </div>
    </div>
  )
}
