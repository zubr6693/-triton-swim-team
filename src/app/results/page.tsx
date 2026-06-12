import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { Medal, TrendingUp, Star } from 'lucide-react'
import { getSeasonResults, getClubRecords } from '@/lib/supabase/queries'
import type { MeetResult, ClubRecord } from '@/lib/supabase/types'

export const revalidate = 3600

const staticFeatured = [
  { swimmer_name: 'Ethan Carter',  swim_group: 'stingrays' as const, event: '100m Butterfly',  time: '0:58.34', place: 1, meet_name: 'Junior Championships 2025' },
  { swimmer_name: 'Sofia Reyes',   swim_group: 'stingrays' as const, event: '200m Freestyle',  time: '2:05.12', place: 2, meet_name: 'Regional Qualifier 2025' },
  { swimmer_name: 'Liam Johnson',  swim_group: 'marlins'   as const, event: '50m Backstroke',  time: '0:32.88', place: 1, meet_name: 'Summer Sprint Series 2025' },
  { swimmer_name: 'Ava Williams',  swim_group: 'marlins'   as const, event: '100m Breaststroke', time: '1:22.44', place: 3, meet_name: 'Summer Sprint Series 2025' },
  { swimmer_name: 'Noah Thompson', swim_group: 'dolphins'  as const, event: '25m Freestyle',   time: '0:19.11', place: 1, meet_name: 'Triton Time Trials 2025' },
  { swimmer_name: 'Emma Davis',    swim_group: 'stingrays' as const, event: '400m IM',         time: '5:03.77', place: 2, meet_name: 'Junior Championships 2025' },
] as Partial<MeetResult>[]

const staticRecords = [
  { event: '50m Freestyle',     swim_group: 'stingrays' as const, swimmer_name: 'Ethan Carter',  time: '0:25.11', year: 2024 },
  { event: '100m Butterfly',    swim_group: 'stingrays' as const, swimmer_name: 'Ethan Carter',  time: '0:57.88', year: 2025 },
  { event: '200m Freestyle',    swim_group: 'marlins'   as const, swimmer_name: 'Sofia Reyes',   time: '2:10.44', year: 2025 },
  { event: '100m Breaststroke', swim_group: 'marlins'   as const, swimmer_name: 'Liam Johnson',  time: '1:18.22', year: 2025 },
  { event: '25m Freestyle',     swim_group: 'dolphins'  as const, swimmer_name: 'Noah Thompson', time: '0:18.55', year: 2025 },
  { event: '50m Backstroke',    swim_group: 'dolphins'  as const, swimmer_name: 'Emma Davis',    time: '0:38.01', year: 2024 },
] as Partial<ClubRecord>[]

const groupBadge: Record<string, string> = {
  stingrays: 'bg-coral/15 text-coral border-coral/30',
  marlins:   'bg-white/10 text-white/70 border-white/20',
  dolphins:  'bg-teal/15 text-teal border-teal/30',
}

const placeIcon = (n: number) => n === 1 ? '🥇' : n === 2 ? '🥈' : n === 3 ? '🥉' : `#${n}`

export default async function ResultsPage() {
  const [dbResults, dbRecords] = await Promise.all([getSeasonResults(), getClubRecords()])
  const featured = dbResults.length  > 0 ? dbResults  : staticFeatured
  const records  = dbRecords.length  > 0 ? dbRecords  : staticRecords

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink lane-bg relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-gold" />
              <span className="text-gold font-body font-semibold text-sm tracking-[0.25em] uppercase">Season Results</span>
            </div>
            <h1 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              MEDAL BOARD.
            </h1>
            <p className="text-white/50 font-body text-lg max-w-lg">
              2025 season highlights — personal bests, podium finishes, and team records.
            </p>
          </AnimateIn>

          {/* Season totals */}
          <AnimateIn delay={0.2} className="mt-10 flex flex-wrap gap-8">
            {[
              { value: '48',  label: 'MEDALS',          icon: Medal,      color: 'text-gold' },
              { value: '300+', label: 'PERSONAL BESTS', icon: TrendingUp, color: 'text-teal' },
              { value: '12',  label: 'CHAMPIONS',       icon: Star,       color: 'text-coral' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <s.icon className={`w-6 h-6 ${s.color}`} />
                <div>
                  <div className={`font-display text-3xl leading-none ${s.color}`}>{s.value}</div>
                  <div className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-body">{s.label}</div>
                </div>
              </div>
            ))}
          </AnimateIn>
        </div>
      </section>

      {/* Top Results */}
      <section className="py-24 bg-ink-2">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <AnimateIn className="mb-10">
            <h2 className="font-display text-white text-3xl">2025 SEASON HIGHLIGHTS</h2>
          </AnimateIn>

          <StaggerParent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.08}>
            {featured.map((r, i) => (
              <FadeItem key={r.id ?? i}>
                <div className="p-5 rounded-2xl bg-ink border border-white/8 hover:border-white/20 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{placeIcon(r.place ?? 1)}</span>
                    <span className={`text-[10px] font-body font-bold px-2.5 py-1 rounded-full border capitalize ${groupBadge[r.swim_group ?? 'dolphins']}`}>{r.swim_group}</span>
                  </div>
                  <div className="font-display text-white text-xl mb-0.5">{r.swimmer_name}</div>
                  <div className="text-steel text-sm font-body mb-3">{r.event}</div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-white/30 text-[10px] uppercase tracking-wider">Time</div>
                      <div className="font-display text-teal text-2xl">{r.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/30 text-[10px] uppercase tracking-wider">Place</div>
                      <div className="font-display text-white text-2xl">{placeIcon(r.place ?? 1)}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-white/25 text-[10px] font-body">{r.meet_name}</div>
                </div>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Club Records */}
      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <AnimateIn className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-coral" />
              <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">Records</span>
            </div>
            <h2 className="font-display text-ink leading-none" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              CLUB RECORDS
            </h2>
          </AnimateIn>

          <div className="overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-sm font-body">
              <thead className="bg-ink text-white">
                <tr>
                  {['Event', 'Group', 'Swimmer', 'Time', 'Year'].map((col) => (
                    <th key={col} className="px-5 py-4 text-left font-display text-sm tracking-widest text-white/60">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={r.id ?? i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-mist'} hover:bg-teal/5 transition-colors`}>
                    <td className="px-5 py-3.5 font-body font-semibold text-ink">{r.event}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${groupBadge[r.swim_group ?? 'dolphins']}`}>{r.swim_group}</span>
                    </td>
                    <td className="px-5 py-3.5 text-ink/70">{r.swimmer_name}</td>
                    <td className="px-5 py-3.5 font-display text-teal text-lg">{r.time}</td>
                    <td className="px-5 py-3.5 text-ink/40">{r.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
