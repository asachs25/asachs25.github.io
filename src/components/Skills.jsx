import site from '../data/site.json'

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Skills</h2>

        {/* One card per skill category from site.json */}
        <div className="row g-4">
          {site.skills.map((group) => (
            <div className="col-12 col-md-6 col-lg-4" key={group.category}>
              <div className="card skill-card h-100 p-4">
                <h3 className="h6 skill-category">{group.category}</h3>
                <ul className="tag-list">
                  {group.items.map((item) => (
                    <li key={item} className="tag">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications and spoken languages, shown separately */}
        <div className="row g-4 mt-1">
          <div className="col-12 col-md-6">
            <div className="card skill-card h-100 p-4">
              <h3 className="h6 skill-category">Certification</h3>
              <ul className="list-unstyled mb-0">
                {site.certifications.map((cert) => (
                  <li key={cert.name}>
                    {cert.name} <span className="text-muted-custom">· {cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <div className="card skill-card h-100 p-4">
              <h3 className="h6 skill-category">Languages</h3>
              <ul className="list-unstyled d-flex flex-wrap gap-4 mb-0">
                {site.languages.map((lang) => (
                  <li key={lang.language}>
                    {lang.language} <span className="text-muted-custom">· {lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
