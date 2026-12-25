import type { DograhStatus } from './dograh'

export type StellaState = {
  ready: boolean
  status: DograhStatus
  message: string
}

let state: StellaState = { ready: false, status: 'idle', message: '' }
const listeners = new Set<() => void>()
let wired = false

const set = (patch: Partial<StellaState>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

export const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
export const getSnapshot = () => state

export const supportError = (): string | null => {
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return 'Voice needs a secure (https) page and microphone support.'
  if (typeof RTCPeerConnection === 'undefined') return 'This browser does not support voice calls. Try a recent Chrome, Edge, Safari or Firefox.'
  return null
}

/** Register the SDK callbacks exactly once. The SDK keeps a single slot per callback. */
function wire(w: NonNullable<Window['DograhWidget']>) {
  if (wired) return
  wired = true
  w.onReady(() => set({ ready: true }))
  w.onCallStart(() => set({ status: 'connecting', message: '' }))
  w.onStatusChange((status, _text, subtext) => {
    // Only the SDK can confirm a call: 'connected' comes from here and nowhere else.
    set({ status, message: status === 'failed' ? subtext || 'The connection failed.' : '' })
  })
  w.onCallEnd(() => set({ status: 'idle', message: '' }))
  w.onError((error) => set({ status: 'failed', message: error?.message || 'Something went wrong with the call.' }))
  if (w.getState().isInitialized) set({ ready: true })
  if (w.isChatMode()) set({ ready: false, status: 'failed', message: 'This voice guide is configured for text chat, which this panel does not support.' })
}

/** Connect to the SDK script already in index.html. Safe to call many times. */
export function connectSdk() {
  if (wired) return
  if (window.DograhWidget) return wire(window.DograhWidget)
  const script = document.getElementById('dograh-widget')
  script?.addEventListener('load', () => window.DograhWidget && wire(window.DograhWidget), { once: true })
  script?.addEventListener('error', () => set({ status: 'failed', message: 'The voice service could not be loaded.' }), { once: true })
  if (!script) set({ status: 'failed', message: 'The voice service is not available.' })
}

export const fail = (message: string) => set({ status: 'failed', message })
