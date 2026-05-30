'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glowColor?: string
}

export default function GlowCard({
  children,
  className,
  hover = true,
  glowColor = 'rgba(167,139,250,0.15)',
}: GlowCardProps) {
  return (
    <motion.div
      className={cn(
        'bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl',
        className
      )}
      whileHover={
        hover
          ? {
              boxShadow: `0 0 40px ${glowColor}`,
              borderColor: 'rgba(167,139,250,0.2)',
              scale: 1.01,
            }
          : undefined
      }
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
