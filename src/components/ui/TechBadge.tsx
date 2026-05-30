'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TechBadgeProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function TechBadge({ name, size = 'md', className }: TechBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  }

  return (
    <motion.span
      className={cn(
        'inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.08] text-gray-400 font-mono transition-colors',
        sizeClasses[size],
        className
      )}
      whileHover={{
        scale: 1.05,
        borderColor: 'rgba(167,139,250,0.4)',
        color: '#ddd6fe',
      }}
      transition={{ duration: 0.2 }}
    >
      {name}
    </motion.span>
  )
}
