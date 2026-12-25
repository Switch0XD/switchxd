import { Download, Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { education, experience } from '@/data/experience'
import { stack } from '@/data/skills'
import { research } from '@/data/writing'
import { site } from '@/data/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Resume() {
  useDocumentMeta('Resume', 'Resume of Kuldeep Singh: forward deployed engineer, voice AI and full-stack systems.', '/resume')
  return (
    <div className="print-page mx-auto max-w-4xl px-5 py-14 sm:px-8">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Resume</h1>
        <div className="flex gap-3">
          <Button asChild><a href={site.resume} download><Download size={16} aria-hidden /> Download Resume</a></Button>
          <Button variant="ghost" onClick={() => window.print()}><Printer size={16} aria-hidden /> Print</Button>
        </div>
      </div>

      <header className="border-b border-line pb-6">
        <p className="text-4xl font-bold">{site.person}</p>
        <p className="mt-1 text-lg text-lime">Forward Deployed Engineer · Voice AI · Full-Stack Systems</p>
        <p className="mt-3 font-mono text-sm text-muted">{site.location} · {site.email} · {site.linkedin.replace('https://www.', '')} · {site.github.replace('https://', '')}</p>
      </header>

      <section className="py-6"><h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime">Experience</h2>
        <div className="space-y-6">{experience.map((r) => (
          <div key={r.org} className="break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-x-4"><h3 className="text-lg font-semibold">{r.title}, {r.org}</h3><span className="font-mono text-sm text-muted">{r.period}</span></div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        ))}</div>
      </section>

      <section className="border-t border-line py-6"><h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime">Skills</h2>
        <dl className="space-y-1 text-sm">{stack.map((g) => <div key={g.group} className="flex gap-3"><dt className="w-48 shrink-0 font-medium">{g.group}</dt><dd className="text-muted">{g.items.join(', ')}</dd></div>)}</dl>
      </section>

      <section className="break-inside-avoid border-t border-line py-6"><h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime">Education</h2>
        {education.map((e) => <p key={e.degree} className="text-sm"><span className="font-medium">{e.degree}</span>, {e.school} ({e.period}){e.note && <span className="text-muted">. {e.note}</span>}</p>)}
      </section>

      <section className="break-inside-avoid border-t border-line py-6"><h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime">Research</h2>
        <ul className="space-y-2 text-sm text-muted">{research.map((r) => <li key={r.url}>{r.title}. {r.venue}, {r.year}.</li>)}</ul>
      </section>
    </div>
  )
}
