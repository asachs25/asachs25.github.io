import site from '../data/site.json'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="small mb-0">
          © {new Date().getFullYear()} {site.name}. Built with React, Vite and Bootstrap.
        </p>
      </div>
    </footer>
  )
}
