'use client'

import TritонLogo from '@/components/logo/TritонLogo'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const nav = [
  { label: 'Home',     href: '/' },
  { label: 'About',    href: '/about' },
  { label: 'Groups',   href: '/groups' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Results',  href: '/results' },
  { label: 'News',     href: '/news' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'Contact',  href: '/contact' },
]

export default function Header() {
  const pathname   = usePathname()
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={cn(
      'fixed top-0 inset-x-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-ink/95 backdrop-blur-lg border-b border-white/8 shadow-xl shadow-black/30'
        : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          <Link href="/" className="hover:opacity-80 transition-opacity">
            <TritонLogo size="md" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3.5 py-2 rounded-lg text-[13px] font-body font-medium tracking-wide transition-colors',
                  pathname === item.href
                    ? 'text-teal'
                    : 'text-white/60 hover:text-white'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <Button variant="coral" size="sm" asChild>
              <Link href="/register">JOIN THE TEAM</Link>
            </Button>
          </div>

          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn(
        'lg:hidden overflow-hidden transition-all duration-300 bg-ink-2 border-b border-white/10',
        open ? 'max-h-screen' : 'max-h-0'
      )}>
        <nav className="px-5 py-4 flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'px-4 py-3 rounded-xl text-sm font-body font-medium transition-colors',
                pathname === item.href
                  ? 'text-teal bg-white/5'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-white/10">
            <Button variant="coral" size="md" className="w-full" asChild>
              <Link href="/register">JOIN THE TEAM</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
