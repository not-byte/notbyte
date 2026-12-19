'use client'

import Link from 'next/link'
import { useFooter } from '@/hooks/useFooter'

export function FooterCta() {
  const { footerCta } = useFooter()

  return (
    <div className="flex flex-col items-start gap-4 max-w-xs">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-periwinkle-100 text-sm font-medium">
          {footerCta.title}
        </h2>
        <p className="text-light-gray-500 text-xs font-normal">
          {footerCta.description}
        </p>
      </div>

      <Link
        href={footerCta.buttonHref}
        className="px-5 py-2.5 bg-periwinkle-500 text-gray-500 text-xs font-medium inline-flex items-center justify-center transition-opacity duration-150 hover:opacity-90"
      >
        {footerCta.buttonLabel}
      </Link>
    </div>
  )
}
