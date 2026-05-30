'use client'

import { useState, useEffect } from 'react'

interface ScrollPosition {
  scrollY: number
  isScrolled: boolean
  scrollProgress: number
}

export function useScrollPosition(): ScrollPosition {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isScrolled = scrollY > 50

  const scrollHeight = typeof document !== 'undefined'
    ? document.documentElement.scrollHeight - window.innerHeight
    : 1
  const scrollProgress = scrollHeight > 0
    ? Math.min(1, Math.max(0, scrollY / scrollHeight))
    : 0

  return { scrollY, isScrolled, scrollProgress }
}
