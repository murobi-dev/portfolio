import { work } from '../content'

/** A small north-east arrow that marks the name as an outbound link. */
function OutArrow() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" className="work-arrow size-2">
      <path
        d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function WorkList({ baseDelay = 0, step = 70 }) {
  return (
    <ul className="mt-11 space-y-6 md:mt-16">
      {work.map(({ id, name, href, period, summary }, index) => (
        <li
          key={id}
          className="work-item reveal"
          style={{ '--d': `${baseDelay + index * step}ms` }}
        >
          <h2 className="text-[13px] font-medium leading-[1.5] tracking-[-0.02em]">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="work-link inline-flex items-center gap-1 font-semibold text-ink"
            >
              {name}
              <OutArrow />
            </a>{' '}
            <span className="text-ink/50">- ({period})</span>
          </h2>
          {/* 480px is the measure the copy was set to: two lines per entry, with
              a couple of pixels of slack so a font-metric shift cannot reflow it. */}
          <p className="work-summary mt-3 max-w-[480px] text-[13px] font-medium leading-[1.6] tracking-[-0.02em]">
            {summary}
          </p>
        </li>
      ))}
    </ul>
  )
}
