import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { Award, Users, Star, Calendar } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { value: '120+', label: 'Active Swimmers',   icon: Users },
  { value: '10',   label: 'Years of Excellence', icon: Calendar },
  { value: '300+', label: 'Medals Won',         icon: Award },
  { value: '4.9★', label: 'Parent Rating',      icon: Star },
]

const coaches = [
  {
    name:  'Coach Marcus Rivera',
    role:  'Head Coach',
    cert:  'USA Swimming Level 4 Certified',
    years: '15 years coaching',
    bio:   'Former NCAA Division I swimmer. Marcus has led Triton from a 12-member club to a 120+ team with 12 regional champions. His philosophy: technique first, then speed.',
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=600&q=80',
    accent: 'border-teal/40',
    tag:   'bg-teal text-ink',
  },
  {
    name:  'Coach Priya Nair',
    role:  'Assistant Coach · Dolphins & Marlins',
    cert:  'USA Swimming Level 2 Certified',
    years: '7 years coaching',
    bio:   'Priya specializes in building water confidence in younger swimmers. Her patient, encouraging approach has helped dozens of beginners fall in love with the sport.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    accent: 'border-white/20',
    tag:   'bg-white text-ink',
  },
  {
    name:  'Coach Derek Walsh',
    role:  'Strength & Dryland Coach',
    cert:  'NSCA Certified, USA Swimming',
    years: '10 years experience',
    bio:   'Derek runs our off-water training program — designed specifically for youth athletes. Core strength, injury prevention, and race-day mental prep.',
    image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=600&q=80',
    accent: 'border-coral/30',
    tag:   'bg-coral text-white',
  },
]

const milestones = [
  { year: '2015', text: 'Triton founded with 12 swimmers and a dream' },
  { year: '2017', text: 'First regional championship podium finish' },
  { year: '2019', text: 'Expanded to 3 swim groups, added dryland training' },
  { year: '2021', text: 'USA Swimming Club Excellence Award' },
  { year: '2023', text: '5 swimmers qualify for state championships' },
  { year: '2025', text: '120+ swimmers, 48 medals — best season ever' },
]

