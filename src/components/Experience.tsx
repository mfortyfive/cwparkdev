import { shortHash } from '../gitHash'
import type { Job } from '../types'
import { Section } from './Section'
import { Tags } from './Tags'

type ExperienceProps = Readonly<{
  jobs: Job[]
}>

// Work history drawn like `git log --graph --oneline`: one commit per role, newest at the
// top with HEAD on it, joined by the graph line down the left.
export function Experience({ jobs }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience">
      <ol className="list git-log">
        {jobs.map((job, index) => (
          <li key={`${job.company}-${job.period}`} className="item commit">
            <p className="commit-id" aria-hidden="true">
              <span className="commit-hash">{shortHash(`${job.company} ${job.role} ${job.period}`)}</span>
              {index === 0 && <span className="commit-ref"> (HEAD -&gt; main)</span>}
            </p>
            <div className="item-head">
              <h3>
                {job.role}{' '}
                <span className="muted">
                  <span className="sep" aria-hidden="true">
                    {'// '}
                  </span>
                  {job.company}
                </span>
              </h3>
              <span className="period">{job.period}</span>
            </div>
            <Tags label="Skills" items={job.skills} />
          </li>
        ))}
      </ol>
    </Section>
  )
}
