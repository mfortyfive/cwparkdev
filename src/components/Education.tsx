import type { School } from '../content'
import { Section } from './Section'

type EducationProps = Readonly<{
  schools: School[]
}>

export function Education({ schools }: EducationProps) {
  return (
    <Section id="education" title="Education">
      <ol className="list">
        {schools.map((school) => (
          <li key={`${school.school}-${school.degree}`} className="item">
            <div className="item-head">
              <h3>
                {school.degree}{' '}
                <span className="muted">
                  <span className="sep" aria-hidden="true">
                    {'// '}
                  </span>
                  {school.school}
                </span>
              </h3>
              <span className="period">{school.period}</span>
            </div>
            {school.details && <p>{school.details}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}
