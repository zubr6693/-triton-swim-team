import { AnimateIn } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { CheckCircle, Clock, DollarSign, Users } from 'lucide-react'
import Link from 'next/link'

const groups = [
  {
    id:      'dolphins',
    name:    'DOLPHINS',
    tagline: 'The journey begins here.',
    age:     'Ages 7–9',
    level:   'Beginner',
    icon:    '🐬',
    accent:  'teal',
    bg:      'bg-ink lane-bg',
    heading: 'text-teal',
    badge:   'bg-teal text-ink',
    image:   'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=1200&q=80',
    desc:    'The Dolphins group is where Triton stories begin. We take swimmers who may have never raced before — or who are still working on confidence in the water — and give them a foundation that will last their entire swimming career. Small class sizes, patient coaching, and lots of fun.',
    sessions: [
      { label: 'Mon / Wed', time: '4:00 PM – 5:00 PM' },
    ],
    fee:      '$80',
    feeNote:  'per month',
    skills: [
      'Water safety & pool rules',
      'Freestyle and backstroke fundamentals',
      'Kicking, breathing, and body position',
      'Pool games that build technique',
      'Introduction to relay racing',
      'Stroke development by video review',
    ],
    what: 'Entry-level swimmers, beginners, or kids transitioning from lessons. No prior team experience required — just enthusiasm.',
  },
  {
    id:      'marlins',
    name:    'MARLINS',
    tagline: 'Where technique becomes instinct.',
    age:     'Ages 10–12',
    level:   'Intermediate',
    icon:    '🐟',
    accent:  'white',
    bg:      'bg-ink-2',
    heading: 'text-white',
    badge:   'bg-white text-ink',
    image:   'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200&q=80',
    desc:    'Marlins is where swimmers go from "learning" to "competing." We introduce all four competitive strokes, teach starts and flip turns, and prepare swimmers for their first official meets. Three sessions per week means real improvement, week over week.',
    sessions: [
      { label: 'Mon / Wed / Fri', time: '4:30 PM – 6:00 PM' },
    ],
    fee:      '$110',
    feeNote:  'per month',
    skills: [
      'All four competitive strokes',
      'Competitive starts from the blocks',
      'Open turns and flip turns',
      'Race strategy and pacing',
      'Swim meet preparation',
      'Dryland warm-up routines',
    ],
    what: 'Swimmers who can complete a full lap independently in freestyle. Some meet experience helpful but not required.',
  },
  {
    id:      'stingrays',
    name:    'STINGRAYS',
    tagline: 'Compete. Improve. Lead.',
    age:     'Ages 13–14',
    level:   'Advanced',
    icon:    '🦈',
    accent:  'coral',
    bg:      'bg-ink lane-bg',
    heading: 'text-coral',
    badge:   'bg-coral text-white',
    image:   'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1200&q=80',
    desc:    'Our elite teen group. Stingrays train four times per week with the same intensity and structure as high school programs — but with the fun and team culture that keeps them coming back. We compete at district and regional level, and our alumni have gone on to compete in college.',
    sessions: [
      { label: 'Mon / Tue / Thu / Sat', time: '5:00 PM – 7:00 PM' },
    ],
    fee:      '$140',
    feeNote:  'per month',
    skills: [
      'Elite stroke mechanics & video analysis',
      'Dryland strength training',
      'Race-specific interval sets',
      'District & regional meet competition',
      'Swim test & ladder challenge program',
      'Leadership & team captain program',
    ],
    what: 'Intermediate to advanced swimmers who are committed to serious improvement. Swimmers evaluated before placement.',
  },
]

export default function GroupsPage() {
  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Swim Groups</span>
            </div>
            <h1 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              FIND YOUR LANE.
            </h1>
            <p className="text-white/50 font-body text-lg max-w-xl">
              Three groups. One team. Every swimmer placed where they'll thrive — challenged but not overwhelmed.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Group sections */}
      {groups.map((g, i) => (
        <section id={g.id} key={g.id} className={`py-28 ${g.bg}`}>
          <div className="max-w-7xl mx-auto px-5 lg:px-8">

            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-last' : ''}`}>

              {/* Image */}
              <AnimateIn direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="relative rounded-2xl overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.name} className="w-full h-[420px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="text-5xl">{g.icon}</span>
                    <div className={`font-display text-4xl leading-none ${g.heading}`}>{g.name}</div>
                    <span className={`text-xs font-body font-bold px-3 py-1 rounded-full ${g.badge}`}>{g.age}</span>
                  </div>
                </div>
              </AnimateIn>

              {/* Content */}
              <AnimateIn direction={i % 2 === 0 ? 'right' : 'left'}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-8 h-0.5 bg-${g.accent}`} />
                  <span className={`font-body font-semibold text-sm tracking-[0.25em] uppercase text-${g.accent}`}>{g.level}</span>
                </div>
                <p className={`font-display leading-none mb-3 ${g.heading}`} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                  {g.tagline}
                </p>
                <p className="text-steel font-body leading-relaxed mb-6 text-sm">{g.desc}</p>

                {/* Skills */}
                <div className="mb-6">
                  <div className="text-white/40 text-xs font-body font-semibold tracking-[0.2em] uppercase mb-3">What we work on</div>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {g.skills.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-xs text-white/65 font-body">
                        <CheckCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 text-${g.accent}`} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Details bar */}
                <div className="flex flex-wrap gap-4 p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-teal" />
                    <div>
                      <div className="text-white/30 text-[10px] tracking-wider uppercase">Who it's for</div>
                      <div className="text-white text-xs font-body">{g.age}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal" />
                    <div>
                      <div className="text-white/30 text-[10px] tracking-wider uppercase">Sessions</div>
                      {g.sessions.map((s) => (
                        <div key={s.label} className="text-white text-xs font-body">{s.label} · {s.time}</div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal" />
                    <div>
                      <div className="text-white/30 text-[10px] tracking-wider uppercase">Monthly Fee</div>
                      <div className="text-white text-xs font-body"><span className={`font-display text-lg text-${g.accent}`}>{g.fee}</span> / mo</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="coral" asChild>
                    <Link href="/register">REGISTER NOW →</Link>
                  </Button>
                  <Button variant="dark" asChild>
                    <Link href="/contact">ASK A QUESTION</Link>
                  </Button>
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>
      ))}

      {/* Placement CTA */}
      <section className="py-24 bg-teal">
        <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
          <AnimateIn>
            <h2 className="font-display text-ink leading-none mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              NOT SURE WHICH GROUP?
            </h2>
            <p className="text-ink/60 font-body mb-6">
              Every new swimmer starts with a free assessment session. We'll place your child where they'll grow the fastest.
            </p>
            <Button variant="dark" size="xl" asChild>
              <Link href="/contact">BOOK A FREE ASSESSMENT →</Link>
            </Button>
          </AnimateIn>
        </div>
      </section>
    </main>
  )
}
