import { landingCopy, projectCards } from '../data/content.js'
import Globe from '../components/Globe/Globe.jsx'
import ProjectCard from '../components/ProjectCard/ProjectCard.jsx'
import portrait from '../assets/portrait.jpg'
import './Landing.css'

function Landing({ layout }) {
  if (layout === 'mobile') {
    return (
      <div id="top" className="landing landing--mobile">
        <section className="hero hero--mobile" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="hero__headline">{landingCopy.heroHeadline}</h1>
          <Globe layout="mobile" />
          <p className="hero__experience">
            {landingCopy.experienceHeadline.map((line) => <span key={line}>{line}</span>)}
          </p>
        </section>
        <section className="bio bio--mobile" aria-label="Biography summary">
          <ul>
            {landingCopy.bio.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="bio__portrait" href="#about" aria-label="Learn about Claire">
            <img src={portrait} alt="Claire Li" />
          </a>
        </section>
        <section id="projects" className="projects projects--mobile" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="sr-only">Projects</h2>
          {projectCards.map((project) => (
            <ProjectCard key={project.title} project={project} layout="mobile" />
          ))}
        </section>
      </div>
    )
  }

  return (
    <div id="top" className="landing landing--desktop">
      <section className="hero hero--desktop" aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="hero__headline">{landingCopy.heroHeadline}</h1>
        <div className="hero__globe">
          <Globe layout="desktop" />
        </div>
        <p className="hero__experience">
          {landingCopy.experienceHeadline.map((line) => <span key={line}>{line}</span>)}
        </p>
      </section>
      <section className="bio bio--desktop" aria-label="Biography summary">
        <ul>
          {landingCopy.bio.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <a className="bio__portrait" href="#about" aria-label="Learn about Claire">
          <img src={portrait} alt="Claire Li" />
        </a>
      </section>
      <section id="projects" className="projects projects--desktop" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="sr-only">Projects</h2>
        {projectCards.map((project) => (
          <ProjectCard key={project.title} project={project} layout="desktop" />
        ))}
      </section>
    </div>
  )
}

export default Landing
