import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { contactHref, profile } from '../content'

/** Grows a light circle from the exact point that was pressed. */
function spawnRipple(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const host = event.currentTarget
  const box = host.getBoundingClientRect()
  const size = Math.max(box.width, box.height) * 1.1

  const wave = document.createElement('span')
  wave.className = 'ripple'
  wave.style.width = `${size}px`
  wave.style.height = `${size}px`
  wave.style.left = `${event.clientX - box.left - size / 2}px`
  wave.style.top = `${event.clientY - box.top - size / 2}px`
  wave.addEventListener('animationend', () => wave.remove())

  host.append(wave)
}

export function ChatButton({ style }) {
  return (
    <a
      href={contactHref}
      onPointerDown={spawnRipple}
      style={style}
      className="reveal btn-chat inline-flex items-center justify-center rounded-[5px] px-5 py-[13px] text-base leading-5 tracking-[-0.02em] text-white"
    >
      <span className="relative z-10">Chat with me</span>
    </a>
  )
}

/**
 * The async Clipboard API needs a secure context and transient user activation,
 * neither of which is guaranteed. The legacy path covers the rest; if both fail
 * the caller shows the address instead of claiming a copy that never happened.
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fall through.
  }

  try {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0'
    document.body.append(field)
    field.select()
    const done = document.execCommand('copy')
    field.remove()
    return done
  } catch {
    return false
  }
}

export function AvailabilityPill({ style }) {
  // 'idle' | 'copied' | 'shown' — 'shown' is the fallback that just reveals the
  // address so it can still be read off the page.
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  const copied = state === 'copied'

  // The three labels sit in one grid cell. Left to itself that cell would hold
  // the widest of them, so a short message like "Email copied" would leave a
  // gap of dead pill beside it. Measuring each label lets the cell — and with
  // it the pill — animate down to exactly the label on show.
  const cell = useRef(null)
  const [widths, setWidths] = useState(null)

  useLayoutEffect(() => {
    let live = true

    function measure() {
      if (!live || !cell.current) return
      const measured = {}
      for (const label of cell.current.children) {
        measured[label.dataset.state] = label.getBoundingClientRect().width
      }
      setWidths(measured)
    }

    measure()
    // The first pass can land before Inter arrives, which would freeze the pill
    // at fallback-font widths. Measure again once the real face is in.
    document.fonts?.ready.then(measure)

    return () => {
      live = false
    }
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail(event) {
    spawnRipple(event)
    const done = await copyToClipboard(profile.email)
    setState(done ? 'copied' : 'shown')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), done ? 2000 : 5000)
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        data-copied={copied ? 'true' : undefined}
        title={`Copy ${profile.email}`}
        aria-label={`Available for work. Copy email address ${profile.email}`}
        style={style}
        className="reveal btn-pill inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full px-5 py-2.5 text-sm leading-[17px] tracking-[-0.02em] text-ink"
      >
        {/* The live dot retracts and a tick takes its place. The box stays exactly
            dot-sized so the idle pill keeps the metrics it was drawn with — the
            larger tick is taken out of flow and simply overhangs it. */}
        <span className="relative z-10 size-1.5 shrink-0">
          <span
            className={`live-dot transition-all duration-300 ${
              copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
            }`}
          />
          <svg
            viewBox="0 0 10 10"
            aria-hidden="true"
            className={`absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          >
            <path
              d="M1.4 5.2 3.8 7.6 8.6 2.4"
              fill="none"
              stroke="var(--color-live)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        {/* All three labels stay mounted and stacked, so each one's width is
            known and the cell can be animated to the active one. */}
        <span
          ref={cell}
          style={{ width: widths?.[state] }}
          className="pill-label relative z-10 grid justify-items-start overflow-hidden text-left"
        >
          <span
            data-state="idle"
            className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ${
              state === 'idle' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            Available for work
          </span>
          <span
            data-state="copied"
            className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ${
              copied ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            Email copied
          </span>
          <span
            data-state="shown"
            className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-300 ${
              state === 'shown' ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            {profile.email}
          </span>
        </span>
      </button>

      {/* The pill's own label has to stay put for anyone navigating by keyboard,
          so the outcome is announced from a separate status region. */}
      <span role="status" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
        {state === 'shown' ? `Could not copy. Email address: ${profile.email}` : ''}
      </span>
    </>
  )
}
