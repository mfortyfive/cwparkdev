import type { SimpleIcon } from 'simple-icons'
import type { Devicon } from '../devicon'

type LogoProps = Readonly<{
  className: string
  icon?: SimpleIcon
  devicon?: Devicon
}>

// Draws a brand logo in the current text color, from Simple Icons (24×24) or Devicon.
// Decorative: the surrounding element carries the accessible name.
export function Logo({ className, icon, devicon }: LogoProps) {
  if (icon) {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    )
  }
  if (devicon) {
    return (
      <svg className={className} viewBox={devicon.viewBox} aria-hidden="true">
        {devicon.paths.map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>
    )
  }
  return null
}