export default function AboutPage() {
  return (
    <main className="pt-20">

      {/* Hero */}
      <section className="relative py-28 bg-ink lane-bg overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Our Story</span>
            </div>
            <h1 className="font-display text-white leading-none mb-6" style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}>
              BUILT FOR KIDS.<br /><span className="text-teal">BUILT TO WIN.</span>
            </h1>
            <p className="text-white/55 font-body text-xl max-w-2xl leading-relaxed">
              Triton Swim Team started in 2015 with a simple idea: every kid deserves world-class swim coaching in a place they actually want to be.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-teal">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <StaggerParent className="grid grid-cols-2 md:grid-cols-4 gap-0" stagger={0.1}>
            {stats.map((s, i) => (
              <FadeItem key={s.label}>
                <div className={`flex flex-col items-center text-center py-6 px-4 ${i < 3 ? 'border-r border-ink/15' : ''}`}>
                  <s.icon className="w-5 h-5 text-ink/40 mb-2" />
                  <div className="font-display text-ink text-5xl leading-none">{s.value}</div>
                  <div className="text-ink/60 text-xs font-body font-semibold tracking-[0.15em] uppercase mt-1">{s.label}</div>
                </div>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Story + Timeline */}
      <section className="py-28 bg-mist">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">

            <AnimateIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-coral" />
                <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">The Story</span>
              </div>
              <h2 className="font-display text-ink leading-none mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                A DECADE OF<br />CHAMPIONS.
              </h2>
              <div className="space-y-4 text-ink/60 font-body text-base leading-relaxed">
                <p>
                  Head Coach Marcus Rivera founded Triton after seeing talented local kids with no real development pathway. He started with a rented lane and 12 swimmers who had more potential than anyone believed.
                </p>
                <p>
                  Today, Triton is one of the region's most respected youth programs. Three groups spanning ages 7–14, a dedicated dryland training facility, and a coaching staff with over 30 years of combined experience.
                </p>
                <p>
                  We've sent swimmers to state championships, produced 12 regional champions, and earned the USA Swimming Club Excellence Award. But the number we're most proud of? Our 95% swimmer retention rate — because kids keep coming back.
                </p>
              </div>
            </AnimateIn>

            {/* Timeline */}
            <AnimateIn direction="right">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-0.5 bg-teal" />
                <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Milestones</span>
              </div>
              <div className="relative pl-6 border-l-2 border-ink/10 space-y-8">
                {milestones.map((m) => (
                  <div key={m.year} className="relative">
                    <div className="absolute -left-[33px] w-4 h-4 rounded-full bg-teal border-4 border-mist" />
                    <div className="font-display text-teal text-xl mb-1">{m.year}</div>
                    <p className="text-ink/65 text-sm font-body leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section id="coaches" className="py-28 bg-ink lane-bg">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <AnimateIn className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">The Team</span>
            </div>
            <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              MEET YOUR<br /><span className="text-teal-gradient">COACHES.</span>
            </h2>
          </AnimateIn>

          <StaggerParent className="grid md:grid-cols-3 gap-6" stagger={0.12}>
            {coaches.map((c) => (
              <FadeItem key={c.name}>
                <div className={`rounded-2xl bg-ink-2 border overflow-hidden ${c.accent} hover:shadow-xl transition-shadow duration-300`}>
                  <div className="relative h-64 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <span className={`text-[10px] font-body font-bold px-2.5 py-0.5 rounded-full tracking-wider mb-3 inline-block ${c.tag}`}>
                      {c.cert}
                    </span>
                    <h3 className="font-display text-white text-2xl mb-0.5">{c.name}</h3>
                    <div className="text-steel text-sm font-body mb-1">{c.role}</div>
                    <div className="text-teal text-xs font-body font-semibold mb-3">{c.years}</div>
                    <p className="text-steel-2 text-sm font-body leading-relaxed">{c.bio}</p>
                  </div>
                </div>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-28 bg-mist">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn direction="left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-teal" />
                <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Our Facility</span>
              </div>
              <h2 className="font-display text-ink leading-none mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                WHERE CHAMPIONS<br />TRAIN.
              </h2>
              <div className="space-y-4 text-ink/60 font-body leading-relaxed mb-8">
                <p>
                  Our home base is a 50-meter, 8-lane competition-spec facility with electronic timing, video analysis stations, and a dedicated dryland training floor.
                </p>
                <p>
                  Underwater cameras capture every stroke. Coaches review footage individually with each swimmer. It's the kind of attention usually reserved for elite athletes — and every Triton swimmer gets it.
                </p>
              </div>
              <ul className="space-y-2">
                {[
                  '50m × 8-lane competition pool',
                  'Electronic Daktronics timing system',
                  'Underwater & above-water video stations',
                  'Dryland training floor & equipment',
                  'Climate-controlled year-round',
                  'ADA accessible, family viewing gallery',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-ink/70 font-body">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimateIn>

            <AnimateIn direction="right">
              <div className="relative rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1565440962783-f87effdcbbde?w=900&q=80"
                  alt="Olympic swimming pool"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                  <div className="bg-teal text-ink rounded-lg px-4 py-2 text-center">
                    <div className="font-display text-2xl">50m</div>
                    <div className="text-xs font-body font-semibold">Pool Length</div>
                  </div>
                  <div className="bg-ink/80 backdrop-blur-sm text-white rounded-lg px-4 py-2 text-center">
                    <div className="font-display text-2xl">8</div>
                    <div className="text-xs font-body font-semibold text-steel">Lanes</div>
                  </div>
                  <div className="bg-ink/80 backdrop-blur-sm text-white rounded-lg px-4 py-2 text-center">
                    <div className="font-display text-2xl">HD</div>
                    <div className="text-xs font-body font-semibold text-steel">Video Analysis</div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-coral" />
        <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center relative z-10">
          <AnimateIn>
            <h2 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              COME MEET THE TEAM.
            </h2>
            <p className="text-white/50 font-body mb-8">
              Watch a practice, ask questions, and see if Triton is the right fit for your swimmer.
            </p>
            <Button variant="coral" size="xl" asChild>
              <Link href="/contact">GET IN TOUCH →</Link>
            </Button>
          </AnimateIn>
        </div>
      </section>
    </main>
  )
}
