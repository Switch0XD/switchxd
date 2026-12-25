import { Compass, Mic, Layers, ServerCog, Check } from 'lucide-react'
import { capabilities } from '@/data/skills'
import { Reveal, Section, SectionHeading } from './common'

const icons = { Compass, Mic, Layers, ServerCog }

export function CapabilitiesGrid() {
  return (
    <Section id="capabilities" className="border-y border-line bg-surface/40">
      <SectionHeading eyebrow="Capabilities" title="What I Bring to the Table." />
      <div className="grid gap-5 md:grid-cols-2">
        {capabilities.map((c, i) => {
          const Icon = icons[c.icon as keyof typeof icons]
          return (
            <Reveal key={c.id} delay={(i % 2) * 0.06}>
              <article className="h-full rounded-3xl border border-line bg-surface p-7">
                <Icon className={i % 2 ? 'text-cyan' : 'text-lime'} size={28} aria-hidden />
                <h3 className="mt-5 text-2xl font-semibold">{c.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-muted"><Check size={16} className="mt-0.5 shrink-0 text-lime" aria-hidden />{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
