'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
  duration?: number
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className,
  duration = 0.7,
}: ScrollRevealProps) {
  const initial: { opacity: number; x?: number; y?: number } = { opacity: 0 }

  if (direction === 'up') initial.y = 40
  else if (direction === 'down') initial.y = -40
  else if (direction === 'left') initial.x = 40
  else if (direction === 'right') initial.x = -40

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
