import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section section-screen" data-stop>
      <div className="container split">
        <h2>About</h2>
        <div>
          {about.paragraphs.map((text) => (
            <p key={text} className="about-text">
              {text}
            </p>
          ))}
          <ul className="skills">
            {about.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
