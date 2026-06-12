import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { getUpcomingMeets } from '@/lib/supabase/queries'
import type { Meet } from '@/lib/supabase/types'
import { format, parseISO } from 'date-fns'

export const revalidate = 3600

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const schedule: Record<string, { group: string; time: string; duration: string; type: string; color: string }[]> = {
  Monday: [
    { group: 'Dolphins',  time: '4:00 PM', duration: '60 min', type: 'Technique',   color: 'bg-teal/15 border-teal/30 text-teal' },
    { group: 'Marlins',   time: '4:30 PM', duration: '90 min', type: 'Training',    color: 'bg-white/10 border-white/20 text-white' },
    { group: 'Stingrays', time: '5:00 PM', duration: '120 min', type: 'Elite Set',  color: 'bg-coral/15 border-coral/30 text-coral' },
  ],
  Tuesday: [
    { group: 'Stingrays', time: '5:00 PM', duration: '120 min', type: 'Dryland',    color: 'bg-coral/15 border-coral/30 text-coral' },
  ],
  Wednesday: [
    { group: 'Dolphins',  time: '4:00 PM', duration: '60 min', type: 'Race Prep',   color: 'bg-teal/15 border-teal/30 text-teal' },
    { group: 'Marlins',   time: '4:30 PM', duration: '90 min', type: 'Stroke Work', color: 'bg-white/10 border-white/20 text-white' },
    { group: 'Stingrays', time: '5:00 PM', duration: '120 min', type: 'Time Trials', color: 'bg-coral/15 border-coral/30 text-coral' },
  ],
  Thursday: [
    { group: 'Stingrays', time: '5:00 PM', duration: '120 min', type: 'Elite Set',  color: 'bg-coral/15 border-coral/30 text-coral' },
  ],
  Friday: [
    { group: 'Marlins',   time: '4:30 PM', duration: '90 min', type: 'Race Set',    color: 'bg-white/10 border-white/20 text-white' },
  ],
  Saturday: [
    { group: 'Stingrays', time: '9:00 AM', duration: '120 min', type: 'Competition Sim', color: 'bg-coral/15 border-coral/30 text-coral' },
  ],
  Sunday: [],
}

const staticMeets: Meet[] = [
  { id: '1', name: 'Triton Time Trials',   date: '2026-06-21', type: 'in-house',    location: 'Aquatic Center, Pool A',     groups: ['dolphins','marlins','stingrays'], notes: null, created_at: '' },
  { id: '2', name: 'Summer Sprint Series', date: '2026-07-08', type: 'regional',    location: 'Riverside Aquatics Complex', groups: ['marlins','stingrays'],             notes: null, created_at: '' },
  { id: '3', name: 'Junior Championships', date: '2026-07-19', type: 'championship',location: 'Metro Aquatic Center',       groups: ['stingrays'],                       notes: null, created_at: '' },
  { id: '4', name: 'End-of-Season Gala',   date: '2026-08-03', type: 'in-house',    location: 'Aquatic Center, Pool A',     groups: ['dolphins','marlins','stingrays'], notes: null, created_at: '' },
  { id: '5', name: 'Regional Qualifier',   date: '2026-08-24', type: 'regional',    location: 'TBC',                        groups: ['stingrays'],                       notes: null, created_at: '' },
]

const meetTypeBadge: Record<string, string> = {
  'in-house':    'bg-teal/15 text-teal border-teal/30',
  'regional':    'bg-coral/15 text-coral border-coral/30',
  'championship':'bg-gold/15 text-gold border-gold/30',
}

export default async function SchedulePage() {
  const dbMeets = await getUpcomingMeets()
  const meets: Meet[] = dbMeets.length > 0 ? dbMeets : staticMeets

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink lane-bg relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Practice & Meets</span>
            </div>
            <h1 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              SCHEDULE.
            </h1>
            <p className="text-white/50 font-body text-lg max-w-lg">
              Weekly practice times and upcoming competition calendar for all groups.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Weekly Grid */}
      <section className="py-24 bg-ink-2">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <AnimateIn className="mb-10">
            <h2 className="font-display text-white text-3xl">WEEKLY PRACTICE SCHEDULE</h2>
            <div className="flex gap-4 mt-3 flex-wrap">
              {[
                { color: 'bg-teal', label: 'Dolphins (7–9)' },
                { color: 'bg-white/50', label: 'Marlins (10–12)' },
                { color: 'bg-coral', label: 'Stingrays (13–14)' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5 text-xs text-steel font-body">
                  <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  {l.label}
                </div>
              ))}
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {days.map((day) => (
              <AnimateIn key={day}>
                <div className="rounded-xl bg-ink border border-white/8 p-4 min-h-[160px]">
                  <div className="font-display text-white/60 text-sm mb-3">{day.slice(0, 3).toUpperCase()}</div>
                  {schedule[day].length === 0 ? (
                    <div className="text-white/15 text-xs font-body mt-8 text-center">Rest day</div>
                  ) : (
                    <div className="space-y-2">
                      {schedule[day].map((s) => (
                        <div key={`${s.group}-${s.time}`} className={`p-2 rounded-lg border text-left ${s.color}`}>
                          <div className="font-display text-sm leading-none">{s.group}</div>
                          <div className="text-[10px] font-body opacity-70 mt-0.5">{s.time} · {s.duration}</div>
                          <div className="text-[10px] font-body opacity-60">{s.type}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.3} className="mt-6 p-4 rounded-xl bg-teal/10 border border-teal/20 text-teal/80 text-sm font-body">
            All practices held at Aquatic Center, 123 Aquatic Drive. Doors open 15 minutes before session start.
          </AnimateIn>
        </div>
      </section>

      {/* Meets Calendar */}
      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <AnimateIn className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-coral" />
              <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">Competition Calendar</span>
            </div>
            <h2 className="font-display text-ink leading-none" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              UPCOMING MEETS
            </h2>
          </AnimateIn>

          <StaggerParent className="space-y-3" stagger={0.08}>
            {meets.map((m) => {
              const d     = parseISO(m.date)
              const mon   = format(d, 'MMM').toUpperCase()
              const day   = format(d, 'd')
              return (
                <FadeItem key={m.id}>
                  <div className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-ink/8 hover:border-teal/30 hover:shadow-md transition-all duration-200">
                    <div className="shrink-0 w-16 h-16 rounded-xl bg-ink text-white flex flex-col items-center justify-center">
                      <span className="font-body text-[10px] text-white/50 uppercase tracking-wider">{mon}</span>
                      <span className="font-display text-3xl leading-none">{day}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <h3 className="font-display text-ink text-xl">{m.name}</h3>
                        <span className={`text-[10px] font-body font-bold px-2 py-0.5 rounded border tracking-wider capitalize ${meetTypeBadge[m.type]}`}>{m.type}</span>
                      </div>
                      <div className="text-ink/50 text-sm font-body">{m.location}</div>
                    </div>
                    <div className="hidden sm:block text-xs text-ink/40 font-body text-right shrink-0">
                      <div className="text-[10px] uppercase tracking-wider mb-0.5">Groups</div>
                      <div className="capitalize">{m.groups.join(', ')}</div>
                    </div>
                  </div>
                </FadeItem>
              )
            })}
          </StaggerParent>
        </div>
      </section>
    </main>
  )
}
