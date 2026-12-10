import site from '../data/site.json'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About me</h2>
        <div className="row">
          <div className="col-lg-9">
            {/* Each string in "about" in site.json becomes one paragraph */}
            {site.about.map((paragraph, index) => (
              <p key={index} className="about-text">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
