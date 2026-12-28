import { useState } from 'react'
import { games, type Game, type Shot } from '../data/content'
import Media from './Media'

function Gallery({ game, onOpen }: { game: Game; onOpen: (shot: Shot) => void }) {
  const [active, setActive] = useState(0)

  return (
    <>
      {game.gallery.length > 1 && (
        <div className="tabs" role="group" aria-label={`${game.title} arenas`}>
          {game.gallery.map((group, index) => (
            <button
              key={group.name}
              type="button"
              className="tab"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {group.name}
            </button>
          ))}
        </div>
      )}
      <div className="gallery">
        {game.gallery[active].shots.map((shot) => (
          <button key={shot.src} type="button" className="frame thumb" onClick={() => onOpen(shot)}>
            <img src={shot.thumb ?? shot.src} alt={shot.alt} loading="lazy" />
          </button>
        ))}
      </div>
    </>
  )
}

export default function Games({ onOpen }: { onOpen: (shot: Shot) => void }) {
  return (
    <section id="games" className="section">
      <div className="container">
        <h2>Games</h2>
        {games.map((game) => (
          <article key={game.title} className="game">
            <div className="frame frame-wide">
              <Media image={game.image} video={game.video} alt={`${game.title} gameplay`} controls />
            </div>

            <Gallery game={game} onOpen={onOpen} />

            <div className="game-info">
              <div>
                <p className="eyebrow">
                  {game.genre} · {game.status}
                </p>
                <h3>{game.title}</h3>
                {game.tagline && <p className="tagline">{game.tagline}</p>}
                <p className="muted">{game.description}</p>
                {game.about && <p className="muted game-about">{game.about}</p>}
                {game.tech && <p className="muted game-about">{game.tech}</p>}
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
