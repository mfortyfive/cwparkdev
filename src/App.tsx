import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Extracurricular } from './components/Extracurricular'
import { MobileQr } from './components/MobileQr'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { StatusBar } from './components/StatusBar'
import { useAfterglow } from './afterglow'
import {
  about,
  certifications,
  education,
  experience,
  extracurricular,
  languages,
  linkedin,
  links,
  profile,
  otherSkills,
  projects,
} from './content'
import './App.css'

function App() {
  useAfterglow()

  return (
    <>
      <div className="page">
        <Hero profile={profile} links={links} />
        <main>
          <About paragraphs={about} />
          <Skills languages={languages} others={otherSkills} />
          <Experience jobs={experience} />
          <Projects projects={projects} />
          <Education schools={education} />
          <Certifications certifications={certifications} />
          <Contact linkedin={linkedin} links={links} />
          <Extracurricular hobbies={extracurricular} />
        </main>
        <MobileQr />
      </div>
      <StatusBar owner={profile.name} />
    </>
  )
}

export default App
