import site from '../data/site.json'
import { EmailIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

// No contact form on purpose: a form needs a server. Links work everywhere for free.
export default function Contact() {
  const { intro, email, github, linkedin } = site.contact

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="lead col-lg-8">{intro}</p>

        <a href={`mailto:${email}`} className="btn btn-brand btn-lg mt-2 mb-4">
          <EmailIcon /> <span className="ms-2">{email}</span>
        </a>

        <ul className="list-unstyled d-flex gap-3">
          <li>
            <a
              href={github}
              className="btn icon-btn icon-btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon size={24} />
            </a>
          </li>
          <li>
            <a
              href={linkedin}
              className="btn icon-btn icon-btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon size={24} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
