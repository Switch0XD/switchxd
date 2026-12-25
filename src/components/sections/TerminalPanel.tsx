const lines: [string, string, 'lime' | 'cyan' | 'fg'][] = [
  ['role', 'forward_deployed_engineer', 'lime'],
  ['focus', 'voice_ai · full_stack · healthcare_interop', 'cyan'],
  ['stack', 'typescript · node · react · postgres · mongodb · python', 'fg'],
  ['cloud', 'gcp · aws · docker · linux', 'fg'],
  ['status', 'Building at the intersection of AI and engineering', 'lime'],
  ['location', 'pune, india', 'fg'],
]

export function TerminalPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40" role="img" aria-label="Terminal-style summary of Kuldeep's role, focus and stack">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-white/15" /><span className="size-3 rounded-full bg-white/15" /><span className="size-3 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-muted">switchxd ~ profile</span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed sm:p-6">
        <p><span className="text-lime">$</span> <span className="text-fg">whoami</span></p>
        <p className="text-fg">Kuldeep Singh <span className="text-muted">// SwitchXD</span></p>
        <p className="pt-2"><span className="text-lime">$</span> <span className="text-fg">cat profile.json</span></p>
        <div className="rounded-lg bg-bg/60 p-4">
          <p className="text-muted">{'{'}</p>
          {lines.map(([k, v, c]) => (
            <p key={k} className="pl-4 break-words">
              <span className="text-cyan">&quot;{k}&quot;</span><span className="text-muted">: </span>
              <span className={c === 'lime' ? 'text-lime' : c === 'cyan' ? 'text-cyan' : 'text-fg'}>&quot;{v}&quot;</span><span className="text-muted">,</span>
            </p>
          ))}
          <p className="text-muted">{'}'}</p>
        </div>
        <p className="pt-2 text-muted"><span className="text-lime">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-lime" aria-hidden /></p>
      </div>
    </div>
  )
}
