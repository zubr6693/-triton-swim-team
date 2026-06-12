'use client'

import { useState } from 'react'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { Mail, Phone, MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: 'My child has never swum before — can they still join?',
    a: 'Absolutely. The Dolphins group is designed for complete beginners aged 7–9. We start from scratch: water confidence, floating, breathing, and basics. No experience required.',
  },
  {
    q: 'How does the free first session work?',
    a: "Simply register online or call us. We will schedule your swimmer for one full practice session with their group — no payment, no commitment. At the end, we will discuss whether it is a good fit.",
  },
  {
    q: 'What equipment does my child need?',
    a: 'A well-fitting swimsuit (one-piece for girls, jammers or briefs for boys), swim goggles, a towel, and flip-flops for the pool deck. We can advise on specific goggle types at the first session.',
  },
  {
    q: 'Is there a registration fee or contract?',
    a: "There is a one-time annual registration fee of $50 (includes USA Swimming membership). Monthly dues are month-to-month — no long contracts. Cancel with 30 days notice.",
  },
  {
    q: 'How do you place swimmers in the right group?',
    a: "New swimmers complete a short assessment during their first session. We watch technique, distance capacity, and comfort in the water. We place them where they will grow the fastest — not necessarily the most advanced group.",
  },
  {
    q: 'Do you offer financial assistance?',
    a: 'Yes. We have a limited scholarship program for families who need support. Email us confidentially at hello@tritonswimteam.com to learn more.',
  },
  {
    q: 'Can parents watch practice?',
    a: 'Yes — we have a parent viewing gallery above the pool. We ask that parents stay in the gallery during sessions to minimize distractions for the swimmers.',
  },
  {
    q: 'How competitive is the team?',
    a: "It depends on the group. Dolphins focus on fun and fundamentals. Marlins start competing. Stingrays train seriously and compete at regional level. Every swimmer's pace is respected.",
  },
]

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [sent, setSent] = useState(false)

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">Get In Touch</span>
            </div>
            <h1 className="font-display text-white leading-none" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              CONTACT.
            </h1>
          </AnimateIn>
        </div>
      </section>

      {/* Split contact */}
      <section className="py-20 bg-ink-2">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left: Info */}
            <AnimateIn direction="left">
              <h2 className="font-display text-white text-3xl mb-8">WE'D LOVE TO HEAR FROM YOU.</h2>
              <p className="text-steel font-body leading-relaxed mb-10">
                Questions about registration, schedules, pricing, or whether Triton is the right fit for your child? Reach out — we respond within 24 hours.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  { icon: MapPin, label: 'Location',    value: '123 Aquatic Drive, Poolside City, ST 00000' },
                  { icon: Phone,  label: 'Phone',       value: '+1 (555) 123-4567' },
                  { icon: Mail,   label: 'Email',       value: 'hello@tritonswimteam.com' },
                  { icon: Clock,  label: 'Office Hours', value: 'Mon–Fri 3PM–7PM · Sat 8AM–12PM' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal/15 border border-teal/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-teal" />
                    </div>
                    <div>
                      <div className="text-white/30 text-xs font-body uppercase tracking-wider mb-0.5">{label}</div>
                      <div className="text-white text-sm font-body">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-3">
                {[
                  { label: 'Facebook', icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
                  { label: 'Instagram', icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> },
                  { label: 'YouTube', icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#0A1628" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg> },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full border border-white/15 hover:border-teal text-white/40 hover:text-teal flex items-center justify-center transition-colors">
                    {s.icon}
                  </a>
                ))}
              </div>
            </AnimateIn>

            {/* Right: Form */}
            <AnimateIn direction="right">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-ink border border-white/8">
                  <div className="font-display text-teal text-4xl mb-3">MESSAGE SENT!</div>
                  <p className="text-white/50 font-body">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form
                  className="p-8 rounded-2xl bg-ink border border-white/8 space-y-4"
                  onSubmit={(e) => { e.preventDefault(); setSent(true) }}
                >
                  <h2 className="font-display text-white text-2xl mb-2">SEND A MESSAGE</h2>
                  {[
                    { id: 'name',    label: 'Your Name',    type: 'text',  placeholder: 'Full name',         required: true },
                    { id: 'email',   label: 'Email',        type: 'email', placeholder: 'you@example.com',   required: true },
                    { id: 'phone',   label: 'Phone',        type: 'tel',   placeholder: '+1 (555) 000-0000', required: false },
                    { id: 'subject', label: 'Subject',      type: 'text',  placeholder: 'e.g. Registration question', required: true },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block text-white/50 text-xs font-body font-semibold tracking-[0.15em] uppercase mb-1.5">
                        {f.label}{f.required && <span className="text-coral ml-0.5">*</span>}
                      </label>
                      <input
                        id={f.id} type={f.type} required={f.required} placeholder={f.placeholder}
                        className="w-full bg-ink-2 text-white border border-white/15 rounded-lg px-4 py-3 text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-teal transition-colors"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="msg" className="block text-white/50 text-xs font-body font-semibold tracking-[0.15em] uppercase mb-1.5">
                      Message<span className="text-coral ml-0.5">*</span>
                    </label>
                    <textarea
                      id="msg" rows={4} required placeholder="How can we help?"
                      className="w-full bg-ink-2 text-white border border-white/15 rounded-lg px-4 py-3 text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-teal transition-colors resize-none"
                    />
                  </div>
                  <Button variant="coral" size="lg" type="submit" className="w-full">
                    SEND MESSAGE →
                  </Button>
                </form>
              )}
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-mist">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <AnimateIn className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-teal" />
              <span className="text-teal font-body font-semibold text-sm tracking-[0.25em] uppercase">FAQ</span>
              <div className="w-8 h-0.5 bg-teal" />
            </div>
            <h2 className="font-display text-ink leading-none" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              COMMON QUESTIONS
            </h2>
          </AnimateIn>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <AnimateIn key={i} delay={i * 0.04}>
                <div className="rounded-xl bg-white border border-ink/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="font-body font-semibold text-ink text-sm pr-4">{faq.q}</span>
                    {openFaq === i
                      ? <ChevronUp className="w-4 h-4 text-teal shrink-0" />
                      : <ChevronDown className="w-4 h-4 text-ink/30 shrink-0" />
                    }
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 text-ink/60 text-sm font-body leading-relaxed border-t border-ink/5 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
