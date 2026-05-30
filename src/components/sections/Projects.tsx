'use client'

import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Globe, Monitor, ShoppingBag, Layout, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const PROJECTS = [
  {
    number: '01',
    title: 'Nadi Admin Panel',
    type: 'Multi-tenant SaaS Platform',
    url: 'https://nadi.ordrio.com/',
    domain: 'nadi.ordrio.com',
    tech: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'REST APIs'],
    description:
      'Multi-tenant SaaS admin dashboard for store owners to manage products, orders, delivery, and subscriptions.',
    features: [
      'Multi-tenant architecture',
      'Product & category management',
      'Order & delivery management',
      'Subscription-based feature access',
      'Real-time dashboard analytics',
      'Responsive admin interface',
    ],
    accent: '#f43f5e',
    accentDark: '#fda4af',
    icon: 'Layout' as const,
    align: 'right' as const,
    mockupType: 'browser-admin' as const,
  },
  {
    number: '02',
    title: 'Grocbay Storefront',
    type: 'Customer E-commerce Platform',
    url: 'https://grocbay.ordrio.com/',
    domain: 'grocbay.ordrio.com',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SSR/SSG', 'REST APIs'],
    description:
      'Customer-facing e-commerce storefront with product browsing, cart, checkout, delivery options, and subscriptions.',
    features: [
      'Product browsing & search',
      'Dynamic product pages',
      'Cart & checkout flow',
      'Delivery & pickup options',
      'Subscription handling',
      'Payment gateway integration',
    ],
    accent: '#f43f5e',
    accentDark: '#fda4af',
    icon: 'ShoppingBag' as const,
    align: 'left' as const,
    mockupType: 'browser-store' as const,
  },
  {
    number: '03',
    title: 'Kadal POS',
    type: 'Desktop Point-of-Sale App',
    url: 'https://kadal.ordrio.com/',
    domain: 'kadal.ordrio.com',
    tech: ['React.js', 'Electron.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'Cross-platform desktop POS for retail businesses built with Electron.js and React.',
    features: [
      'Cart & billing management',
      'Multiple payment methods',
      'Shift open/close system',
      'POS operational settings',
      'Receipt generation',
      'Offline capability',
    ],
    accent: '#f43f5e',
    accentDark: '#fda4af',
    icon: 'Monitor' as const,
    align: 'right' as const,
    mockupType: 'macos' as const,
  },
  {
    number: '04',
    title: 'WordPress Websites',
    type: '15+ Client Websites',
    url: '#',
    domain: '',
    tech: ['WordPress', 'HTML', 'CSS'],
    description:
      '15+ client websites built with WordPress — custom themes, responsive layouts, and performance optimization.',
    features: [
      'Custom theme development',
      'Plugin integration',
      'Responsive layouts',
      'SEO optimization',
      'Performance tuning',
      'Content management',
    ],
    accent: '#f43f5e',
    accentDark: '#fda4af',
    icon: 'Globe' as const,
    align: 'left' as const,
    mockupType: 'browser-wp' as const,
  },
]

