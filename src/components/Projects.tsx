import type { Project } from '../types'
import { Section } from './Section'
import { Tags } from './Tags'

type ProjectsProps = Readonly<{
  projects: Project[]
}>

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" title="Projects">
      <ul className="list">
        {projects.map((project) => (
          <li key={project.name} className="item project">
            {project.thumbnail && (
              <a
                className="project-thumb"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={project.thumbnail} alt="" width={640} height={400} loading="lazy" />
              </a>
            )}
            <div className="project-body">
              <h3>
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.name} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p>{project.description}</p>
              <Tags label="Technologies" items={project.tech} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
