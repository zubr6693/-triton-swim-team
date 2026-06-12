import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { MapPin, Calendar } from 'lucide-react'
import Link from 'next/link'

const events = [
  {
    date:    { month: 'JUN', day: '21' },
    name:    'Triton Time Trials',
    type:    'In-House Meet',
    location: 'Aquatic Center, Pool A',
    groups:  ['Dolphins', 'Marlins', 'Stingrays'],
    hot:     true,
    tagColor: 'bg-teal/15 text-teal border-teal/30',
  },
  {
    date:    { month: 'JUL', day: '08' },
    name:    'Summer Sprint Series',
    type:    'Regional Meet',
    location: 'Riverside Aquatics Complex',
    groups:  ['Marlins', 'Stingrays'],
    hot:     false,
    tagColor: 'bg-coral/15 text-coral border-coral/30',
  },
  {
    date:    { month: 'JUL', day: '19' },
    name:    'Junior Championships',
    type:    'Championship',
    location: 'Metro Aquatic Center',
    groups:  ['Stingrays'],
    hot:     false,
    tagColor: 'bg-gold/15 text-gold border-gold/30',
  },
  {
    date:    { month: 'AUG', day: '03' },
    name:    'End-of-Season Gala',
    type:    'In-House Meet',
    location: 'Aquatic Center, Pool A',
    groups:  ['Dolphins', 'Marlins', 'Stingrays'],
    hot:     false,
    tagColor: 'bg-teal/15 text-teal border-teal/30',
  },
]

const groupColor: Record<string, string> = {
  Dolphins:  'bg-teal/20 text-teal',
  Marlins:   'bg-white/15 text-white',
  Stingrays: 'bg-coral/20 text-coral',
}

export default function EventsPreview() {
  return (
    <section className="py-28 bg-mist">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <AnimateIn direction="left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Upcoming Events</span>
            </div>
            <h2 className="font-display text-ink leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              MARK YOUR<br />CALENDAR.
            </h2>
          </AnimateIn>
          <AnimateIn direction="right" className="shrink-0">
            <Button variant="teal" asChild>
              <Link href="/schedule">FULL SCHEDULE →</Link>
            </Button>
          </AnimateIn>
        </div>

        <StaggerParent className="space-y-3" stagger={0.1}>
          {events.map((ev, i) => (
            <FadeItem key={i}>
              <div className={`flex items-center gap-5 p-5 rounded-2xl bg-white border hover:shadow-md transition-all duration-200 group ${ev.hot ? 'border-teal/40 shadow-teal/10 shadow-sm' : 'border-ink/8 hover:border-ink/20'}`}>

                {/* Date box */}
                <div className={`shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center ${ev.hot ? 'bg-teal text-ink' : 'bg-ink text-white'}`}>
                  <span className="font-body text-[10px] font-bold tracking-[0.15em] uppercase opacity-70">{ev.date.month}</span>
                  <span className="font-display text-3xl leading-none">{ev.date.day}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-display text-ink text-xl">{ev.name}</h3>
                    {ev.hot && (
                      <span className="text-[10px] font-body font-bold bg-coral text-white px-2 py-0.5 rounded-full tracking-wider">NEXT UP</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-ink/50 flex-wrap">
                    <span className={`font-body font-semibold px-2 py-0.5 rounded border text-[10px] tracking-wider ${ev.tagColor}`}>
                      {ev.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />{ev.location}
                    </span>
                  </div>
                </div>

                {/* Group badges */}
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  {ev.groups.map((g) => (
                    <span key={g} className={`text-[10px] font-body font-bold px-2.5 py-1 rounded-full ${groupColor[g]}`}>{g}</span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="shrink-0 text-ink/20 group-hover:text-teal transition-colors">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>
            </FadeItem>
          ))}
        </StaggerParent>
      </div>
    </section>
  )
}
