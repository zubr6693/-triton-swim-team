'use client'

import { useState } from 'react'
import { AnimateIn, StaggerParent, FadeItem } from '@/components/ui/AnimateIn'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const categories = ['All', 'Competitions', 'Practice', 'Team', 'Celebrations']

const photos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80',  alt: 'Swimmer at competition',       cat: 'Competitions', span: 'md:col-span-2 md:row-span-2' },
  { id: 2, src: 'https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=800&q=80',  alt: 'Dolphins in practice',         cat: 'Practice',     span: '' },
  { id: 3, src: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',     alt: 'Stingray at the blocks',       cat: 'Competitions', span: '' },
  { id: 4, src: 'https://images.unsplash.com/photo-1565440962783-f87effdcbbde?w=800&q=80',  alt: 'Competition pool view',        cat: 'Competitions', span: 'md:col-span-2' },
  { id: 5, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',  alt: 'Swimmer celebrates medal',     cat: 'Celebrations', span: '' },
  { id: 6, src: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&q=80',     alt: 'Team on the podium',           cat: 'Team',         span: '' },
  { id: 7, src: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800&q=80',  alt: 'Coach with swimmer',           cat: 'Practice',     span: '' },
  { id: 8, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',     alt: 'Coach Priya with Dolphins',    cat: 'Practice',     span: '' },
  { id: 9, src: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=800&q=80',  alt: 'Dryland training session',     cat: 'Practice',     span: 'md:col-span-2' },
  { id: 10, src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80', alt: 'End-of-season celebration',    cat: 'Celebrations', span: '' },
  { id: 11, src: 'https://images.unsplash.com/photo-1544717684-1243da23b545?w=800&q=80',    alt: 'Relay team high five',         cat: 'Team',         span: '' },
  { id: 12, src: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&q=80', alt: 'Swimmer underwater',           cat: 'Practice',     span: 'md:col-span-2 md:row-span-2' },
]

export default function GalleryPage() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = active === 'All' ? photos : photos.filter((p) => p.cat === active)
  const current = lightbox !== null ? filtered.find((p) => p.id === lightbox) : null
  const currentIdx = lightbox !== null ? filtered.findIndex((p) => p.id === lightbox) : -1

  function prev() {
    if (currentIdx > 0) setLightbox(filtered[currentIdx - 1].id)
  }
  function next() {
    if (currentIdx < filtered.length - 1) setLightbox(filtered[currentIdx + 1].id)
  }

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink lane-bg relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Photo Gallery</span>
            </div>
            <h1 className="font-display text-white leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              MOMENTS.
            </h1>
          </AnimateIn>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-ink-2 pb-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          {/* Category filter */}
          <AnimateIn className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full font-body text-sm font-semibold border transition-all duration-200 ${
                  active === cat
                    ? 'bg-teal text-ink border-teal'
                    : 'text-steel border-white/15 hover:border-teal/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimateIn>

          {/* Masonry grid */}
          <StaggerParent
            className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-3"
            stagger={0.05}
          >
            {filtered.map((photo) => (
              <FadeItem key={photo.id} className={photo.span}>
                <div
                  className="relative w-full h-full rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => setLightbox(photo.id)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/10 backdrop-blur-sm rounded-full p-3">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="text-[9px] font-body font-bold bg-ink/60 backdrop-blur-sm text-white/70 px-2 py-0.5 rounded-full">{photo.cat}</span>
                  </div>
                </div>
              </FadeItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null) }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {currentIdx > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {currentIdx < filtered.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} className="w-full max-h-[80vh] object-contain rounded-xl" />
            <div className="mt-3 text-center text-white/50 text-sm font-body">{current.alt}</div>
          </div>
        </div>
      )}
    </main>
  )
}
