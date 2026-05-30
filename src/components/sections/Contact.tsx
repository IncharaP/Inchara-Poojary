'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-zinc-50 dark:bg-[#0d0d10] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #fb7185 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.6, ease:[0.16,1,0.3,1] }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">
            06 — Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">Get In Touch</h2>
          <p className="mt-3 text-zinc-500 dark:text-zinc-500 text-base max-w-md">
            Open to frontend roles and interesting projects.
          </p>
        </motion.div>

        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.6, ease:[0.16,1,0.3,1], delay:0.15 }}
          className="mt-12 flex flex-col gap-4 max-w-sm">

          <a href="mailto:incharapoojary03@gmail.com"
            className="flex items-center gap-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 hover:border-rose-400/30 transition-all group">
            <div className="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <p className="text-zinc-400 dark:text-zinc-600 text-xs uppercase tracking-wider">Email</p>
              <p className="text-zinc-900 dark:text-white text-sm font-medium mt-0.5 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                incharapoojary03@gmail.com
              </p>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/incharapoojary/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 hover:border-rose-400/30 transition-all group">
            <div className="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center shrink-0">
              <Linkedin className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <p className="text-zinc-400 dark:text-zinc-600 text-xs uppercase tracking-wider">LinkedIn</p>
              <p className="text-zinc-900 dark:text-white text-sm font-medium mt-0.5 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                linkedin.com/in/incharapoojary
              </p>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4">
            <div className="w-9 h-9 rounded-full bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <p className="text-zinc-400 dark:text-zinc-600 text-xs uppercase tracking-wider">Location</p>
              <p className="text-zinc-900 dark:text-white text-sm font-medium mt-0.5">Udupi, Karnataka</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-zinc-500 dark:text-zinc-500">Available for new opportunities</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
