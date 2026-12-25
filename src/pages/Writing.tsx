import { ArrowUpRight, Mic, PenLine, BookOpen } from 'lucide-react'
import { PageHero, Section, SectionHeading } from '@/components/sections/common'
import { Badge } from '@/components/ui/badge'
import { articles, episodes, research } from '@/data/writing'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

const Empty = ({ icon: Icon, children }: { icon: typeof Mic; children: React.ReactNode }) => (
  <div className="flex items-center gap-4 rounded-2xl border border-dashed border-line p-6 text-muted">
    <Icon className="shrink-0 text-lime" size={22} aria-hidden /><p>{children}</p>
  </div>
)

export default function Writing() {
  useDocumentMeta('Writing', 'Articles, research and the Techie Talks with Kuldeep podcast.', '/writing')
  return (
    <>
      <PageHero eyebrow="Writing" title="Notes from the build." intro="Engineering articles, published research, and a podcast." />
      <Section>
        <SectionHeading eyebrow="Articles" title="Engineering articles" className="mb-8" />
        {articles.length === 0 ? (
          <Empty icon={PenLine}>First posts coming soon.</Empty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <article key={a.slug} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">{a.date}</p>
                <h3 className="mt-2 text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.summary}</p>
              </article>
            ))}
          </div>
        )}
      </Section>

      <Section className="border-t border-line bg-surface/40">
        <SectionHeading eyebrow="Research" title="Published research" className="mb-8" />
        <div className="grid gap-5 md:grid-cols-2">
          {research.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="group rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-white/25">
              <div className="flex items-center justify-between"><Badge tone="cyan">{r.year}</Badge><ArrowUpRight className="text-cyan transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={20} aria-hidden /></div>
              <h3 className="mt-5 text-xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-3 font-mono text-xs text-muted">{r.venue}</p>
              <p className="mt-3 text-sm text-muted">{r.summary}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Podcast" title="Techie Talks with Kuldeep" intro="Conversations about engineering, AI and building things that last." className="mb-8" />
        {episodes.length === 0 ? (
          <Empty icon={Mic}>Episodes are coming soon. Nothing has been published yet.</Empty>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {episodes.map((e) => (
              <article key={e.slug} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">{e.date} · {e.guest}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm text-muted">{e.summary}</p>
                {e.listenUrl && <a className="mt-4 inline-flex items-center gap-1 text-sm text-lime hover:underline" href={e.listenUrl} target="_blank" rel="noreferrer"><BookOpen size={16} aria-hidden /> Listen</a>}
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  )
}
