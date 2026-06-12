import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  iconOnly?: boolean
  light?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function TritонLogo({ className, iconOnly = false, light = false, size = 'md' }: LogoProps) {
  const sizes = { sm: 28, md: 36, lg: 48 }
  const px = sizes[size]

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Trident icon */}
      <svg
        width={px}
        height={Math.round(px * 1.25)}
        viewBox="0 0 36 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left prong */}
        <path d="M6 2 L6 20 L10 20 L10 2 Z" fill="#00D4FF" />
        <path d="M3 2 L6 2 L6 10 L3 10 Z" fill="#00D4FF" />
        {/* Right prong */}
        <path d="M26 2 L26 20 L30 20 L30 2 Z" fill="#00D4FF" />
        <path d="M30 2 L33 2 L33 10 L30 10 Z" fill="#00D4FF" />
        {/* Center prong (tallest) */}
        <path d="M14 0 L14 20 L22 20 L22 0 Z" fill="#00D4FF" />
        <path d="M11 0 L14 0 L14 8 L11 8 Z" fill="#00D4FF" />
        <path d="M22 0 L25 0 L25 8 L22 8 Z" fill="#00D4FF" />
        {/* Crossbar */}
        <rect x="6" y="18" width="24" height="4" rx="1" fill="#00D4FF" />
        {/* Handle */}
        <rect x="15" y="22" width="6" height="23" rx="2" fill="#00D4FF" />
        {/* Handle base ornament */}
        <rect x="11" y="42" width="14" height="3" rx="1.5" fill="#00D4FF" />
      </svg>

      {/* Wordmark */}
      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display tracking-widest',
              size === 'sm'  ? 'text-xl'  : '',
              size === 'md'  ? 'text-2xl' : '',
              size === 'lg'  ? 'text-4xl' : '',
              light ? 'text-white' : 'text-white'
            )}
          >
            TRITON
          </span>
          <span className="text-teal text-[9px] font-body font-semibold tracking-[0.3em] uppercase mt-0.5">
            SWIM TEAM
          </span>
        </div>
      )}
    </div>
  )
}
