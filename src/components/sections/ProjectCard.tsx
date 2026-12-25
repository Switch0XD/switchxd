import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Project } from '@/data/projects'

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const lime = project.accent === 'lime'
  return (
    <Link
      to={`/work/${project.slug}`}
      className={cn('group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-white/25 sm:p-9', className)}
    >
      <div className={cn('absolute -right-16 -top-16 size-56 rounded-full blur-3xl transition-opacity group-hover:opacity-100', lime ? 'bg-lime/10' : 'bg-cyan/10', 'opacity-60')} aria-hidden />
      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-xs text-muted">{project.index} / {project.domain}</span>
          <ArrowUpRight className={cn('transition-transform group-hover:-translate-y-1 group-hover:translate-x-1', lime ? 'text-lime' : 'text-cyan')} size={22} aria-hidden />
        </div>
        <h3 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-4 max-w-xl text-muted">{project.blurb}</p>
      </div>
      <div className="relative mt-8 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((t) => <Badge key={t} tone={lime ? 'lime' : 'cyan'}>{t}</Badge>)}
      </div>
    </Link>
  )
}
