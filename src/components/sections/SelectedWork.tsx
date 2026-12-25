import { projects } from '@/data/projects'
import { ProjectCard } from './ProjectCard'
import { Reveal, Section, SectionHeading } from './common'

export function SelectedWork() {
  return (
    <Section id="work">
      <SectionHeading eyebrow="Selected work" title="Systems that shipped." intro="Four case studies across healthcare, HR tech and voice AI. Company work is described at a high level, with no client names or private code." />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.06} className={p.layout === 'wide' ? 'md:col-span-2' : ''}>
            <ProjectCard project={p} className="h-full" />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
