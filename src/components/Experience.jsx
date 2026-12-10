import site from '../data/site.json'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>

        {/* Work history, as a simple timeline */}
        <ol className="timeline list-unstyled">
          {site.experience.map((job) => (
            <li className="timeline-item" key={job.organization}>
              <h3 className="h5 mb-1">{job.organization}</h3>
              <p className="text-muted-custom small mb-2">{job.location}</p>

              {job.roles.map((role) => (
                <p className="mb-1" key={role.title}>
                  <strong>{role.title}</strong>{' '}
                  <span className="text-muted-custom">· {role.dates}</span>
                </p>
              ))}

              <ul className="mt-2">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* Education */}
        <h3 className="h4 mt-5 mb-3">Education</h3>
        <div className="row g-4">
          {site.education.map((edu) => (
            <div className="col-12 col-md-6" key={edu.school}>
              <div className="card skill-card h-100 p-4">
                <h4 className="h6 mb-1">{edu.program}</h4>
                <p className="mb-1">{edu.school}</p>
                <p className="text-muted-custom small mb-2">
                  {edu.location} · {edu.dates}
                </p>
                <p className="small mb-0">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>

        {/* What carries over from earlier work */}
        <h3 className="h4 mt-5 mb-3">What carries over into data work</h3>
        <div className="row g-4">
          {site.transferable.map((point) => (
            <div className="col-12 col-md-6" key={point.title}>
              <div className="card skill-card h-100 p-4">
                <h4 className="h6 skill-category">{point.title}</h4>
                <p className="small mb-0">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
