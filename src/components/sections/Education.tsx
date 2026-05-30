'use client'

import React from 'react'
import { motion } from 'framer-motion'

const educationData = [
  {
    short: 'MCA',
    degree: 'Master of Computer Applications',
    institution: 'St. Joseph Engineering College',
    location: 'Mangalore, Karnataka',
    score: '8.13 CGPA',
    year: '2022 — 2024',
  },
  {
    short: 'BCA',
    degree: 'Bachelor of Computer Applications',
    institution: 'Mahatma Gandhi Memorial College',
    location: 'Udupi, Karnataka',
    score: '83.51%',
    year: '2019 — 2022',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 bg-zinc-50 dark:bg-[#0d0d10] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #f43f5e 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-rose-500 dark:text-rose-400 text-xs font-mono uppercase tracking-[0.3em]">
            05 — Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mt-3 leading-tight">
            Academic Background
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((item, i) => (
            <motion.div
              key={item.short}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="relative bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] rounded-2xl p-8 hover:border-rose-400/30 transition-all overflow-hidden"
            >
              <div className="absolute left-0 top-8 bottom-8 w-[3px] bg-gradient-to-b from-rose-400 to-rose-600 rounded-r-full" />

              <p className="text-6xl font-black text-rose-400/30 dark:text-rose-400/25 leading-none select-none">
                {item.short}
              </p>

              <h3 className="text-zinc-900 dark:text-white font-semibold text-lg mt-3 leading-snug">
                {item.degree}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">{item.institution}</p>
              <p className="text-zinc-400 dark:text-zinc-600 text-xs mt-0.5">{item.location}</p>

              <div className="flex items-center justify-between mt-6 pt-5 border-t border-zinc-100 dark:border-white/[0.05]">
                <span className="text-rose-500 dark:text-rose-300 font-semibold text-sm">{item.score}</span>
                <span className="text-zinc-400 dark:text-zinc-600 text-xs font-mono">{item.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
