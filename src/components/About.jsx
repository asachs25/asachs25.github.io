import site from '../data/site.json'

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <h2 className="section-title">About me</h2>
        <div className="row g-5">
          {/* Each string in "about" in site.json becomes one paragraph */}
          <div className="col-lg-7">
            {site.about.map((paragraph, index) => (
              <p key={index} className="about-text">{paragraph}</p>
            ))}
          </div>

          {/* Quick facts from "atAGlance" in site.json */}
          <div className="col-lg-5">
            <div className="card skill-card p-4">
              <h3 className="h6 skill-category">At a glance</h3>
              <dl className="glance">
                {site.atAGlance.map((fact) => (
                  <div className="glance-row" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
