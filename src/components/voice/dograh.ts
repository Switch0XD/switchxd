// Shape of the parts of window.DograhWidget (widget v1.1.0) that Stella uses.
// Callback setters hold ONE function each: registering again replaces it, it does not stack.
export type DograhStatus = 'idle' | 'connecting' | 'connected' | 'failed'

export interface DograhWidgetApi {
  start: () => Promise<void>
  end: () => Promise<void>
  setContext: (context: Record<string, unknown>) => Record<string, unknown>
  isChatMode: () => boolean
  getState: () => { isInitialized: boolean }
  onReady: (cb: () => void) => void
  onCallStart: (cb: () => void) => void
  onCallEnd: (cb: () => void) => void
  onError: (cb: (error: Error) => void) => void
  onStatusChange: (cb: (status: DograhStatus, text?: string, subtext?: string) => void) => void
}

declare global {
  interface Window {
    DograhWidget?: DograhWidgetApi
  }
}
