import { ArrowUpRight } from 'lucide-react'
import { PageHero, Section } from '@/components/sections/common'
import { Badge } from '@/components/ui/badge'
import { lab } from '@/data/lab'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

const tone = { prototype: 'cyan', experimental: 'muted', deployed: 'lime' } as const

export default function Lab() {
  useDocumentMeta('Engineering Lab', 'Small experiments and prototypes from Kuldeep Singh: FHIR demo, a voice guide, and voice-call guardrail patterns.', '/lab')
  return (
    <>
      <PageHero eyebrow="Engineering Lab" title="Experiments, prototypes and patterns." intro="Small things I build to learn or to prove an idea. Each one says honestly how finished it is." />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lab.map((e) => (
            <article key={e.title} className="flex flex-col rounded-3xl border border-line bg-surface p-7">
              <Badge tone={tone[e.status]} className="self-start">{e.status}</Badge>
              <h2 className="mt-5 text-2xl font-semibold">{e.title}</h2>
              <p className="mt-4 text-sm text-muted"><span className="font-mono text-xs uppercase tracking-wider text-lime">Problem </span><br />{e.problem}</p>
              <p className="mt-4 text-sm text-muted"><span className="font-mono text-xs uppercase tracking-wider text-lime">Approach </span><br />{e.approach}</p>
              <div className="mt-5 flex flex-wrap gap-2">{e.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>
              {e.href && (
                <a href={e.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1 pt-6 text-sm text-lime hover:underline">{e.hrefLabel} <ArrowUpRight size={16} aria-hidden /></a>
              )}
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
