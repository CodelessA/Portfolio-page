import { ArrowUpRight } from 'lucide-react'
import { webProjects } from '../data/content'

export default function WebProjects() {
  return (
    <section id="web" className="section section-screen" data-stop>
      <div className="container">
        <h2>Web projects</h2>
        <div className="web-grid">
          {webProjects.map((project) => (
            <article key={project.title}>
              <a href={project.demo} className="frame web-image" target="_blank" rel="noreferrer">
                <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
              </a>
              <h3>{project.title}</h3>
              <p className="muted">{project.description}</p>
              <div className="links">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={16} />
                </a>
                <a href={project.code} target="_blank" rel="noreferrer">
                  Code <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
