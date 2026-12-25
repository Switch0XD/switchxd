import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getProject, type Project } from '@/data/projects'
import { PageHero } from './common'
import { ProjectCard } from './ProjectCard'

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
    <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-lime">{title}</h2>
    <div className="text-muted">{children}</div>
  </section>
)

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">{items.map((i) => <li key={i} className="flex gap-3"><span className="mt-2.5 size-1 shrink-0 rounded-full bg-cyan" aria-hidden />{i}</li>)}</ul>
)

export function CaseStudyLayout({ project: p }: { project: Project }) {
  const related = p.related.map(getProject).filter((x): x is Project => Boolean(x))
  return (
    <>
      <PageHero eyebrow={`Case study ${p.index} · ${p.domain}`} title={p.title} intro={p.blurb} />
      <article className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Link to="/#work" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-lime"><ArrowLeft size={16} aria-hidden /> All work</Link>

        {p.disclosure && (
          <p className="mb-6 flex gap-3 rounded-2xl border border-cyan/30 bg-cyan/10 p-4 text-sm text-cyan"><Info size={18} className="mt-0.5 shrink-0" aria-hidden />{p.disclosure}</p>
        )}

        <Block title="Overview"><p className="text-lg text-fg/90">{p.overview}</p></Block>
        <Block title="The problem"><p>{p.problem}</p></Block>
        <Block title="Challenges"><List items={p.challenges} /></Block>

        <Block title="Architecture">
          <p className="mb-5 font-mono text-xs">Illustrative diagram, simplified from the real system.</p>
          <div className={`grid gap-3 sm:grid-cols-2 ${p.architecture.length > 4 ? 'xl:grid-cols-5' : 'xl:grid-cols-4'}`} role="img" aria-label={`Illustrative architecture diagram for ${p.title}, described as layers: ${p.architecture.map((l) => `${l.label}: ${l.nodes.join(', ')}`).join('; ')}`}>
            {p.architecture.map((layer, i) => (
              <div key={layer.label} className="relative rounded-2xl border border-line bg-surface p-4" aria-hidden>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-lime">{layer.label}</p>
                <div className="space-y-2">{layer.nodes.map((n) => <p key={n} className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-fg">{n}</p>)}</div>
                {i < p.architecture.length - 1 && <ArrowRight size={16} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-bg text-muted xl:block" />}
              </div>
            ))}
          </div>
        </Block>

        <Block title="Approach"><p>{p.approach}</p></Block>
        <Block title="What I implemented"><List items={p.implementations} /></Block>
        <Block title="Technology"><div className="flex flex-wrap gap-2">{p.stack.map((t) => <Badge key={t} tone="cyan">{t}</Badge>)}</div></Block>
        <Block title="Security and reliability"><List items={p.security} /></Block>
        <Block title="Outcome"><List items={p.results} /></Block>
        <Block title="My contribution">
          <p className="text-fg/90">{p.contribution}</p>
          <p className="mt-3">{p.teamNote}</p>
        </Block>

        <div className="border-t border-line pt-12">
          <h2 className="mb-6 font-display text-2xl font-bold">More work</h2>
          <div className="grid gap-5 md:grid-cols-2">{related.map((r) => <ProjectCard key={r.slug} project={r} />)}</div>
          <div className="mt-10 text-center"><Button asChild size="lg"><Link to="/contact">Let&apos;s Build Something</Link></Button></div>
        </div>
      </article>
    </>
  )
}
