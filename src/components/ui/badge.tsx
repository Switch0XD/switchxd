import { cn } from '@/lib/utils'

export function Badge({ className, tone = 'muted', ...props }: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'muted' | 'lime' | 'cyan' }) {
  const tones = {
    muted: 'border-line text-muted',
    lime: 'border-lime/30 bg-lime/10 text-lime',
    cyan: 'border-cyan/30 bg-cyan/10 text-cyan',
  }
  return <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider', tones[tone], className)} {...props} />
}
