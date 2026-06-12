import { AnimateIn } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function HomeCTA() {
  return (
    <section className="relative py-36 bg-ink overflow-hidden lane-bg">

      {/* Background glow elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-coral/8 blur-3xl pointer-events-none" />

      {/* Teal vertical stripe left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-coral" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 lg:px-8 text-center">

        <AnimateIn>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-teal" />
            <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Get Started</span>
            <div className="w-8 h-0.5 bg-teal" />
          </div>

          <h2 className="font-display text-white leading-none mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
            READY TO <span className="glow-teal text-teal">DIVE IN?</span>
          </h2>

          <p className="text-white/55 font-body text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Registration is open year-round. First session is on us — come meet the team and see what Triton is all about.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="coral" size="xl" asChild>
              <Link href="/register">REGISTER YOUR SWIMMER →</Link>
            </Button>
            <Button variant="outlineWhite" size="xl" asChild>
              <Link href="/contact">TALK TO A COACH</Link>
            </Button>
          </div>

          {/* Fine print */}
          <p className="mt-6 text-white/25 text-xs font-body tracking-wider uppercase">
            Free first session · No commitment · Cancel anytime
          </p>
        </AnimateIn>

      </div>
    </section>
  )
}
