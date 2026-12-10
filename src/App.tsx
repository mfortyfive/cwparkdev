import { about, experience, links, profile, projects } from './content'
import './App.css'

function isExternal(href: string) {
  return href.startsWith('http')
}

const year = new Date().getFullYear()

function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">
          {profile.role} · {profile.location}
        </p>
        <h1>
          {profile.name}
          <span className="cursor" aria-hidden="true" />
        </h1>
        <p className="intro">{profile.intro}</p>
        <nav className="links" aria-label="Profiles">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(isExternal(link.href) && { target: '_blank', rel: 'noreferrer' })}
            >
              {link.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <div className="prose">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <ol className="list">
            {experience.map((job) => (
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
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <ul className="list">
            {projects.map((project) => (
              <li key={project.name} className="item">
                <h3>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name} <span aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p>{project.description}</p>
                <ul className="tags" aria-label="Technologies">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <p>
            The best way to reach me is by email at{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </section>
      </main>

      <footer>
        © {year} {profile.name}
      </footer>
    </div>
  )
}

export default App
