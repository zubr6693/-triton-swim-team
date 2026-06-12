'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { Button } from '@/components/ui/Button'
import { CheckCircle, Loader2 } from 'lucide-react'
import { registerSwimmer, type RegisterFormValues } from './actions'
import Link from 'next/link'

const inputCls = 'w-full bg-ink-2 text-white border border-white/15 rounded-lg px-4 py-3 text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-teal transition-colors'
const labelCls = 'block text-white/60 text-xs font-body font-semibold tracking-[0.15em] uppercase mb-1.5'
const errorCls = 'text-coral text-xs mt-1 font-body'

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return <p className={errorCls}>{msg}</p>
}

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>()

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null)
    const result = await registerSwimmer(values)
    if (result.success) {
      setSubmitted(true)
    } else {
      setServerError(result.errors.form ?? 'Something went wrong. Please try again.')
    }
  }

  if (submitted) {
    return (
      <main className="pt-20 min-h-screen bg-ink flex items-center justify-center px-5">
        <div className="text-center max-w-lg">
          <div className="w-20 h-20 rounded-full bg-teal/15 border-2 border-teal flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-teal" />
          </div>
          <h1 className="font-display text-white text-5xl mb-4">YOU ARE IN!</h1>
          <p className="text-white/55 font-body text-lg mb-8">
            We have received your registration. Coach Marcus will be in touch within 24 hours to schedule your free first session.
          </p>
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 text-left space-y-2 mb-8">
            {[
              '✓ Free first session — no payment yet',
              '✓ We will confirm your group placement',
              '✓ What to bring: swimsuit, goggles, towel',
            ].map((item) => (
              <div key={item} className="text-teal text-sm font-body">{item}</div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="teal" size="lg" onClick={() => { setSubmitted(false); reset() }}>
              REGISTER ANOTHER SWIMMER
            </Button>
            <Button variant="dark" size="lg" asChild>
              <Link href="/">BACK TO HOME</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="pt-20">

      {/* Header */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-coral" />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
          <AnimateIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-coral" />
              <span className="text-coral font-body font-semibold text-sm tracking-[0.25em] uppercase">Join the Team</span>
            </div>
            <h1 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
              REGISTER.
            </h1>
            <p className="text-white/50 font-body text-lg max-w-lg">
              First session is free. No commitment required. We will contact you within 24 hours to confirm your spot.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 bg-ink-2">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <AnimateIn>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

              {/* Swimmer section */}
              <div className="p-6 rounded-2xl bg-ink border border-white/8">
                <h2 className="font-display text-teal text-xl mb-5">SWIMMER DETAILS</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="swimmer_first" className={labelCls}>First Name<span className="text-coral ml-0.5">*</span></label>
                    <input id="swimmer_first" placeholder="e.g. Emma" className={inputCls}
                      {...register('swimmer_first', { required: 'Required' })} />
                    <FieldError msg={errors.swimmer_first?.message} />
                  </div>
                  <div>
                    <label htmlFor="swimmer_last" className={labelCls}>Last Name<span className="text-coral ml-0.5">*</span></label>
                    <input id="swimmer_last" placeholder="e.g. Johnson" className={inputCls}
                      {...register('swimmer_last', { required: 'Required' })} />
                    <FieldError msg={errors.swimmer_last?.message} />
                  </div>
                  <div>
                    <label htmlFor="swimmer_age" className={labelCls}>Age<span className="text-coral ml-0.5">*</span></label>
                    <input id="swimmer_age" type="number" min={5} max={18} placeholder="7–14" className={inputCls}
                      {...register('swimmer_age', { required: 'Required', min: { value: 5, message: 'Min age 5' }, max: { value: 18, message: 'Max age 18' } })} />
                    <FieldError msg={errors.swimmer_age?.message} />
                  </div>
                  <div>
                    <label htmlFor="dob" className={labelCls}>Date of Birth<span className="text-coral ml-0.5">*</span></label>
                    <input id="dob" type="date" className={inputCls}
                      {...register('dob', { required: 'Required' })} />
                    <FieldError msg={errors.dob?.message} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="group_preference" className={labelCls}>Preferred Group<span className="text-coral ml-0.5">*</span></label>
                    <select id="group_preference" className={inputCls}
                      {...register('group_preference', { required: 'Required' })}>
                      <option value="">Select…</option>
                      {['Not sure — please assess', 'Dolphins (7–9)', 'Marlins (10–12)', 'Stingrays (13–14)'].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                    <FieldError msg={errors.group_preference?.message} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="experience" className={labelCls}>Swimming Experience</label>
                    <select id="experience" className={inputCls} {...register('experience')}>
                      <option value="">Select…</option>
                      {['No prior experience', 'Some lessons', 'Previous club team', 'Competitive background'].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Parent section */}
              <div className="p-6 rounded-2xl bg-ink border border-white/8">
                <h2 className="font-display text-coral text-xl mb-5">PARENT / GUARDIAN</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="parent_name" className={labelCls}>Full Name<span className="text-coral ml-0.5">*</span></label>
                    <input id="parent_name" placeholder="Full name" className={inputCls}
                      {...register('parent_name', { required: 'Required' })} />
                    <FieldError msg={errors.parent_name?.message} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>Email<span className="text-coral ml-0.5">*</span></label>
                    <input id="email" type="email" placeholder="you@example.com" className={inputCls}
                      {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} />
                    <FieldError msg={errors.email?.message} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>Phone<span className="text-coral ml-0.5">*</span></label>
                    <input id="phone" type="tel" placeholder="+1 (555) 000-0000" className={inputCls}
                      {...register('phone', { required: 'Required' })} />
                    <FieldError msg={errors.phone?.message} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="referral" className={labelCls}>How did you hear about us?</label>
                    <select id="referral" className={inputCls} {...register('referral')}>
                      <option value="">Select…</option>
                      {['Web search', 'Social media', 'Friend / family referral', 'School', 'Local event', 'Other'].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={labelCls}>Anything we should know?</label>
                    <textarea id="message" rows={3} className={inputCls + ' resize-none'}
                      placeholder="Medical conditions, scheduling conflicts, questions for the coach…"
                      {...register('message')} />
                  </div>
                </div>
              </div>

              {serverError && (
                <div className="p-4 rounded-lg bg-coral/10 border border-coral/30 text-coral text-sm font-body">
                  {serverError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <p className="text-white/25 text-xs font-body leading-relaxed max-w-xs">
                  By submitting you agree to our privacy policy. No payment is taken at this stage.
                </p>
                <Button variant="coral" size="xl" type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> SUBMITTING…</>
                    : 'SUBMIT REGISTRATION →'}
                </Button>
              </div>
            </form>
          </AnimateIn>
        </div>
      </section>
    </main>
  )
}
