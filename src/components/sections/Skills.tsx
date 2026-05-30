'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SkillItem { name: string; icon: string; category: string }

const ROW1_SKILLS: SkillItem[] = [
  { name: 'React.js',     icon: '⚛️', category: 'Frontend' },
  { name: 'Next.js',      icon: '▲',  category: 'Frontend' },
  { name: 'TypeScript',   icon: 'TS', category: 'Language' },
  { name: 'JavaScript',   icon: 'JS', category: 'Language' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Styling'  },
  { name: 'HTML / CSS',   icon: '🌐', category: 'Markup'   },
  { name: 'Redux Toolkit',icon: '🔄', category: 'State'    },
  { name: 'Context API',  icon: '🔗', category: 'State'    },
]

const ROW2_SKILLS: SkillItem[] = [
  { name: 'REST APIs',   icon: '🔌', category: 'APIs'    },
  { name: 'Electron.js', icon: '⚡', category: 'Desktop' },
  { name: 'WordPress',   icon: '📝', category: 'CMS'     },
  { name: 'Git',         icon: '🌿', category: 'Tools'   },
  { name: 'Figma',       icon: '🎭', category: 'Design'  },
  { name: 'Vercel',      icon: '▲',  category: 'Deploy'  },
  { name: 'VS Code',     icon: '💻', category: 'Tools'   },
  { name: 'AI Tools',    icon: '🤖', category: 'Tools'   },
]

const row1Doubled = [...ROW1_SKILLS, ...ROW1_SKILLS]
const row2Doubled = [...ROW2_SKILLS, ...ROW2_SKILLS]

function SkillCard({ skill }: { skill: SkillItem }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-default">
      <span className="text-lg leading-none">{skill.icon}</span>
      <div>
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap">{skill.name}</p>
        <p className="text-xs text-zinc-400 dark:text-zinc-600">{skill.category}</p>
      </div>
    </div>
  )
}

function MarqueeRow({ skills, reverse = false }: { skills: SkillItem[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden">
      <div className={cn('flex gap-4 animate-marquee')} style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
        {skills.map((skill, i) => <SkillCard key={i} skill={skill} />)}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-white dark:bg-[#09090b] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.6, ease:[0.16,1,0.3,1] }}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 mb-3">04 — Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">Technologies</h2>
          <p className="text-zinc-500 dark:text-zinc-500 mt-3 text-base max-w-md">Tools I use to build production applications.</p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.8, delay:0.2 }} className="flex flex-col gap-6">
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-white dark:from-[#09090b] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-white dark:from-[#09090b] to-transparent" />
          <MarqueeRow skills={row1Doubled} reverse={false} />
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-white dark:from-[#09090b] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-white dark:from-[#09090b] to-transparent" />
          <MarqueeRow skills={row2Doubled} reverse={true} />
        </div>
      </motion.div>
    </section>
  )
}
