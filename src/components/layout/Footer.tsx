import TritонLogo from '@/components/logo/TritонLogo'
import { Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

function SocialIcon({ label, href, children }: { label: string; href: string; children: React.ReactNode }) {
  return (
    <a href={href} aria-label={label} className="w-9 h-9 rounded-full border border-white/15 hover:border-teal hover:text-teal text-white/50 flex items-center justify-center transition-colors">
      {children}
    </a>
  )
}

const links = {
  'Swim Team': [
    { label: 'About Us',    href: '/about' },
    { label: 'Swim Groups', href: '/groups' },
    { label: 'Our Coaches', href: '/about#coaches' },
    { label: 'Facilities',  href: '/about#facilities' },
  ],
  'Swimmers': [
    { label: 'Practice Schedule', href: '/schedule' },
    { label: 'Meet Results',      href: '/results' },
    { label: 'Photo Gallery',     href: '/gallery' },
    { label: 'News',              href: '/news' },
  ],
  'Join Us': [
    { label: 'Register Now', href: '/register' },
    { label: 'Contact Us',   href: '/contact' },
    { label: 'FAQ',          href: '/contact#faq' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-white/8">
      {/* Lane stripe accent */}
      <div className="lane-line" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <TritонLogo size="lg" className="mb-5" />
            <p className="text-steel text-sm leading-relaxed max-w-xs mb-6">
              Building champions, one lap at a time. Youth swimming for ages 7–14, where every swimmer is celebrated and every race matters.
            </p>
            <div className="flex gap-2 mb-8">
              <SocialIcon label="Facebook" href="#">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </SocialIcon>
              <SocialIcon label="Instagram" href="#">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </SocialIcon>
              <SocialIcon label="YouTube" href="#">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon fill="#050E1F" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </SocialIcon>
            </div>
            <div className="space-y-2">
              {[
                { icon: MapPin, text: '123 Aquatic Drive, Poolside City' },
                { icon: Phone,  text: '+1 (555) 123-4567' },
                { icon: Mail,   text: 'hello@tritonswimteam.com' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-steel text-sm">
                  <Icon className="w-4 h-4 text-teal shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h3 className="font-display text-teal tracking-widest text-sm mb-5">{title}</h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-steel text-sm hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-steel text-xs">
          <p>© {new Date().getFullYear()} Triton Swim Team. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms"   className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
