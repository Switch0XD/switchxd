import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TerminalPanel } from './TerminalPanel'
import { site } from '@/data/site'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
      <div className="absolute -top-32 right-0 -z-10 size-[480px] rounded-full bg-cyan/10 blur-[120px]" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            <Badge tone="lime">Forward Deployed Engineer</Badge>
            <Badge tone="cyan">Voice AI</Badge>
            <Badge>Full-Stack Systems</Badge>
          </div>
          <h1 className="text-balance text-5xl font-bold leading-[1.02] sm:text-6xl xl:text-7xl">
            I Build AI Systems That Solve <span className="text-lime">Real-World Problems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            I&apos;m Kuldeep Singh. I work close to the customer, from problem discovery to production, building voice AI and full-stack
            systems for healthcare, HR tech and sales automation.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/#work">View Work <ArrowRight size={18} aria-hidden /></Link></Button>
            <Button asChild size="lg" variant="ghost"><a href={site.resume} target="_blank" rel="noreferrer"><Download size={18} aria-hidden /> Download Resume</a></Button>
          </div>
        </div>
        <TerminalPanel />
      </div>
    </section>
  )
}
