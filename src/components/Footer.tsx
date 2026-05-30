'use client'

import React from 'react'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const { scrollY } = useScrollPosition()

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace('#', ''))
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b]">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Name */}
          <p className="text-sm font-semibold text-zinc-900 dark:text-white tracking-wide">
            Inchara Poojary
          </p>

          {/* Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <button key={link.href} onClick={() => scrollTo(link.href)}
                className="text-xs text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors uppercase tracking-wider">
                {link.label}
              </button>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-zinc-400 dark:text-zinc-600 whitespace-nowrap">
            © {new Date().getFullYear()} Inchara Poojary
          </p>
        </div>
      </footer>

      {/* Scroll to top */}
      <AnimatePresence>
        {scrollY > 300 && (
          <motion.button
            initial={{ opacity:0, scale:0.8 }}
            animate={{ opacity:1, scale:1 }}
            exit={{ opacity:0, scale:0.8 }}
            onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-50 w-10 h-10 bg-rose-500 dark:bg-rose-400 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
