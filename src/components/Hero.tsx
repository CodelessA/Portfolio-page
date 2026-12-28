import { hero, profile } from '../data/content'
import Media from './Media'

export default function Hero() {
  return (
    <section className="hero" data-stop>
      <div className="hero-media">
        <Media image={hero.image} video={hero.video} alt="" eager />
      </div>
      <div className="container hero-content">
        <p className="eyebrow">
          {profile.name} · {profile.role}
        </p>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a href="#games" className="button button-primary">
            View games
          </a>
          <a href="#contact" className="button">
            Contact
          </a>
        </div>
      </div>
    </section>
  )
}
