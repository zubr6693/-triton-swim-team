'use client'

import { StaggerParent, FadeItem, AnimateIn } from '@/components/ui/AnimateIn'

const testimonials = [
  {
    quote: "My daughter was terrified of water when she started. After one season with Triton, she's begging to go to practice every day. The coaches are incredible.",
    name:  'Sarah M.',
    role:  'Parent of a Dolphin',
    initial: 'S',
    color:   'bg-teal text-ink',
  },
  {
    quote: "The level of coaching here is something else. My son went from zero to placing top-3 at regionals in under two years. Triton is the real deal.",
    name:  'James K.',
    role:  'Parent of a Stingray',
    initial: 'J',
    color:   'bg-coral text-white',
  },
  {
    quote: "We tried two other clubs before Triton. The difference is night and day — the structure, the attention to each kid, and just the whole team culture.",
    name:  'Michelle R.',
    role:  'Parent of a Marlin',
    initial: 'M',
    color:   'bg-gold text-ink',
  },
]

export default function Testimonials() {
  return (
    <section className="py-28 bg-ink-2 relative overflow-hidden">
      {/* Decorative teal blur */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-coral/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">

        <AnimateIn className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-coral" />
            <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">Parent Reviews</span>
            <div className="w-8 h-0.5 bg-coral" />
          </div>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            WHAT FAMILIES SAY
          </h2>
        </AnimateIn>

        <StaggerParent className="grid md:grid-cols-3 gap-6" stagger={0.14}>
          {testimonials.map((t, i) => (
            <FadeItem key={i}>
              <div className="relative p-8 rounded-2xl bg-ink border border-white/8 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                {/* Giant quote mark */}
                <div className="absolute top-4 right-6 font-display text-8xl text-white/5 leading-none select-none">"</div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                <p className="text-white/70 font-body text-sm leading-relaxed flex-1 mb-6 italic">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-lg shrink-0 ${t.color}`}>
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-white font-body font-semibold text-sm">{t.name}</div>
                    <div className="text-steel text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeItem>
          ))}
        </StaggerParent>

        {/* Trust strip */}
        <AnimateIn delay={0.3} className="mt-14 flex flex-wrap items-center justify-center gap-8 text-center">
          {[
            { label: 'USA Swimming', sub: 'Certified Club' },
            { label: '10 Years',     sub: 'In the Community' },
            { label: '4.9 ★',        sub: 'Average Rating' },
            { label: '200+ Reviews', sub: 'From Real Families' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <span className="font-display text-teal text-xl">{item.label}</span>
              <span className="text-steel text-xs tracking-[0.1em] uppercase">{item.sub}</span>
            </div>
          ))}
        </AnimateIn>
      </div>
    </section>
  )
}
