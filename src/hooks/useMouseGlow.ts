'use client'

import { useEffect, useMemo, useState, type CSSProperties } from 'react'

export function useMouseGlow() {
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    function onMouseMove(event: MouseEvent) {
      setMouseX(event.clientX)
      setMouseY(event.clientY)
      setIsHovered(true)
    }

    function onMouseLeave() {
      setIsHovered(false)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  const glowStyle = useMemo(
    () =>
      ({
        '--mouse-x': `${mouseX}px`,
        '--mouse-y': `${mouseY}px`,
        '--glow-opacity': isHovered ? 1 : 0,
      }) as CSSProperties,
    [mouseX, mouseY, isHovered],
  )

  return { glowStyle }
}
