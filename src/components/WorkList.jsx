import { work } from '../content'

export function WorkList({ baseDelay = 0, step = 70 }) {
  return (
    <ul className="mt-11 space-y-6 md:mt-16">
      {work.map(({ id, name, period, summary }, index) => (
        <li
          key={id}
          className="work-item reveal"
          style={{ '--d': `${baseDelay + index * step}ms` }}
        >
          <h2 className="text-[13px] font-medium leading-[1.5] tracking-[-0.02em]">
            <span className="font-semibold text-ink">{name}</span>{' '}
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
