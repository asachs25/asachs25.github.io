import site from '../data/site.json'
import { EmailIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx'

// No contact form on purpose: a form needs a server. Links work everywhere for free.
export default function Contact() {
  const { intro, email, github, linkedin } = site.contact

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="contact-block text-center">
          <h2 className="section-title text-center">Contact</h2>
          <p className="lead mb-4">{intro}</p>

          <div className="d-flex flex-wrap justify-content-center align-items-center gap-3">
            <a href={`mailto:${email}`} className="btn btn-brand btn-lg">
              <EmailIcon /> <span className="ms-2">{email}</span>
            </a>
            <a
              href={github}
              className="btn icon-btn icon-btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon size={24} />
            </a>
            <a
              href={linkedin}
              className="btn icon-btn icon-btn-lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
