import { ExternalIcon, GitHubIcon } from './Icons.jsx'

// BASE_URL is "/" (or "/repo-name/") — it makes image paths work on GitHub Pages.
const BASE = import.meta.env.BASE_URL

export default function ProjectCard({ project }) {
  const { title, subtitle, image, imageAlt, description, myRole, highlights, tags, links } = project

  return (
    <article className="card project-card h-100">
      <div className="row g-0 h-100">
        <div className="col-md-5">
          <img
            src={`${BASE}${image}`}
            alt={imageAlt}
            className="project-image"
            loading="lazy"
            width="800"
            height="500"
          />
        </div>

        <div className="col-md-7">
          <div className="card-body p-4 d-flex flex-column h-100">
            <h3 className="h4 mb-1">{title}</h3>
            {subtitle && <p className="text-muted-custom small mb-3">{subtitle}</p>}

            <p>{description}</p>

            {myRole && (
              <p className="project-role">
                <strong>My part:</strong> {myRole}
              </p>
            )}

            {highlights?.length > 0 && (
              <ul className="small mb-3">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <ul className="tag-list mb-4" aria-label={`Technologies used in ${title}`}>
              {tags.map((tag) => (
                <li key={tag} className="tag">{tag}</li>
              ))}
            </ul>

            <div className="d-flex flex-wrap gap-2 mt-auto">
              {links.code && (
                <a
                  href={links.code}
                  className="btn btn-outline-brand btn-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} source code on GitHub (opens in a new tab)`}
                >
                  <GitHubIcon size={16} /> <span className="ms-1">Code</span>
                </a>
              )}
              {links.demo && (
                <a
                  href={links.demo}
                  className="btn btn-brand btn-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live demo (opens in a new tab)`}
                >
                  <span className="me-1">Live demo</span> <ExternalIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
