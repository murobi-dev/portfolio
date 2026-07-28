import { stack } from '../content'
import { stackIcons } from '../icons'

export function StackRow({ style }) {
  return (
    <ul
      style={style}
      // The negative right margin pulls the last glyph's optical edge onto the
      // sheet's right margin — the 44px hit areas carry their own padding.
      className="reveal flex items-center gap-1 sm:gap-[15px] md:-mr-2.5"
    >
      {stack.map(({ id, label, href }) => {
        const Icon = stackIcons[id]
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="stack-link size-9 sm:size-11"
            >
              <Icon />
              <span className="stack-tip">{label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
