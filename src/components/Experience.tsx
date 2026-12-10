import type { Job } from '../content'
import { Section } from './Section'

type ExperienceProps = Readonly<{
  jobs: Job[]
}>

export function Experience({ jobs }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience">
      <ol className="list">
        {jobs.map((job) => (
          <li key={`${job.company}-${job.period}`} className="item">
            <div className="item-head">
              <h3>
                {job.role} <span className="muted">· {job.company}</span>
              </h3>
              <span className="period">{job.period}</span>
            </div>
            <p>{job.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
