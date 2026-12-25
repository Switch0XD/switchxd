import { stack, exploring } from '@/data/skills'
import { Badge } from '@/components/ui/badge'
import { Reveal, Section, SectionHeading } from './common'

export function TechStack() {
  return (
    <Section>
      <SectionHeading eyebrow="Technology map" title="The tools I reach for." intro="Grouped by what they do. Everything here is something I have used in real work." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.05}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">{g.group}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((t) => <Badge key={t} tone={g.color as 'lime' | 'cyan'} className="normal-case tracking-normal text-[12px]">{t}</Badge>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-muted">Currently exploring: {exploring.join(', ')}.</p>
    </Section>
  )
}
