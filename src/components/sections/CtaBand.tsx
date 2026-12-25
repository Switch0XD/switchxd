import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Section } from './common'

export function CtaBand() {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center sm:p-16">
        <div className="absolute inset-x-0 -top-24 mx-auto size-72 rounded-full bg-lime/10 blur-3xl" aria-hidden />
        <h2 className="relative mx-auto max-w-2xl text-balance text-4xl font-bold sm:text-5xl">Have a Technical Challenge? Let&apos;s Talk.</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-muted">Voice AI, healthcare integrations, internal platforms. Tell me what you are trying to build.</p>
        <Button asChild size="lg" className="relative mt-8"><Link to="/contact">Let&apos;s Build Something</Link></Button>
      </div>
    </Section>
  )
}
