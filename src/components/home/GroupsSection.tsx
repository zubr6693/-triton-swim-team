import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { Clock, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const groups = [
  {
    name:     'DOLPHINS',
    age:      'AGES 7–9',
    level:    'Beginner',
    color:    'teal',
    border:   'border-teal/30 hover:border-teal',
    accent:   'text-teal',
    badge:    'bg-teal text-ink',
    glow:     'hover:shadow-teal/20',
    icon:     '🐬',
    desc:     'Our youngest swimmers build water confidence, learn the fundamentals of freestyle and backstroke, and fall in love with the pool.',
    sessions: '2× per week',
    fee:      '$80/mo',
    skills:   ['Water safety', 'Freestyle technique', 'Backstroke intro', 'Pool games & relays'],
    image:    'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=800&q=80',
  },
  {
    name:     'MARLINS',
    age:      'AGES 10–12',
    level:    'Intermediate',
    color:    'white',
    border:   'border-white/20 hover:border-white/60',
    accent:   'text-white',
    badge:    'bg-white text-ink',
    glow:     'hover:shadow-white/10',
    icon:     '🐟',
    desc:     'Intermediate swimmers master all four competitive strokes, work on starts and turns, and compete in their first swim meets.',
    sessions: '3× per week',
    fee:      '$110/mo',
    skills:   ['All 4 strokes', 'Flip turns & dives', 'Race strategy', 'Swim meet prep'],
    image:    'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80',
  },
  {
    name:     'STINGRAYS',
    age:      'AGES 13–14',
    level:    'Advanced',
    color:    'coral',
    border:   'border-coral/30 hover:border-coral',
    accent:   'text-coral',
    badge:    'bg-coral text-white',
    glow:     'hover:shadow-coral/20',
    icon:     '🦈',
    desc:     'Teen athletes train seriously, competing at district and regional level. Dryland strength, video analysis, and team leadership.',
    sessions: '4× per week',
    fee:      '$140/mo',
    skills:   ['Elite technique', 'Dryland training', 'Video analysis', 'Regional meets'],
    image:    'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',
  },
]

export default function GroupsSection() {
  return (
    <section className="py-28 bg-ink lane-bg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <AnimateIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-teal" />
            <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Swim Groups</span>
          </div>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
            FIND YOUR<br />
            <span className="text-teal-gradient">LANE.</span>
          </h2>
        </AnimateIn>

        <StaggerParent className="grid md:grid-cols-3 gap-5" stagger={0.12}>
          {groups.map((g) => (
            <FadeItem key={g.name}>
              <div className={`relative rounded-2xl border bg-ink-2 overflow-hidden ${g.border} hover:shadow-2xl ${g.glow} transition-all duration-300 water-hover flex flex-col h-full`}>

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-end gap-3">
                    <span className="text-4xl">{g.icon}</span>
                    <div>
                      <div className={`font-display text-2xl ${g.accent}`}>{g.name}</div>
                      <span className={`text-[10px] font-body font-bold tracking-[0.2em] px-2 py-0.5 rounded-full ${g.badge}`}>
                        {g.age}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-steel text-sm leading-relaxed mb-5">{g.desc}</p>

                  <ul className="space-y-1.5 mb-6">
                    {g.skills.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-white/70">
                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${g.accent}`} />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/8">
                    <div className="flex items-center gap-1.5 text-xs text-steel">
                      <Clock className="w-3.5 h-3.5" /> {g.sessions}
                    </div>
                    <span className={`font-display text-xl ${g.accent}`}>{g.fee}</span>
                  </div>
                </div>
              </div>
            </FadeItem>
          ))}
        </StaggerParent>

        <AnimateIn delay={0.3} className="mt-10 text-center">
          <Button variant="dark" size="lg" asChild>
            <Link href="/groups">FULL GROUP DETAILS →</Link>
          </Button>
        </AnimateIn>
      </div>
    </section>
  )
}
