import { cn } from '@/lib/utils'
import Image from 'next/image'

interface LogoProps {
  className?: string
  iconOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { img: 40,  text: 'text-base',  sub: 'text-[7px]' },
  md: { img: 52,  text: 'text-xl',    sub: 'text-[8px]' },
  lg: { img: 72,  text: 'text-3xl',   sub: 'text-[10px]' },
}

export default function TritонLogo({ className, iconOnly = false, size = 'md' }: LogoProps) {
  const s = sizes[size]

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {/* Gold trident logo image — mix-blend-mode:screen makes black bg invisible on dark surfaces */}
      <Image
        src="/logo.webp"
        alt="Triton trident"
        width={s.img}
        height={s.img}
        className="shrink-0"
        style={{ mixBlendMode: 'screen' }}
        priority
      />

      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span className={cn('font-display text-white tracking-widest', s.text)}>
            TRITON
          </span>
          <span className={cn('font-body font-bold text-teal tracking-[0.3em] uppercase mt-0.5', s.sub)}>
            SWIM TEAM
          </span>
        </div>
      )}
    </div>
  )
}
