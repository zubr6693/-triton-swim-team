'use client'

import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-body font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal disabled:opacity-40 disabled:pointer-events-none cursor-pointer whitespace-nowrap',
  {
    variants: {
      variant: {
        coral:
          'bg-coral text-white rounded-full hover:bg-coral-dim glow-coral active:scale-95',
        teal:
          'bg-teal text-ink rounded-full hover:bg-teal-dim active:scale-95',
        outline:
          'border-2 border-teal text-teal rounded-full hover:bg-teal hover:text-ink active:scale-95',
        outlineWhite:
          'border-2 border-white text-white rounded-full hover:bg-white hover:text-ink active:scale-95',
        ghost:
          'text-steel-2 hover:text-white hover:bg-white/10 rounded-lg',
        dark:
          'bg-ink-2 text-white border border-white/10 rounded-full hover:border-teal hover:text-teal active:scale-95',
      },
      size: {
        sm:   'h-9  px-5  text-sm',
        md:   'h-11 px-7  text-sm',
        lg:   'h-13 px-8  text-base',
        xl:   'h-14 px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'coral', size: 'md' },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
