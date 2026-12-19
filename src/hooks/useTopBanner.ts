'use client'

import { useEffect, useState } from 'react'

export function useTopBanner() {
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    function onScroll() {
      setIsAtTop(window.scrollY === 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return { isAtTop }
}
