import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="section section-screen" data-stop>
      <div className="container split">
        <div>
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p className="muted">{profile.location}</p>
          <div className="links">
            {profile.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <form className="form" action={profile.formAction} method="POST">
          <label>
            Name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label className="form-full">
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit" className="button button-primary">
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}
