import { socials } from '../content'
import { socialIcons } from '../icons'

export function Socials({ style }) {
  return (
    <ul style={style} className="reveal flex items-center gap-5">
      {socials.map(({ id, label, href }) => {
        const Icon = socialIcons[id]
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="social-link block"
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
