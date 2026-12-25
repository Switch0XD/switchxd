import { Link } from 'react-router-dom'
import { PageHero, Section, SectionHeading } from '@/components/sections/common'
import { Button } from '@/components/ui/button'
import { achievements, education } from '@/data/experience'
import { site } from '@/data/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function About() {
  useDocumentMeta('About', 'About Kuldeep Singh (SwitchXD): a forward deployed engineer in Pune working on voice AI, full-stack systems and healthcare interoperability.', '/about')
  return (
    <>
      <PageHero eyebrow="About" title="Engineering With Context. Building With Purpose." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <div>
            <div className="grid aspect-square w-full max-w-xs place-items-center rounded-3xl border border-line bg-surface" role="img" aria-label="SwitchXD monogram">
              <span className="font-mono text-6xl font-bold text-lime">&lt;KS/&gt;</span>
            </div>
            <p className="mt-4 font-mono text-xs text-muted">{site.person} · {site.location}</p>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>I&apos;m Kuldeep Singh, a software engineer based in Pune. I build voice AI and full-stack systems, and I like working close to the people who will use them.</p>
            <p>My background is healthcare and enterprise software: a multi-tenant health information system, an HR platform for a few hundred employees, and a digital twin platform that exchanges data through HL7 FHIR R4. Since October 2026 I work as a freelance forward deployed engineer, building voice agents, RAG assistants and CRM integrations for customers.</p>
            <p>I care about the unglamorous parts that make AI useful: validating data, limiting what an agent can spend, recovering from lost results, and keeping each customer&apos;s data separate.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild><Link to="/contact">Get in touch</Link></Button>
              <Button asChild variant="ghost"><Link to="/resume">View resume</Link></Button>
            </div>
          </div>
        </div>
      </Section>
      <Section className="border-t border-line bg-surface/40">
        <SectionHeading eyebrow="Education" title="Education and recognition" className="mb-8" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.degree} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">{e.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{e.degree}</h3>
                <p className="text-cyan">{e.school}</p>
                {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {achievements.map((a) => (
              <div key={a.title} className="rounded-2xl border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">{a.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-muted">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
