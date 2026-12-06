import { useRef } from 'react'
import { AvailabilityPill, ChatButton } from './components/Actions'
import { MotionReel } from './components/MotionReel'
import { Seal } from './components/Seal'
import { Socials } from './components/Socials'
import { StackRow } from './components/StackRow'
import { WorkList } from './components/WorkList'
import { usePointerGlow } from './hooks/usePointerGlow'
import { motion, profile, work } from './content'

// One ordered cascade for the whole page, in milliseconds. Reading them in a
// single place is the only way to keep the rhythm even.
const WORK_STEP = 70
const delay = {
  avatar: 0,
  stack: 90,
  headline: 170,
  bio: 250,
  actions: 330,
  work: 410,
}
// Each block follows the last item of the one above, however many there are:
// the motion section's heading, description, then one step per film.
delay.motion = delay.work + work.length * WORK_STEP
delay.socials = delay.motion + (2 + motion.videos.length) * WORK_STEP
delay.seal = delay.socials + 80

const at = (ms) => ({ '--d': `${ms}ms` })

export default function App() {
  const sheet = useRef(null)
  usePointerGlow(sheet)

  return (
    <div className="flex min-h-dvh justify-center bg-page">
      <main
        ref={sheet}
        className="sheet flex min-h-dvh w-full max-w-[628px] flex-col bg-sheet px-6 pt-10 pb-[max(40px,env(safe-area-inset-bottom))] md:border-x md:border-rule md:px-[49px] md:pt-[50px] md:pb-[max(50px,env(safe-area-inset-bottom))]"
      >
        <header className="flex items-center justify-between gap-4">
          <div
            style={at(delay.avatar)}
            className="reveal size-[72px] shrink-0 overflow-hidden rounded-full ring-1 ring-black/[0.06] md:size-[94px]"
          >
            <img
              src="/avatar.jpg"
              alt={profile.name}
              width="440"
              height="440"
              className="size-full object-cover"
            />
          </div>

          <StackRow style={at(delay.stack)} />
        </header>

        <h1
          style={at(delay.headline)}
          className="reveal mt-8 max-w-[521px] font-serif text-[clamp(28px,6.6vw,40px)] leading-[1.3] tracking-[-0.01em] text-black md:mt-[39px]"
        >
          {profile.headline.map(({ text, keep }, index) =>
            keep ? (
              <span key={index} className="whitespace-nowrap">
                {text}
              </span>
            ) : (
              text
            ),
          )}
        </h1>

        <p
          style={at(delay.bio)}
          className="reveal mt-4 max-w-[521px] text-pretty text-[14px] italic leading-[1.6] tracking-[-0.02em] text-black/50 md:mt-[15px] md:text-[15px]"
        >
          {profile.bio}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-[30px]">
          <ChatButton style={at(delay.actions)} />
          {profile.available && <AvailabilityPill style={at(delay.actions + 60)} />}
        </div>

        <WorkList baseDelay={delay.work} step={WORK_STEP} />

        <MotionReel baseDelay={delay.motion} step={WORK_STEP} />

        <footer className="mt-auto flex items-end justify-between gap-6 pt-16">
          <Socials style={at(delay.socials)} />
          <Seal style={at(delay.seal)} />
        </footer>
      </main>
    </div>
  )
}
