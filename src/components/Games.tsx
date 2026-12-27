import { games, type Shot } from '../data/content'
import Media from './Media'

export default function Games({ onOpen }: { onOpen: (shot: Shot) => void }) {
  return (
    <section id="games" className="section">
      <div className="container">
        <h2>Games</h2>
        {games.map((game) => (
          <article key={game.title} className="game">
            <div className="frame frame-wide">
              <Media image={game.image} video={game.video} alt={`${game.title} cover`} />
            </div>

            <div className="gallery">
              {game.gallery.map((shot) => (
                <button
                  key={shot.src}
                  type="button"
                  className="frame thumb"
                  onClick={() => onOpen(shot)}
                >
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                </button>
              ))}
            </div>

            <div className="game-info">
              <div>
                <p className="eyebrow">
                  {game.genre} · {game.status}
                </p>
                <h3>{game.title}</h3>
                <p className="muted">{game.description}</p>
              </div>
              <dl className="details">
                {game.details.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
