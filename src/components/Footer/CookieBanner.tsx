'use client'

import Link from 'next/link'
import { useCookieConsent } from '@/hooks/useCookieConsent'

export function CookieBanner() {
  const { isVisible, acceptAll, openSettings } = useCookieConsent()

  if (!isVisible) return null

  return (
    <aside
      className="fixed bottom-0 inset-x-0 z-50 w-full px-4 md:px-[84px] bg-white"
      aria-label="Cookie consent"
    >
      <div className="w-full p-6 bg-white border-x border-gray-stroke-500 flex flex-col md:flex-row justify-start items-start gap-9">
        <div className="flex flex-1 flex-col items-start justify-start gap-3">
          <h2 className="text-night-900 text-xl font-semibold">
            This website uses cookies
          </h2>
          <p className="text-sm font-normal text-gray-800">
            We use cookies to make our websites and services operate correctly, to understand how
            visitors engage with use and to improve our product and marketing efforts. See our cookie
            policy for more information{' '}
            <Link
              href="/cookies"
              className="text-sm font-semibold text-violet-500 hover:underline"
            >
              (Cookie Policy)
            </Link>
          </p>
        </div>

        <div className="w-full md:w-44 flex flex-col justify-start items-stretch gap-3.5 shrink-0">
          <button
            type="button"
            className="px-6 py-3 border border-gray-stroke-500 inline-flex justify-center items-center text-night-900 text-sm font-normal cursor-pointer transition-opacity duration-150 hover:opacity-80"
            onClick={openSettings}
          >
            Cookies settings
          </button>
          <button
            type="button"
            className="px-6 py-3 bg-violet-500 inline-flex justify-center items-center text-periwinkle-100 text-sm font-medium cursor-pointer transition-opacity duration-150 hover:opacity-90"
            onClick={acceptAll}
          >
            Accept all cookies
          </button>
        </div>
      </div>
    </aside>
  )
}
