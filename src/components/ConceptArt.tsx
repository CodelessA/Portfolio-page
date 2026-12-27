import { conceptArt, type Shot } from '../data/content'

export default function ConceptArt({ onOpen }: { onOpen: (shot: Shot) => void }) {
  return (
    <section id="art" className="section">
      <div className="container">
        <h2>Concept art</h2>
        <p className="section-intro muted">Designs used while building the game worlds.</p>
        <div className="art-grid">
          {conceptArt.map((shot) => (
            <button key={shot.src} type="button" className="frame thumb" onClick={() => onOpen(shot)}>
              <img src={shot.src} alt={shot.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
