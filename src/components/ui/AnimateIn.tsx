'use client'

import { motion, type Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const variants: Variants = {
  hidden: (dir: string) => ({
    opacity: 0,
    y:  dir === 'up'    ?  48 : dir === 'down'  ? -48 : 0,
    x:  dir === 'left'  ?  48 : dir === 'right' ? -48 : 0,
    scale: dir === 'scale' ? 0.92 : 1,
  }),
  visible: {
    opacity: 1, y: 0, x: 0, scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export function AnimateIn({
  children,
  delay = 0,
  direction = 'up',
  className,
  once = true,
}: {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none'
  className?: string
  once?: boolean
}) {
  const { ref, inView } = useInView({ triggerOnce: once, threshold: 0.08 })

  return (
    <motion.div
      ref={ref}
      className={className}
      custom={direction}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export const fadeUpItem: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export function StaggerParent({
  children,
  className,
  stagger = 0.1,
}: {
  children: React.ReactNode
  className?: string
  stagger?: number
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function FadeItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUpItem}>
      {children}
    </motion.div>
  )
}
