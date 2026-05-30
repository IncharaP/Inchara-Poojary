'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface SectionHeaderProps {
  number: string
  label: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  number,
  label,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={`${align === 'center' ? 'text-center mx-auto' : ''} ${className ?? ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="text-violet-400 text-xs font-mono uppercase tracking-[0.3em]">
        {number} — {label}
      </span>
      <h2 className="text-4xl md:text-5xl font-black text-white mt-3 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-gray-500 mt-4 text-lg ${align === 'center' ? 'mx-auto' : ''} max-w-xl`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
