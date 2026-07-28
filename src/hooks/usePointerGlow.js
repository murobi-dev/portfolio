import { useEffect } from 'react'

/**
 * Tracks the pointer across the sheet and feeds its position to the `--mx/--my`
 * custom properties the `.sheet::before` sheen reads.
 *
 * Skipped entirely for coarse pointers (there is no hover to follow) and for
 * anyone who asked for reduced motion.
 */
export function usePointerGlow(ref) {
  useEffect(() => {
    const sheet = ref.current
    if (!sheet) return

    const fine = window.matchMedia('(pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || calm.matches) return

    let frame = 0

    function track(event) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = sheet.getBoundingClientRect()
        sheet.style.setProperty('--mx', `${event.clientX - box.left}px`)
        sheet.style.setProperty('--my', `${event.clientY - box.top}px`)
        sheet.dataset.glow = 'on'
      })
    }

    function release() {
      cancelAnimationFrame(frame)
      sheet.dataset.glow = 'off'
    }

    sheet.addEventListener('pointermove', track, { passive: true })
    sheet.addEventListener('pointerleave', release)

    return () => {
      cancelAnimationFrame(frame)
      sheet.removeEventListener('pointermove', track)
      sheet.removeEventListener('pointerleave', release)
    }
  }, [ref])
}
