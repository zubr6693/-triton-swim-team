import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { Shield, Trophy, Heart, Zap } from 'lucide-react'

const reasons = [
  {
    num:   '01',
    icon:  Shield,
    title: 'SAFETY FIRST, ALWAYS',
    body:  'All coaches are USA Swimming certified and CPR qualified. Lifeguards present at every session. Our pool safety protocols exceed state requirements.',
  },
  {
    num:   '02',
    icon:  Trophy,
    title: 'REAL RESULTS',
    body:  '300+ medals won, 12 regional champions, and a 95% swimmer retention rate. We develop athletes who keep coming back because they love the sport.',
  },
  {
    num:   '03',
    icon:  Zap,
    title: 'EXPERT COACHING',
    body:  'Level 4 USA Swimming certified head coach with 15 years experience. We use video analysis, dryland training, and individualized feedback.',
  },
  {
    num:   '04',
    icon:  Heart,
    title: 'A REAL COMMUNITY',
    body:  'Triton is a family. Parents, coaches, and kids cheer each other on — at meets, at practice, and beyond. No swimmer is ever left behind.',
  },
]

export default function WhyTriton() {
  return (
    <section className="py-28 bg-mist">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: heading */}
          <AnimateIn direction="left">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-coral" />
                <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">Why Choose Us</span>
              </div>
              <h2 className="font-display text-ink leading-none mb-6" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
                MORE THAN A<br />SWIM CLUB.
              </h2>
              <p className="text-ink/60 font-body text-lg leading-relaxed max-w-md">
                We teach swimming, yes — but we also build discipline, resilience, teamwork, and self-belief. Skills that go far beyond the pool.
              </p>

              {/* Mini stat callout */}
              <div className="mt-10 flex gap-0">
                <div className="pr-8 border-r border-ink/15">
                  <div className="font-display text-coral" style={{ fontSize: '4rem' }}>95%</div>
                  <div className="text-ink/50 text-xs font-body font-semibold tracking-[0.15em] uppercase">Retention Rate</div>
                </div>
                <div className="pl-8">
                  <div className="font-display text-teal" style={{ fontSize: '4rem' }}>1:6</div>
                  <div className="text-ink/50 text-xs font-body font-semibold tracking-[0.15em] uppercase">Coach Ratio</div>
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* Right: reason cards */}
          <StaggerParent className="space-y-4" stagger={0.12}>
            {reasons.map((r) => (
              <FadeItem key={r.num}>
                <div className="flex gap-5 p-6 rounded-2xl bg-white border border-ink/8 hover:border-teal/30 hover:shadow-lg transition-all duration-300 group">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-ink flex items-center justify-center group-hover:bg-teal transition-colors duration-300">
                      <r.icon className="w-5 h-5 text-teal group-hover:text-ink transition-colors duration-300" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-display text-ink/20 text-sm">{r.num}</span>
                      <h3 className="font-display text-ink text-xl">{r.title}</h3>
                    </div>
                    <p className="text-ink/60 text-sm font-body leading-relaxed">{r.body}</p>
                  </div>
                </div>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </div>
    </section>
  )
}