const iconMap = {
  Layout,
  ShoppingBag,
  Monitor,
  Globe,
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

// ─── Mockup Components ──────────────────────────────────────────────────────

function BrowserAdminMockup({ accent }: { accent: string }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}
    >
      {/* Browser chrome */}
      <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white/5 rounded-full px-4 py-1 text-xs text-gray-500 ml-2 truncate">
          https://nadi.ordrio.com/
        </div>
      </div>
      {/* Screen */}
      <div className="min-h-[300px] bg-gradient-to-br from-[#111] to-[#1a1a1a] relative overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-16 bg-[#161616] border-r border-white/5 flex flex-col items-center py-4 gap-3 shrink-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-lg bg-white/5"
              style={i === 0 ? { backgroundColor: `${accent}20` } : {}}
            />
          ))}
        </div>
        {/* Main */}
        <div className="flex-1 flex flex-col">
          {/* Navbar */}
          <div className="h-12 bg-[#1e1e1e] border-b border-white/5 flex items-center px-4 gap-3">
            <div className="w-20 h-4 rounded-full bg-white/10" />
            <div className="flex-1" />
            <div className="w-8 h-8 rounded-full" style={{ backgroundColor: `${accent}30` }} />
          </div>
          {/* Content */}
          <div className="flex-1 p-4 relative overflow-hidden">
            {/* Accent glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at 70% 30%, ${accent}10 0%, transparent 65%)`,
              }}
            />
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="rounded-lg bg-white/5 border border-white/5 p-2">
                  <div className="w-10 h-2 rounded-full bg-white/10 mb-1.5" />
                  <div
                    className="w-6 h-4 rounded bg-white/20"
                    style={i === 0 ? { backgroundColor: `${accent}40` } : {}}
                  />
                </div>
              ))}
            </div>
            {/* Table rows */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-2 py-1.5 border-b border-white/[0.04]"
              >
                <div className="w-6 h-6 rounded-md bg-white/[0.07] shrink-0" />
                <div className="flex-1 h-2 rounded-full bg-white/[0.07]" />
                <div className="w-12 h-2 rounded-full bg-white/[0.05]" />
                <div
                  className="w-10 h-5 rounded-full text-[9px] flex items-center justify-center"
                  style={{ backgroundColor: `${accent}20`, color: accent }}
                >
                  Active
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function BrowserStoreMockup({ accent }: { accent: string }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}
    >
      {/* Browser chrome */}
      <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white/5 rounded-full px-4 py-1 text-xs text-gray-500 ml-2 truncate">
          https://grocbay.ordrio.com/
        </div>
      </div>
      {/* Screen */}
      <div className="min-h-[300px] bg-gradient-to-br from-[#111] to-[#1a1a1a] relative overflow-hidden">
        {/* Accent glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 30% 20%, ${accent}12 0%, transparent 60%)`,
          }}
        />
        {/* Navbar */}
        <div className="h-12 bg-[#1e1e1e] border-b border-white/5 flex items-center px-4 gap-3">
          <div
            className="w-16 h-4 rounded-full"
            style={{ backgroundColor: `${accent}40` }}
          />
          <div className="flex-1" />
          <div className="w-8 h-4 rounded-full bg-white/10" />
          <div className="w-8 h-4 rounded-full bg-white/10" />
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${accent}20` }}
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
        {/* Hero banner */}
        <div
          className="mx-4 mt-4 rounded-xl h-16 flex items-center px-4 gap-3 border border-white/5"
          style={{ background: `linear-gradient(135deg, ${accent}15, ${accent}05)` }}
        >
          <div className="flex-1">
            <div className="w-24 h-3 rounded-full bg-white/20 mb-1.5" />
            <div className="w-16 h-2 rounded-full bg-white/10" />
          </div>
          <div
            className="w-16 h-7 rounded-full text-[9px] flex items-center justify-center font-semibold"
            style={{ backgroundColor: accent, color: '#050505' }}
          >
            Shop Now
          </div>
        </div>
        {/* Product grid */}
        <div className="grid grid-cols-3 gap-2 p-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-lg bg-white/[0.04] border border-white/5 p-2 flex flex-col gap-1.5"
            >
              <div
                className="w-full h-10 rounded-md"
                style={{ backgroundColor: i % 2 === 0 ? `${accent}15` : 'rgba(255,255,255,0.05)' }}
              />
              <div className="w-full h-2 rounded-full bg-white/10" />
              <div className="w-8 h-2 rounded-full" style={{ backgroundColor: `${accent}50` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MacOSMockup({ accent }: { accent: string }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}
    >
      {/* macOS title bar */}
      <div className="bg-[#1c1c1e] px-4 py-3 flex items-center gap-2 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <span className="text-xs text-gray-500 font-medium">Kadal POS</span>
        </div>
      </div>
      {/* App window */}
      <div
        className="min-h-[300px] bg-[#141414] relative overflow-hidden flex"
        style={{ background: 'linear-gradient(135deg, #141414, #1a1a1a)' }}
      >
        {/* Accent glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 80% 50%, ${accent}08 0%, transparent 60%)`,
          }}
        />
        {/* Left sidebar */}
        <div className="w-48 bg-[#0f0f0f] border-r border-white/5 flex flex-col p-3 gap-2 shrink-0">
          <div
            className="rounded-lg p-2 flex items-center gap-2"
            style={{ backgroundColor: `${accent}15`, border: `1px solid ${accent}25` }}
          >
            <div
              className="w-6 h-6 rounded-md shrink-0"
              style={{ backgroundColor: `${accent}40` }}
            />
            <div className="flex-1">
              <div className="w-full h-2 rounded-full bg-white/20" />
            </div>
          </div>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="rounded-lg p-2 flex items-center gap-2 border border-white/[0.04]"
            >
              <div className="w-6 h-6 rounded-md bg-white/[0.07] shrink-0" />
              <div className="flex-1 h-2 rounded-full bg-white/10" />
            </div>
          ))}
          {/* Amount display */}
          <div className="mt-auto rounded-xl bg-white/[0.04] border border-white/5 p-3">
            <div className="w-12 h-2 rounded-full bg-white/10 mb-2" />
            <div
              className="w-20 h-5 rounded-lg"
              style={{ backgroundColor: `${accent}30` }}
            />
          </div>
        </div>
        {/* Main content */}
        <div className="flex-1 flex flex-col">
          {/* Search bar */}
          <div className="p-3 border-b border-white/5">
            <div className="bg-white/5 rounded-xl px-3 py-2 flex items-center gap-2 border border-white/[0.06]">
              <div className="w-4 h-4 rounded-full bg-white/10" />
              <div className="flex-1 h-2 rounded-full bg-white/[0.07]" />
            </div>
          </div>
          {/* Product grid */}
          <div className="flex-1 p-3 overflow-hidden">
            <div className="grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/[0.04] border border-white/5 p-2 flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-full h-10 rounded-lg"
                    style={
                      i % 3 === 0
                        ? { backgroundColor: `${accent}20` }
                        : { backgroundColor: 'rgba(255,255,255,0.05)' }
                    }
                  />
                  <div className="w-full h-1.5 rounded-full bg-white/10" />
                  <div className="w-8 h-1.5 rounded-full" style={{ backgroundColor: `${accent}50` }} />
                </div>
              ))}
            </div>
          </div>
          {/* Bottom action bar */}
          <div className="p-3 border-t border-white/5 flex items-center gap-2">
            <div className="flex-1 bg-white/5 rounded-xl p-2 flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-white/10" />
              <div className="flex-1 h-2 rounded-full bg-white/[0.07]" />
              <div
                className="w-12 h-5 rounded-lg text-[9px] flex items-center justify-center font-semibold"
                style={{ backgroundColor: accent, color: '#050505' }}
              >
                Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BrowserWPMockup({ accent }: { accent: string }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}
    >
      {/* Browser chrome */}
      <div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-white/5 rounded-full px-4 py-1 text-xs text-gray-500 ml-2 truncate">
          https://client-website.com/
        </div>
      </div>
      {/* Screen */}
      <div className="min-h-[300px] bg-gradient-to-br from-[#111] to-[#1a1a1a] relative overflow-hidden">
        {/* Accent glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${accent}12 0%, transparent 55%)`,
          }}
        />
        {/* Hero section */}
        <div
          className="h-28 flex flex-col items-center justify-center border-b border-white/5 px-4 gap-2"
          style={{ background: `linear-gradient(180deg, ${accent}10 0%, transparent 100%)` }}
        >
          <div
            className="w-32 h-4 rounded-full"
            style={{ backgroundColor: `${accent}50` }}
          />
          <div className="w-48 h-2.5 rounded-full bg-white/10" />
          <div
            className="mt-1 w-20 h-7 rounded-full text-[9px] flex items-center justify-center font-semibold"
            style={{ backgroundColor: accent, color: '#050505' }}
          >
            Get Started
          </div>
        </div>
        {/* Content blocks */}
        <div className="grid grid-cols-3 gap-3 p-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-white/[0.04] border border-white/5 p-3 flex flex-col gap-2"
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: `${accent}20` }}
              />
              <div className="w-full h-2 rounded-full bg-white/10" />
              <div className="w-3/4 h-2 rounded-full bg-white/[0.07]" />
              <div className="w-1/2 h-2 rounded-full bg-white/[0.05]" />
            </div>
          ))}
        </div>
        {/* Footer strip */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#1e1e1e] border-t border-white/5 flex items-center justify-center gap-4 px-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-12 h-1.5 rounded-full bg-white/10" />
          ))}
        </div>
        {/* 15+ badge */}
        <div
          className="absolute top-32 right-4 w-14 h-14 rounded-2xl flex flex-col items-center justify-center border"
          style={{
            backgroundColor: `${accent}15`,
            borderColor: `${accent}25`,
          }}
        >
          <span className="text-lg font-black" style={{ color: accent }}>
            15+
          </span>
          <span className="text-[7px] text-gray-500 leading-tight text-center">sites</span>
        </div>
      </div>
    </div>
  )
}

