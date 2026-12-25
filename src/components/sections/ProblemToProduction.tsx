import { Search, PencilRuler, Hammer, Rocket } from 'lucide-react'
import { Reveal, Section, SectionHeading } from './common'

const steps = [
  { icon: Search, title: 'Discover', text: 'Sit with the people who have the problem. Map the workflow, the data and the constraints before any code.' },
  { icon: PencilRuler, title: 'Design', text: 'Agree the contracts, the architecture and what "done" means, so the build has a clear target.' },
  { icon: Hammer, title: 'Build', text: 'Ship in small, working slices that the customer can try, with security and access rules built in.' },
  { icon: Rocket, title: 'Deploy and support', text: 'Validate in the real environment, automate releases and stay close while it settles in.' },
]

export function ProblemToProduction() {
  return (
    <Section className="border-y border-line bg-surface/40">
      <SectionHeading eyebrow="How I work" title="From Problem Discovery to Production." intro="A forward deployed engineer owns the whole path. This is the loop I follow." />
      <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <li className="h-full rounded-2xl border border-line bg-surface p-6">
              <div className="mb-5 flex items-center justify-between">
                <s.icon className="text-lime" size={24} aria-hidden />
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
