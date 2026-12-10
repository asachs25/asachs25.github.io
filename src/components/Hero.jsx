import site from '../data/site.json'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content fade-up">
          <p className="eyebrow">Hi, I'm</p>
          <h1 className="display-4 fw-bold mb-2">{site.name}</h1>
          <p className="hero-tagline">{site.tagline}</p>
          <p className="lead hero-intro">{site.heroIntro}</p>
          <p className="text-muted-custom mb-4">📍 {site.location}</p>

          <div className="d-flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-brand btn-lg">See my work</a>
            <a href="#contact" className="btn btn-outline-brand btn-lg">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  )
}