function ProjectMockup({
  mockupType,
  accent,
}: {
  mockupType: (typeof PROJECTS)[number]['mockupType']
  accent: string
}) {
  if (mockupType === 'browser-admin') return <BrowserAdminMockup accent={accent} />
  if (mockupType === 'browser-store') return <BrowserStoreMockup accent={accent} />
  if (mockupType === 'macos') return <MacOSMockup accent={accent} />
  return <BrowserWPMockup accent={accent} />
}

// ─── Section Header ──────────────────────────────────────────────────────────

function SectionHeader() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-24 text-center"
    >
      <span className="text-sm font-medium tracking-[0.2em] uppercase text-rose-500 dark:text-rose-400">
        03 — Projects
      </span>
      <h2 className="mt-3 text-5xl md:text-7xl font-black tracking-tight text-zinc-900 dark:text-white leading-none">
        Projects
      </h2>
    </motion.div>
  )
}

// ─── Single Project Row ───────────────────────────────────────────────────────

function ProjectRow({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const isLeft = project.align === 'left'
  const IconComponent = iconMap[project.icon]

  const contentXOffset = isLeft ? -60 : 60
  const mockupXOffset = isLeft ? 60 : -60

  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden py-20 lg:py-32 border-b border-zinc-200 dark:border-white/5',
        'last:border-0',
      )}
    >
      {/* Background project number */}
      <div
        className={cn(
          'absolute text-[12rem] font-black pointer-events-none select-none leading-none',
          'text-zinc-200/30 dark:text-white/[0.03] top-0',
          index % 2 === 0 ? 'right-0 text-right' : 'left-0',
        )}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {project.number}
      </div>

      <div
        className={cn(
          'relative z-10 grid lg:grid-cols-2 gap-16 items-center',
        )}
      >
        {/* Content — order based on align */}
        <motion.div
          initial={{ opacity: 0, x: contentXOffset }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: contentXOffset }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={cn(isLeft ? 'lg:order-2' : 'lg:order-1')}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Type badge */}
            <motion.div variants={itemVariants}>
              <span
                className={cn(
                  'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium',
                  'bg-zinc-100 dark:bg-white/[0.05] backdrop-blur-xl border border-zinc-200 dark:border-white/[0.08]',
                  'text-zinc-600 dark:text-zinc-400',
                )}
              >
                <IconComponent className="w-3.5 h-3.5" />
                {project.type}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h3
              variants={itemVariants}
              className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mt-3 tracking-tight leading-tight"
            >
              {project.title}
            </motion.h3>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-zinc-600 dark:text-zinc-400 leading-relaxed mt-4 max-w-lg"
            >
              {project.description}
            </motion.p>

            {/* Feature list */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-2 mt-6"
            >
              {project.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-3.5 h-3.5 shrink-0 text-rose-500 dark:text-rose-400"
                  />
                  <span className="text-zinc-600 dark:text-zinc-400 text-sm">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* Tech pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2 mt-5"
            >
              {project.tech.map((t) => (
                <span
                  key={t}
                  className={cn(
                    'text-xs rounded-full px-3 py-1.5 text-zinc-700 dark:text-zinc-300',
                    'bg-zinc-100 dark:bg-white/[0.04] backdrop-blur-xl border border-zinc-200 dark:border-white/[0.06]',
                  )}
                >
                  {t}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="mt-6">
              {project.url !== '#' ? (
                <motion.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center gap-2 px-6 py-3 rounded-full',
                    'text-sm font-semibold text-white',
                    'bg-rose-500 dark:bg-rose-500 hover:bg-rose-600 dark:hover:bg-rose-400',
                    'transition-all duration-300',
                  )}
                  style={{
                    boxShadow: '0 0 30px rgba(244,63,94,0.25)',
                  }}
                  whileHover={{
                    scale: 1.04,
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  View Project
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.08] text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Multiple Projects
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-600">15+ sites delivered</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mockup side */}
        <motion.div
          initial={{ opacity: 0, x: mockupXOffset }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: mockupXOffset }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className={cn(isLeft ? 'lg:order-1' : 'lg:order-2')}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              filter: 'drop-shadow(0 0 30px rgba(0,0,0,0.6))',
            }}
          >
            <ProjectMockup mockupType={project.mockupType} accent={project.accent} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-white dark:bg-[#09090b] py-24 lg:py-32 overflow-hidden"
    >
      {/* Ambient background blobs */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(244,63,94,0.04)' }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(244,63,94,0.04)' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeader />

        <div>
          {PROJECTS.map((project, index) => (
            <ProjectRow key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
