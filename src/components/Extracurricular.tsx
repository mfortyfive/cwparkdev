import type { Hobby } from '../types'
import { Section } from './Section'

type ExtracurricularProps = Readonly<{
  hobbies: Hobby[]
}>

// Hobbies and interests as icon tiles, styled like the Skills language tiles.
export function Extracurricular({ hobbies }: ExtracurricularProps) {
  return (
    <Section id="extracurricular" title="Extracurricular">
      <ul className="skill-grid" aria-label="Hobbies and interests">
        {hobbies.map((hobby) => (
          <li key={hobby.name} className="skill">
            <svg className="skill-logo" viewBox={hobby.icon.viewBox} aria-hidden="true">
              {hobby.icon.paths.map((d) => (
                <path key={d} d={d} />
              ))}
              {hobby.icon.strokes?.map((d) => (
                <path
                  key={d}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={hobby.icon.strokeWidth ?? 2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            {hobby.name}
          </li>
        ))}
      </ul>
    </Section>
  )
}
