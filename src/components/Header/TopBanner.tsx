import ContactTarget from '../shared/ContactTarget'
import { textFor, type Locale } from '@/lib/i18n'

// Scroll away in normal flow so the sticky header keeps its anchor offset.
export function TopBanner({ lang }: { lang: Locale }) {
  return (
    <div className="w-full bg-violet-600 text-white">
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
