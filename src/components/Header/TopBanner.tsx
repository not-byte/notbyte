'use client'

import Link from 'next/link'
import { useTopBanner } from '@/hooks/useTopBanner'

export function TopBanner() {
  const { isAtTop } = useTopBanner()

  return (
    <div
      inert={!isAtTop}
      className={`w-full overflow-hidden bg-violet-600 text-white transition-all duration-300 ease-in-out ${
        isAtTop ? 'max-h-12 opacity-100' : 'max-h-0 opacity-0'
      }`}
      aria-hidden={!isAtTop}
    >
      <div className="w-full px-4 md:px-[84px]">
        <div className="flex items-center justify-center gap-2 border-x border-gray-stroke-500 px-6 py-2 text-xs font-medium">
          <span>We are open for new projects in 2027.</span>
          <Link href="?showDialog=y" scroll={false} aria-haspopup="dialog" className="underline hover:decoration-2">
            Book a call
          </Link>
        </div>
      </div>
    </div>
  )
}
