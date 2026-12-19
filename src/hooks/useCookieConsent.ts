'use client'

import { useState } from 'react'

export function useCookieConsent() {
  const [isVisible, setIsVisible] = useState(true)

  function acceptAll() {
    setIsVisible(false)
  }

  function openSettings() {
    // Hook for cookie settings modal
  }

  return {
    isVisible,
    acceptAll,
    openSettings,
  }
}
