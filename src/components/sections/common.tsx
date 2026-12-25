import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, intro, className }: { eyebrow: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={cn('mb-12 max-w-3xl', className)}>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lime">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted">{intro}</p>}
    </div>
  )
}

export const Section = ({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={cn('scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28', className)}>
    <div className="mx-auto max-w-7xl">{children}</div>
  </section>
)

export const PageHero = ({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) => (
  <div className="relative overflow-hidden border-b border-line px-5 pb-16 pt-20 sm:px-8 sm:pt-28">
    <div className="grid-bg absolute inset-0 -z-10 opacity-60" aria-hidden />
    <div className="mx-auto max-w-7xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lime">{eyebrow}</p>
      <h1 className="max-w-4xl text-balance text-5xl font-bold leading-[1.02] sm:text-7xl">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p>}
    </div>
  </div>
)
