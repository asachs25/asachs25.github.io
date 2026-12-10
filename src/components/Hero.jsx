import site from '../data/site.json'

// BASE_URL is "/" (or "/repo-name/") — it makes image paths work on GitHub Pages.
const BASE = import.meta.env.BASE_URL

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Text: left on desktop, below the photo on mobile */}
          <div className="col-md-7 order-2 order-md-1">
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

          {/* Photo: right on desktop, on top on mobile. Remove "photo" from site.json to hide it. */}
          {site.photo && (
            <div className="col-md-5 order-1 order-md-2 text-center">
              <img
                src={`${BASE}${site.photo}`}
                alt={site.photoAlt}
                className="hero-photo fade-up"
                width="640"
                height="640"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
