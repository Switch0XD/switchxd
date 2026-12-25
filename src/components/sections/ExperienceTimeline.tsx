import { experience } from '@/data/experience'
import { Badge } from '@/components/ui/badge'
import { Reveal, Section, SectionHeading } from './common'

export function ExperienceTimeline() {
  return (
    <Section id="experience" className="border-t border-line bg-surface/40">
      <SectionHeading eyebrow="Experience" title="Where I have built." />
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((r, i) => (
          <Reveal key={r.org}>
            <li className="relative rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <span className={`absolute -left-[31px] top-9 size-3 rounded-full sm:-left-[47px] ${i === 0 ? 'bg-lime shadow-[0_0_0_6px_rgba(197,243,107,0.15)]' : 'bg-white/30'}`} aria-hidden />
              <p className="font-mono text-xs text-muted">{r.period}</p>
              <h3 className="mt-2 text-2xl font-semibold">{r.title}</h3>
              <p className="text-cyan">{r.org}</p>
              <p className="mt-4 text-muted">{r.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {r.bullets.map((b) => <li key={b} className="flex gap-3"><span className="mt-2 size-1 shrink-0 rounded-full bg-lime" aria-hidden />{b}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">{r.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
