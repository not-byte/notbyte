'use client'

import { useFooter } from '@/hooks/useFooter'
import { ChevronDownIcon, GlobeIcon } from './icons'

export function FooterLanguageSelector() {
  const {
    availableLanguages,
    isLanguageMenuOpen,
    currentLanguage,
    toggleLanguageMenu,
    selectLanguage,
  } = useFooter()

  return (
    <div className="relative">
      <button
        type="button"
        className="px-4 py-2 bg-periwinkle-500 inline-flex justify-center items-center gap-2.5 cursor-pointer"
        aria-expanded={isLanguageMenuOpen}
        aria-haspopup="listbox"
        onClick={toggleLanguageMenu}
      >
        <GlobeIcon />
        <span className="text-xs font-medium text-gray-500">
          {currentLanguage}
        </span>
        <ChevronDownIcon />
      </button>

      <div className="absolute right-0 bottom-full z-10 min-w-full overflow-hidden">
        <ul
          className={`bg-periwinkle-500 min-w-full py-1 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-transform duration-200 ease-in-out ${
            isLanguageMenuOpen ? 'translate-y-0' : 'translate-y-full pointer-events-none'
          }`}
          role="listbox"
          aria-label="Select language"
          aria-hidden={!isLanguageMenuOpen}
        >
          {availableLanguages
            .filter((lang) => lang !== currentLanguage)
            .map((lang) => (
              <li key={lang} role="option" aria-selected={false}>
                <button
                  type="button"
                  className="w-full px-4 py-2 bg-transparent text-gray-500 text-xs font-medium text-left cursor-pointer hover:bg-slate-200"
                  onClick={() => selectLanguage(lang)}
                >
                  {lang}
                </button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}
