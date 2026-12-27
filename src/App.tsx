import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Games from './components/Games'
import ConceptArt from './components/ConceptArt'
import WebProjects from './components/WebProjects'
import About from './components/About'
import Contact from './components/Contact'
import Lightbox from './components/Lightbox'
import { profile, type Shot } from './data/content'

export default function App() {
  const [shot, setShot] = useState<Shot | null>(null)

  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Games onOpen={setShot} />
        <ConceptArt onOpen={setShot} />
        <WebProjects />
        <About />
        <Contact />
      </main>
      <footer className="container footer muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
      <Lightbox shot={shot} onClose={() => setShot(null)} />
    </div>
  )
}
