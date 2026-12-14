'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * Like framer-motion's useReducedMotion, but returns false until after
 * hydration so the first client render matches the server HTML (avoids
 * React hydration errors for visitors with reduced motion enabled).
 */
export function useSafeReducedMotion(): boolean {
  const reduce = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && Boolean(reduce)
}
