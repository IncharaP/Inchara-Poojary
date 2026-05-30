'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Calendar, ExternalLink, CheckCircle2 } from 'lucide-react'

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

const yearVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: 'easeOut' },
  },
}

interface TechPillProps {
  label: string
}

function TechPill({ label }: TechPillProps) {
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full
        bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300
        backdrop-blur-xl transition-all duration-300
        hover:border-rose-400/30 hover:text-rose-500 dark:hover:text-rose-400"
    >
      {label}
    </span>
  )
}

interface ResponsibilityItemProps {
  text: string
}

function ResponsibilityItem({ text }: ResponsibilityItemProps) {
  return (
    <motion.li variants={staggerItem} className="flex gap-3 items-start">
      <CheckCircle2
        className="text-rose-500 dark:text-rose-400 mt-0.5 shrink-0"
        size={16}
      />
      <span className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{text}</span>
    </motion.li>
  )
}

interface ProductCardProps {
  name: string
  href: string
}

function ProductCard({ name, href }: ProductCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 min-w-0 flex items-center justify-between gap-2
        bg-white dark:bg-white/[0.03] backdrop-blur-xl border border-zinc-200 dark:border-white/[0.06] rounded-xl px-4 py-3
        text-zinc-700 dark:text-zinc-300 text-sm font-medium
        transition-all duration-300
        hover:border-rose-400/30 hover:text-rose-500 dark:hover:text-rose-400
        cursor-pointer group"
    >
      <span className="truncate">{name}</span>
      <ExternalLink size={14} className="shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
    </a>
  )
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const ordrioResponsibilities = [
    'Built and maintained SaaS applications across web and desktop',
    'Developed reusable component libraries and custom React hooks',
    'Integrated RESTful APIs and managed state with Redux Toolkit',
    'Built responsive admin dashboards and complex form flows',
    'Developed cross-platform desktop apps using Electron.js',
    'Collaborated with backend teams in Agile sprints and code reviews',
  ]

  const arohaResponsibilities = [
    'Built client websites using HTML, CSS, JavaScript, and WordPress',
    'Implemented UI designs from mockups with accuracy',
    'Resolved bugs and improved page performance',
    'Delivered responsive, cross-browser compatible layouts',
  ]

  const ordrioTech = [
    'React.js',
    'Next.js',
    'TypeScript',
    'Redux Toolkit',
    'Tailwind CSS',
    'REST APIs',
    'Electron.js',
  ]

  const arohaТech = ['React.js', 'HTML', 'CSS', 'JavaScript', 'WordPress']

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-zinc-50 dark:bg-[#0d0d10] overflow-hidden"
    >
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        {/* Top gradient fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 dark:from-[#050505] to-transparent" />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 dark:from-[#050505] to-transparent" />
        {/* Floating orb left */}
        <div
          className="absolute -left-64 top-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244,63,94,0.04) 0%, transparent 70%)',
          }}
        />
        {/* Floating orb right */}
        <div
          className="absolute -right-64 bottom-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244,63,94,0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
        >
          <motion.span
            variants={staggerItem}
            className="text-rose-500 dark:text-rose-400 text-xs font-mono uppercase tracking-[0.3em]"
          >
            02 — Experience
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 dark:text-white mt-3 leading-tight tracking-tight"
          >
            Work Experience
          </motion.h2>
        </motion.div>

        {/* ── ORDRIO TECHNOLOGIES ── */}
        <div className="relative mt-24">
          {/* Background year text */}
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={yearVariants}
            aria-hidden="true"
            className="absolute -top-16 right-0 text-[15rem] font-black text-zinc-200/20 dark:text-white/[0.03] select-none pointer-events-none leading-none"
          >
            2025
          </motion.span>

          <div className="grid lg:grid-cols-[1fr,1.2fr] gap-12 items-start">
            {/* LEFT — Sticky info */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:sticky lg:top-24"
            >
              {/* Current Role badge */}
              <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-xs rounded-full px-3 py-1.5 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                CURRENT ROLE
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mt-4 leading-tight tracking-tight">
                Frontend Developer
              </h3>
              <p className="text-2xl text-rose-500 dark:text-rose-400 font-bold mt-1">
                Ordrio Technologies
              </p>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500 text-sm">
                  <Calendar size={14} />
                  Jan 2025 — Present
                </span>
                <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500 text-sm">
                  <MapPin size={14} />
                  Udupi, Karnataka
                </span>
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {ordrioTech.map((tech) => (
                  <TechPill key={tech} label={tech} />
                ))}
              </div>
            </motion.div>

            {/* RIGHT — Cards */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              {/* Responsibilities card */}
              <div
                className="bg-white dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.06] rounded-2xl p-8
                  shadow-[0_0_30px_rgba(244,63,94,0.05)] dark:shadow-[0_0_30px_rgba(253,164,175,0.05)]
                  hover:shadow-[0_0_40px_rgba(244,63,94,0.10)] dark:hover:shadow-[0_0_40px_rgba(253,164,175,0.10)] transition-shadow duration-500"
              >
                <h4 className="text-zinc-900 dark:text-white font-semibold mb-4 text-base">
                  Key Responsibilities
                </h4>
                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={staggerContainer}
                  className="space-y-3"
                >
                  {ordrioResponsibilities.map((item) => (
                    <ResponsibilityItem key={item} text={item} />
                  ))}
                </motion.ul>
              </div>

              {/* Products row */}
              <div className="mt-6">
                <h4 className="text-zinc-900 dark:text-white font-semibold mb-3 text-xs uppercase tracking-wider">
                  Products
                </h4>
                <div className="flex flex-col sm:flex-row gap-3">
                  <ProductCard name="Nadi Admin Panel" href="https://nadi.ordrio.com/" />
                  <ProductCard name="Kadal POS" href="https://kadal.ordrio.com/" />
                  <ProductCard name="Grocbay Storefront" href="https://grocbay.ordrio.com/" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-24 h-px bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/10 to-transparent" />

        {/* ── AROHA GROUP ── */}
        <div className="relative">
          {/* Background year text */}
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={yearVariants}
            aria-hidden="true"
            className="absolute -top-16 right-0 text-[12rem] font-black text-zinc-200/20 dark:text-white/[0.03] select-none pointer-events-none leading-none"
          >
            2024
          </motion.span>

          <div className="grid lg:grid-cols-[1fr,1.2fr] gap-12 items-start">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:sticky lg:top-24"
            >
              {/* Internship badge */}
              <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-400/20 text-rose-500 dark:text-rose-400 text-xs rounded-full px-3 py-1.5 w-fit">
                INTERNSHIP
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mt-4 leading-tight tracking-tight">
                Web Developer Intern
              </h3>
              <p className="text-2xl text-rose-500 dark:text-rose-400 font-bold mt-1">
                Aroha Group
              </p>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500 text-sm">
                  <Calendar size={14} />
                  2024
                </span>
                <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-500 text-sm">
                  <MapPin size={14} />
                  Manipal, Karnataka
                </span>
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {arohaТech.map((tech) => (
                  <TechPill key={tech} label={tech} />
                ))}
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              {/* Responsibilities card */}
              <div
                className="bg-white dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200 dark:border-white/[0.06] rounded-2xl p-8
                  shadow-[0_0_30px_rgba(244,63,94,0.05)] dark:shadow-[0_0_30px_rgba(253,164,175,0.05)]
                  hover:shadow-[0_0_40px_rgba(244,63,94,0.10)] dark:hover:shadow-[0_0_40px_rgba(253,164,175,0.10)] transition-shadow duration-500"
              >
                <h4 className="text-zinc-900 dark:text-white font-semibold mb-4 text-base">
                  Key Responsibilities
                </h4>
                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={staggerContainer}
                  className="space-y-3"
                >
                  {arohaResponsibilities.map((item) => (
                    <ResponsibilityItem key={item} text={item} />
                  ))}
                </motion.ul>
              </div>

              {/* Highlight card */}
              <div className="mt-6 bg-rose-500/5 dark:bg-rose-500/5 border border-rose-500/10 rounded-xl p-4">
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed italic">
                  &ldquo;Built foundational real-world frontend development experience in a professional environment.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
