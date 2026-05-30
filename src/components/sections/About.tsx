'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin } from 'lucide-react'

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-zinc-50 dark:bg-[#0d0d10] overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12] dark:opacity-[0.08]"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.18) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">About</p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-12">A bit about me.</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr,0.9fr] gap-16 items-start">

          {/* Left — paragraphs only */}
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once:true, margin:'-80px' }} className="space-y-5">
            <motion.p variants={itemVariants} className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              I'm a Frontend Developer based in Udupi, Karnataka, with 1.5+ years of experience building production-grade SaaS applications. I specialize in React.js, Next.js, and TypeScript.
            </motion.p>
            <motion.p variants={itemVariants} className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              At Ordrio Technologies, I've shipped a multi-tenant admin panel, a desktop POS application (Electron.js), and a customer-facing e-commerce storefront — working across the full frontend lifecycle from design handoff to deployment.
            </motion.p>
            <motion.p variants={itemVariants} className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
              I care about writing clean, maintainable code and building interfaces people actually enjoy using.
            </motion.p>
          </motion.div>

          {/* Right — Quick Info card only */}
          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.7, ease:[0.16,1,0.3,1], delay:0.1 }}>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6">Quick Info</p>
              <ul className="flex flex-col gap-5">
                {[
                  { Icon: Briefcase, label: 'Currently at', value: 'Ordrio Technologies' },
                  { Icon: MapPin,    label: 'Based in',     value: 'Udupi, Karnataka' },
                  { Icon: GraduationCap, label: 'Education', value: 'MCA — SJEC Mangalore' },
                ].map(({ Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon className="w-4 h-4 mt-0.5 shrink-0 text-rose-400 dark:text-rose-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-zinc-900 dark:text-white">{value}</p>
                    </div>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <span className="mt-1 shrink-0 relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                  </span>
                  <div>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-0.5">Status</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-white">Open to opportunities</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
