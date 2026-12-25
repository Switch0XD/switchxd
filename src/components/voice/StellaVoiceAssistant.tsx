import { useEffect, useState, useSyncExternalStore } from 'react'
import { Mic, PhoneOff, RotateCcw } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { connectSdk, fail, getSnapshot, subscribe, supportError } from './stellaStore'

export type StellaContext = {
  pageCategory: string | null
  projectName: string | null
  projectCategory: string | null
}

const SLOW_START_MS = 10_000

export function StellaVoiceAssistant({ context }: { context: StellaContext }) {
  const [open, setOpen] = useState(false)
  const [slow, setSlow] = useState(false)
  const { ready, status, message } = useSyncExternalStore(subscribe, getSnapshot)

  useEffect(() => {
    connectSdk()
    const t = window.setTimeout(() => setSlow(true), SLOW_START_MS)
    return () => window.clearTimeout(t)
  }, [])

  const unsupported = typeof window === 'undefined' ? null : supportError()
  const unavailable = !ready && slow && status !== 'failed'

  // Runs inside the click handler so the browser sees a real user gesture.
  const startCall = () => {
    const w = window.DograhWidget
    if (!w || !ready || status === 'connecting' || status === 'connected') return
    const problem = supportError()
    if (problem) return fail(problem)
    // Page-level context only. No resume text, form fields or personal data.
    w.setContext({
      page_url: window.location.href,
      page_title: document.title,
      today: new Date().toISOString().slice(0, 10),
      page_category: context.pageCategory,
      project_name: context.projectName,
      project_category: context.projectCategory,
    })
    w.start().catch((e: unknown) => fail(e instanceof Error ? e.message : 'The call could not start.'))
  }

  const endCall = () => {
    window.DograhWidget?.end().catch(() => undefined)
  }

  const live = status === 'connected'
  const busy = status === 'connecting'

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="no-print fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-full border border-lime/40 bg-surface px-5 py-3 font-medium text-fg shadow-lg shadow-black/40 transition-colors hover:border-lime hover:bg-surface-2 sm:bottom-6 sm:right-6"
      >
        <Mic size={18} className={cn('text-lime', live && 'animate-pulse')} aria-hidden />
        <span className="text-sm">{live ? 'Stella is live' : 'Talk to Stella'}</span>
      </button>

      <DialogContent
        aria-describedby="stella-desc"
        className="bottom-0 right-0 w-full rounded-t-3xl p-6 sm:bottom-6 sm:right-6 sm:w-[400px] sm:rounded-3xl"
      >
        <div className="mb-6 flex items-center gap-3 border-b border-line pb-4">
          <span className="rounded-md bg-lime px-2 py-1 font-mono text-[11px] font-semibold tracking-wider text-bg">VOICE</span>
          <span className="font-mono text-xs text-muted">SwitchXD AI portfolio guide</span>
        </div>

        <div className="flex flex-col items-center text-center" aria-live="polite">
          <div className={cn('mb-5 grid size-16 place-items-center rounded-full border', live ? 'border-lime bg-lime/10' : 'border-line bg-surface-2')}>
            <Mic size={28} className={cn(live ? 'text-lime' : 'text-cyan', busy && 'animate-pulse')} aria-hidden />
          </div>
          <DialogTitle className="text-2xl font-semibold">{live ? 'Call in progress' : busy ? 'Connecting…' : 'Talk to Stella'}</DialogTitle>
          <DialogDescription id="stella-desc" className="mt-3 text-sm leading-relaxed text-muted">
            {live
              ? 'Stella is listening. Ask about projects, the stack, healthcare work or how to get in touch. Voice only: there is no live transcript.'
              : "I'm Stella, the AI portfolio guide. Ask me about Kuldeep's engineering experience, AI projects, technical capabilities, and work."}
          </DialogDescription>

          {status === 'failed' && (
            <p role="alert" className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {message}
            </p>
          )}
          {!ready && status !== 'failed' && (
            <p className="mt-4 text-sm text-muted">
              {unavailable ? 'The voice guide is not available right now. You can still email me.' : 'Loading the voice guide…'}
            </p>
          )}
          {unsupported && status !== 'failed' && <p className="mt-4 text-sm text-muted">{unsupported}</p>}
        </div>

        <div className="mt-6">
          {live || busy ? (
            <button
              type="button"
              onClick={endCall}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-500/90 font-mono text-sm font-semibold tracking-wider text-white hover:bg-red-500"
            >
              <PhoneOff size={18} aria-hidden /> {busy ? 'CANCEL' : 'END CALL'}
            </button>
          ) : (
            <button
              type="button"
              onClick={startCall}
              disabled={!ready || Boolean(unsupported)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-lime font-mono text-sm font-semibold tracking-wider text-bg hover:bg-[#d6ff80] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'failed' ? <RotateCcw size={18} aria-hidden /> : <Mic size={18} aria-hidden />}
              {status === 'failed' ? 'TRY AGAIN' : 'TALK TO STELLA'}
            </button>
          )}
          <DialogClose className="mt-3 w-full text-center font-mono text-xs text-muted hover:text-fg">Close panel</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
