import { useEffect, useRef, useState } from 'react'
import { motion } from '../content'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function SoundIcon({ on }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
      <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z" fill="currentColor" />
      {on ? (
        <path
          d="M10.6 5.6a3.4 3.4 0 0 1 0 4.8M12.4 3.9a5.8 5.8 0 0 1 0 8.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="m10.5 6.2 3.6 3.6m0-3.6-3.6 3.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
      <path
        d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Film({ film, audible, onToggleSound, style }) {
  const video = useRef(null)

  // Muted films play only while at least half of them is on screen, so the
  // page never decodes video nobody is looking at. With reduced motion asked
  // for, nothing starts on its own: the poster holds until a click.
  useEffect(() => {
    const el = video.current
    if (!el || reducedMotion()) return

    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.5 },
    )
    watcher.observe(el)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el) return
    el.muted = !audible
    // Turning sound on is a request to watch it: start from the top.
    if (audible) {
      el.currentTime = 0
      el.play().catch(() => {})
    }
  }, [audible])

  function expand() {
    const el = video.current
    if (!el) return
    onToggleSound(true)
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {})
    // iOS Safari only lets the video element itself go fullscreen.
    else if (el.webkitEnterFullscreen) el.webkitEnterFullscreen()
  }

  return (
    <li style={style} className="reveal">
      <figure>
        <div className="film-frame relative aspect-video overflow-hidden rounded-[10px] bg-black">
          <video
            ref={video}
            src={film.src}
            poster={film.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={film.title}
            onClick={() => onToggleSound(!audible)}
            className="film-video size-full cursor-pointer object-cover"
          />
          <div className="absolute right-2 bottom-2 flex gap-1.5">
            <button
              type="button"
              onClick={() => onToggleSound(!audible)}
              aria-label={audible ? `Mute ${film.title}` : `Play ${film.title} with sound`}
              aria-pressed={audible}
              className="film-control"
            >
              <SoundIcon on={audible} />
            </button>
            <button
              type="button"
              onClick={expand}
              aria-label={`Watch ${film.title} full screen`}
              className="film-control"
            >
              <ExpandIcon />
            </button>
          </div>
        </div>
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 text-[13px] font-medium leading-[1.5] tracking-[-0.02em]">
          <span className="text-ink/50">{film.title}</span>
          <span className="text-ink/50 tabular-nums">{film.duration}</span>
        </figcaption>
      </figure>
    </li>
  )
}

export function MotionReel({ baseDelay = 0, step = 70 }) {
  // Only one film may have sound at a time; turning one up mutes the other.
  const [audible, setAudible] = useState(null)
  const at = (ms) => ({ '--d': `${ms}ms` })

  return (
    <section aria-labelledby="motion-title" className="mt-14 md:mt-16">
      <h2
        id="motion-title"
        style={at(baseDelay)}
        className="reveal font-serif text-[24px] leading-[1.2] tracking-[-0.01em] text-black"
      >
        {motion.title}
      </h2>
      <p
        style={at(baseDelay + step)}
        className="reveal mt-2 max-w-[480px] text-[13px] font-medium leading-[1.6] tracking-[-0.02em] text-ink/50"
      >
        {motion.description}
      </p>
      <ul className="mt-6 grid gap-x-4 gap-y-6 sm:grid-cols-2">
        {motion.videos.map((film, index) => (
          <Film
            key={film.id}
            film={film}
            audible={audible === film.id}
            onToggleSound={(on) => setAudible(on ? film.id : null)}
            style={at(baseDelay + step * (2 + index))}
          />
        ))}
      </ul>
    </section>
  )
}
