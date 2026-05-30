'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Download, Linkedin } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
}

function DevIllustration() {
  return (
    <svg viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[520px]" aria-hidden="true">
      <rect x="20" y="20" width="460" height="360" rx="16" className="fill-zinc-50 dark:fill-zinc-900/60" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      <rect x="48" y="48" width="280" height="190" rx="10" className="fill-white dark:fill-zinc-800" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x="48" y="48" width="280" height="32" rx="10" className="fill-zinc-100 dark:fill-zinc-700" />
      <rect x="48" y="68" width="280" height="12" className="fill-zinc-100 dark:fill-zinc-700" />
      <circle cx="70" cy="64" r="5" fill="#ef4444" />
      <circle cx="88" cy="64" r="5" fill="#f59e0b" />
      <circle cx="106" cy="64" r="5" fill="#22c55e" />
      <rect x="64" y="98"  width="120" height="8" rx="4" className="fill-rose-400/70" />
      <rect x="64" y="116" width="80"  height="8" rx="4" className="fill-zinc-300 dark:fill-zinc-600" />
      <rect x="154" y="116" width="50" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="64" y="134" width="100" height="8" rx="4" className="fill-zinc-300 dark:fill-zinc-600" />
      <rect x="174" y="134" width="60" height="8" rx="4" className="fill-rose-400/50" />
      <rect x="64" y="152" width="140" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="64" y="170" width="90"  height="8" rx="4" className="fill-zinc-300 dark:fill-zinc-600" />
      <rect x="164" y="170" width="40" height="8" rx="4" className="fill-rose-400/60" />
      <rect x="64" y="188" width="115" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-700" />
      <rect x="64" y="206" width="70"  height="8" rx="4" className="fill-zinc-300 dark:fill-zinc-600" />
      <rect x="144" y="206" width="55" height="8" rx="4" className="fill-zinc-200 dark:fill-zinc-700" />
      <motion.g animate={{ y: [0,-8,0] }} transition={{ repeat:Infinity, duration:5, ease:'easeInOut', delay:0.5 }}>
        <rect x="48" y="258" width="155" height="90" rx="8" className="fill-white dark:fill-zinc-800" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.5" />
        <rect x="64" y="274" width="60" height="6" rx="3" className="fill-rose-400/80" />
        <rect x="64" y="289" width="100" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
        <rect x="64" y="302" width="80" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
        <rect x="64" y="320" width="50" height="16" rx="4" className="fill-rose-400 dark:fill-rose-400" />
        <rect x="70" y="326" width="38" height="4" rx="2" className="fill-white/80" />
      </motion.g>
      <motion.g animate={{ y: [0,-10,0] }} transition={{ repeat:Infinity, duration:6, ease:'easeInOut', delay:1.2 }}>
        <rect x="348" y="60" width="115" height="130" rx="10" className="fill-white dark:fill-zinc-800" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.5" />
        <rect x="362" y="76" width="50" height="5" rx="2.5" className="fill-zinc-300 dark:fill-zinc-600" />
        <rect x="362" y="89" width="70" height="14" rx="4" className="fill-rose-400/80" />
        <rect x="362" y="114" width="14" height="30" rx="3" className="fill-rose-400/60" />
        <rect x="382" y="124" width="14" height="20" rx="3" className="fill-rose-400/40" />
        <rect x="402" y="108" width="14" height="36" rx="3" className="fill-rose-400/70" />
        <rect x="422" y="118" width="14" height="26" rx="3" className="fill-rose-400/50" />
        <rect x="362" y="157" width="60" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
        <rect x="362" y="169" width="44" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
      </motion.g>
      <motion.g animate={{ y: [0,-6,0] }} transition={{ repeat:Infinity, duration:7, ease:'easeInOut', delay:2 }}>
        <rect x="310" y="258" width="160" height="90" rx="8" className="fill-white dark:fill-zinc-800" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.5" />
        <rect x="326" y="274" width="55" height="6" rx="3" className="fill-zinc-900/80 dark:fill-white/80" />
        <rect x="326" y="289" width="110" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
        <rect x="326" y="302" width="90" height="5" rx="2.5" className="fill-zinc-200 dark:fill-zinc-700" />
        <rect x="326" y="318" width="38" height="14" rx="7" className="fill-rose-400/15 dark:fill-rose-400/20" />
        <rect x="370" y="318" width="44" height="14" rx="7" className="fill-rose-400/15 dark:fill-rose-400/20" />
        <rect x="420" y="318" width="34" height="14" rx="7" className="fill-rose-400/15 dark:fill-rose-400/20" />
      </motion.g>
      <path d="M 328 143 C 348 143, 348 120, 348 120" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="6 4" strokeLinecap="round" className="animate-dash" opacity="0.5" />
      <path d="M 128 238 C 128 248, 128 258, 128 258" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="6 4" strokeLinecap="round" className="animate-dash" opacity="0.5" />
      <path d="M 203 303 C 256 303, 256 303, 310 303" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="6 4" strokeLinecap="round" className="animate-dash" opacity="0.4" />
      <path d="M 405 190 C 405 224, 405 258, 405 258" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="6 4" strokeLinecap="round" className="animate-dash" opacity="0.4" />
      <circle cx="328" cy="143" r="4" fill="#fb7185" />
      <circle cx="348" cy="120" r="4" fill="#fb7185" />
      <circle cx="128" cy="238" r="4" fill="#fb7185" />
      <circle cx="128" cy="258" r="4" fill="#fb7185" />
      <circle cx="203" cy="303" r="4" fill="#fb7185" />
      <circle cx="310" cy="303" r="4" fill="#fb7185" />
      <circle cx="405" cy="190" r="4" fill="#fb7185" />
      <circle cx="405" cy="258" r="4" fill="#fb7185" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white dark:bg-[#09090b] overflow-hidden">
      <div className="absolute inset-0 bg-dot-light dark:bg-dot-dark bg-dot opacity-60 dark:opacity-100 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, var(--hero-bg,white) 100%)' }} aria-hidden="true" />
      <style>{`:root{--hero-bg:white}.dark{--hero-bg:#09090b}`}</style>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center py-24">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-5">

          {/* Status badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1.5">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Open to work
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
              <span className="text-zinc-900 dark:text-white">Inchara Poojary</span>
            </h1>
          </motion.div>

          {/* Role — static */}
          <motion.div variants={itemVariants}>
            <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 font-medium">
              Frontend Developer
            </p>
          </motion.div>

          {/* Location */}
          <motion.div variants={itemVariants}>
            <p className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              Udupi, Karnataka, India
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div variants={itemVariants}>
            <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed max-w-lg">
              Frontend developer with 1.5+ years building production SaaS products. I care about clean code, great UX, and shipping things that work.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div variants={itemVariants}>
            <div className="flex gap-3 flex-wrap items-center">
              <a href="https://www.linkedin.com/in/incharapoojary/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-200 rounded-lg px-5 py-2.5 font-medium transition-colors">
                <Linkedin className="w-4 h-4 shrink-0" />
                LinkedIn
              </a>
              <a href="https://drive.google.com/uc?export=download&id=1_TvlFt5cR4wT0BfC0vMhFx7M7sDDWuWX" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-rose-500 dark:text-rose-400 hover:underline transition-colors">
                <Download className="w-4 h-4 shrink-0" />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Email — visible */}
          <motion.div variants={itemVariants}>
            <a href="mailto:incharapoojary03@gmail.com"
              className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors">
              incharapoojary03@gmail.com
            </a>
          </motion.div>

        </motion.div>

        {/* Right column — SVG */}
        <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.8, ease:[0.16,1,0.3,1], delay:0.3 }}
          className="hidden lg:flex items-center justify-center">
          <motion.div animate={{ y:[0,-10,0] }} transition={{ repeat:Infinity, duration:6, ease:'easeInOut' }} className="w-full">
            <DevIllustration />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:2, ease:'easeInOut' }}>
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="text-zinc-400" aria-hidden="true">
          <path d="M1 1L10 10L19 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  )
}
