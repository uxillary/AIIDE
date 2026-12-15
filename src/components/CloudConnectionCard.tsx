import { useRef } from 'react'
import type { ProviderStatus } from '../types/ai'

export function CloudConnectionCard({ status, busy, onConfigure }: { status: ProviderStatus | null; busy: boolean; onConfigure: (key: string | null) => Promise<void> }) {
  const keyInput = useRef<HTMLInputElement>(null)
  const connected = status?.state === 'connected'

  return <details className="cloud-connection-card" open={!connected}>
    <summary><span aria-hidden="true">☁</span><strong>OpenRouter</strong><span className="cloud-connection-badge">{connected ? 'Connected' : 'Connect your account'}</span></summary>
    <div className="cloud-route" aria-label="Your project connects through OpenRouter to your selected model">
      <span><span aria-hidden="true">▣</span>Your project</span><span aria-hidden="true">→</span><span><span aria-hidden="true">☁</span>OpenRouter</span><span aria-hidden="true">→</span><span><span aria-hidden="true">✦</span>Your model</span>
    </div>
    <p>Prompts, conversation history and inspected project content go to OpenRouter and the selected model provider. Model charges may apply.</p>
    <form className="cloud-key-form" onSubmit={event => {
      event.preventDefault()
      const key = keyInput.current?.value ?? ''
      if (!key.trim() || busy) return
      if (keyInput.current) keyInput.current.value = ''
      void onConfigure(key)
    }}>
      <label htmlFor="openrouter-session-key">Your OpenRouter API key</label>
      <div><input ref={keyInput} id="openrouter-session-key" type="password" autoComplete="off" spellCheck={false} maxLength={4096} placeholder="Paste your API key" required disabled={busy} aria-describedby="cloud-key-lifetime" /><button className="primary-button" disabled={busy}>{busy ? 'Checking…' : 'Connect'}</button></div>
      <small id="cloud-key-lifetime">Kept in memory until AIIDE closes. Connecting checks your key and loads models; it does not send a prompt.</small>
    </form>
    {status?.error && <p className="cloud-connection-message" role="status">{status.error.message}</p>}
    <details className="cloud-key-options"><summary>Session key options</summary><p>Clearing the session key restores any key configured in your launch environment.</p><button className="small-button" disabled={busy} onClick={() => { if (keyInput.current) keyInput.current.value = ''; void onConfigure(null) }}>Clear session key</button></details>
  </details>
}
