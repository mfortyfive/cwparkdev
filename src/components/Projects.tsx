import type { Project } from '../content'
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
          <li key={project.name} className="item">
            <h3>
              <a href={project.href} target="_blank" rel="noreferrer">
                {project.name} <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>{project.description}</p>
            <Tags label="Technologies" items={project.tech} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
