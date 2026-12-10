import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { StatusBar } from './components/StatusBar'
import { about, education, experience, links, profile, projects } from './content'
import './App.css'

function App() {
  return (
    <>
      <div className="page">
        <Hero profile={profile} links={links} />
        <main>
          <About paragraphs={about} />
          <Experience jobs={experience} />
          <Education schools={education} />
          <Projects projects={projects} />
          <Contact email={profile.email} />
        </main>
      </div>
      <StatusBar owner={profile.name} />
    </>
  )
}

export default App
