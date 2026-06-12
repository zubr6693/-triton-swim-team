import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import Link from 'next/link'
import { getNewsArticles } from '@/lib/supabase/queries'
import type { NewsArticle } from '@/lib/supabase/types'
import { format } from 'date-fns'

export const revalidate = 3600 // re-fetch from Supabase every hour

const staticArticles: NewsArticle[] = [
  { id: '1', slug: 'triton-earns-club-excellence-award-2025', title: 'Triton Earns USA Swimming Club Excellence Award — Two Years Running',
    excerpt: 'For the second consecutive year, Triton has been recognized by USA Swimming for outstanding club development.',
    body: null, category: 'Announcements', image_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
    read_time: '4 min read', featured: true,  published_at: '2025-05-28' },
  { id: '2', slug: 'ethan-carter-regional-title', title: 'Ethan Carter Claims Regional Title in 100m Butterfly',
    excerpt: 'Stingrays swimmer Ethan Carter posted a 0:57.88 at the Junior Championships — a new club record.',
    body: null, category: 'Results', image_url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80',
    read_time: '2 min read', featured: false, published_at: '2025-05-12' },
  { id: '3', slug: 'summer-registration-now-open', title: 'Summer 2025 Registration Is Now Open',
    excerpt: 'All three groups have openings for the summer session. First session is free.',
    body: null, category: 'Registration', image_url: 'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=600&q=80',
    read_time: '2 min read', featured: false, published_at: '2025-04-25' },
  { id: '4', slug: 'new-dryland-training-program', title: 'New Dryland Strength Program Launches for Stingrays',
    excerpt: 'Coach Derek Walsh introduces a 12-week progressive dryland training block.',
    body: null, category: 'Coaching', image_url: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
    read_time: '3 min read', featured: false, published_at: '2025-04-10' },
  { id: '5', slug: '5-swimmers-qualify-state', title: '5 Stingrays Qualify for State Championships',
    excerpt: 'Five of our Stingrays advance to the state meet — the most in club history.',
    body: null, category: 'Results', image_url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80',
    read_time: '2 min read', featured: false, published_at: '2025-03-20' },
  { id: '6', slug: 'meet-coach-priya-nair', title: 'Meet Coach Priya: The Heart of Our Dolphins & Marlins Program',
    excerpt: 'We sat down with Coach Priya Nair to talk about her philosophy and proudest moments.',
    body: null, category: 'Coaching', image_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    read_time: '5 min read', featured: false, published_at: '2025-03-05' },
]

const catColor: Record<string, string> = {
  Announcements: 'bg-gold/15 text-gold border-gold/30',
  Results:       'bg-teal/15 text-teal border-teal/30',
  Registration:  'bg-coral/15 text-coral border-coral/30',
  Coaching:      'bg-white/10 text-white/70 border-white/20',
}

function fmtDate(iso: string) {
  try { return format(new Date(iso), 'MMM d, yyyy') } catch { return iso }
}

export default async function NewsPage() {
  const dbArticles = await getNewsArticles()
  const all: NewsArticle[] = dbArticles.length > 0 ? dbArticles : staticArticles
  const featuredArticle    = all.find((a) => a.featured) ?? all[0]
  const gridArticles       = all.filter((a) => a.id !== featuredArticle?.id)

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Club News</span>
            </div>
            <h1 className="font-display text-white leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              TRITON NEWS.
            </h1>
          </AnimateIn>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-16 bg-ink-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <AnimateIn>
              <Link href={`/news/${featuredArticle.slug}`} className="group block">
                <div className="grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/8 hover:border-teal/30 transition-all duration-300">
                  <div className="relative h-72 lg:h-auto overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={featuredArticle.image_url} alt={featuredArticle.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/50" />
                  </div>
                  <div className="p-8 lg:p-12 bg-ink flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-[10px] font-body font-bold px-2.5 py-1 rounded-full border ${catColor[featuredArticle.category]}`}>{featuredArticle.category}</span>
                      <span className="text-teal text-xs font-body font-bold uppercase tracking-wider">Featured</span>
                    </div>
                    <h2 className="font-display text-white leading-snug mb-4" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                      {featuredArticle.title}
                    </h2>
                    <p className="text-steel font-body text-sm leading-relaxed mb-6">{featuredArticle.excerpt}</p>
                    <div className="flex items-center gap-4 text-white/30 text-xs font-body">
                      <span>{fmtDate(featuredArticle.published_at)}</span>
                      <span>·</span>
                      <span>{featuredArticle.read_time}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimateIn>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-16 bg-ink-2 pb-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <StaggerParent className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.08}>
            {gridArticles.map((a) => (
              <FadeItem key={a.id}>
                <Link href={`/news/${a.slug}`} className="group block h-full">
                  <div className="rounded-2xl bg-ink border border-white/8 hover:border-white/20 overflow-hidden transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.image_url} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                      <span className={`absolute bottom-3 left-3 text-[10px] font-body font-bold px-2.5 py-0.5 rounded-full border ${catColor[a.category]}`}>{a.category}</span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-display text-white text-xl leading-snug mb-2 group-hover:text-teal transition-colors">{a.title}</h3>
                      <p className="text-steel text-sm font-body leading-relaxed flex-1 mb-4">{a.excerpt}</p>
                      <div className="flex items-center gap-3 text-white/30 text-xs font-body">
                        <span>{fmtDate(a.published_at)}</span>
                        <span>·</span>
                        <span>{a.read_time}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </section>
    </main>
  )
}
