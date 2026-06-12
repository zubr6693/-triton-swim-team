'use client'

import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ink lane-bg">

      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1800&q=85"
          alt="Swimmer in action"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay — left heavy so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/97 via-ink/80 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      </div>

      {/* Teal vertical accent stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 pt-24 pb-20 w-full">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-0.5 bg-teal" />
            <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">
              Youth Swimming · Ages 7–14
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-white leading-none mb-4"
            style={{ fontSize: 'clamp(5rem, 14vw, 13rem)' }}
          >
            TRITON
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="font-display text-teal leading-none mb-8"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
          >
            SWIM TEAM
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-white/60 font-body text-lg sm:text-xl max-w-lg mb-10 leading-relaxed"
          >
            Where kids aged 7–14 discover what they're made of — in the water, and beyond it. Expert coaching. Real competition. Lifelong friendships.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <Button variant="coral" size="xl" asChild>
              <Link href="/register">JOIN THE TEAM →</Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="/groups">EXPLORE GROUPS</Link>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-3 gap-0 max-w-sm"
          >
            {[
              { value: '120+', label: 'SWIMMERS' },
              { value: '10',   label: 'YEARS' },
              { value: '300+', label: 'MEDALS' },
            ].map(({ value, label }, i) => (
              <div key={label} className={`px-5 py-4 ${i < 2 ? 'border-r border-white/10' : ''}`}>
                <div className="font-display text-teal text-3xl sm:text-4xl leading-none">{value}</div>
                <div className="text-white/40 text-[10px] font-body font-semibold tracking-[0.2em] mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="w-5 h-5 text-white/30" />
      </motion.div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-teal to-transparent pointer-events-none" />
    </section>
  )
}
