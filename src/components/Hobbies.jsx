import site from '../data/site.json'

// "Beyond work": the hobbies listed in site.json, shown as compact pills.
export default function Hobbies() {
  return (
    <section id="hobbies" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Beyond work</h2>
        <p className="mb-4">{site.hobbiesIntro}</p>

        <ul className="hobby-list">
          {site.hobbies.map((hobby) => (
            <li className="hobby-tile" key={hobby.name}>
              {/* The emoji is decoration; the name is what screen readers read */}
              <span className="hobby-emoji" aria-hidden="true">{hobby.emoji}</span>
              <span className="hobby-name">{hobby.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
