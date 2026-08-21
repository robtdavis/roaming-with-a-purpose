const projects = [
  { eyebrow: "Salesforce · Apex · LWC", title: "OOPS Data Masking", description: "A safety-first Salesforce application for configuring, previewing, and executing governed data-masking runs.", status: "Featured project" },
  { eyebrow: "Salesforce · LWC · Learning", title: "TrailForge", description: "A Salesforce-based learning application that delivers an interactive quiz experience for focused certification practice.", status: "View project", href: "/work/trailforge" },
  { eyebrow: "Lightning Web Components", title: "Password Generator", description: "A configurable password generator with character rules, strength feedback, refresh, and one-click copy.", status: "Demo coming soon" },
  { eyebrow: "LWC · Data Experience", title: "Interactive Data Table", description: "A polished data-table experience designed to make Salesforce records easier to review and act upon.", status: "Demo coming soon" },
  { eyebrow: "JavaScript · Just for fun", title: "Space Invaders", description: "A browser-based arcade project—because even an architect should occasionally defend Earth from pixels.", status: "Demo coming soon" },
];

const principles = [
  "Design for the whole system, not just the ticket",
  "Translate business goals into durable architecture",
  "Keep security, data, and operations in the room",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#approach">Approach</a><a className="nav-cta" href="#contact">Contact</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">Salesforce Solution Architect</p>
          <h1>I turn complex business problems into Salesforce solutions that <em>actually hold together.</em></h1>
          <p className="hero-intro">I’m Robert Davis—a hands-on architect who connects people, process, data, security, and technology. I’ve spent more than 15 years helping teams move from “we need Salesforce to…” to a solution they can confidently run and evolve.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work</a>
            <a className="button button-secondary" href="/Robert-Davis-Resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
            <a className="button button-secondary" href="https://github.com/robtdavis" target="_blank" rel="noreferrer">Visit GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <aside className="architect-card" aria-label="Robert's architecture focus">
          <div className="card-topline"><span>Architecture notes</span><span>01 / 05</span></div>
          <div className="monogram" aria-hidden="true">RD</div>
          <p className="card-label">My operating model</p>
          <ol>
            <li><span>01</span> Process</li><li><span>02</span> Data</li><li><span>03</span> Security</li><li><span>04</span> Integration</li><li><span>05</span> Reporting</li>
          </ol>
        </aside>
      </section>

      <section className="project-section" id="work">
        <div className="section-heading">
          <div><p className="kicker">Selected work</p><h2>Built to solve something real.</h2></div>
          <p>Tools, experiments, and case studies that show how I think—not just which buttons I can push.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${index === 0 ? "featured" : ""}`} key={project.title}>
              <div className="project-number">0{index + 1}</div><p className="project-eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3><p>{project.description}</p>
              {project.href ? <a className="project-status project-action" href={project.href}>{project.status} <span aria-hidden="true">→</span></a> : <span className="project-status">{project.status}</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div><p className="kicker kicker-light">How I work</p><h2>System vision, with sleeves rolled up.</h2></div>
        <div className="principles">{principles.map((principle, index) => <div className="principle" key={principle}><span>0{index + 1}</span><p>{principle}</p></div>)}</div>
      </section>

      <section className="contact" id="contact">
        <p className="kicker">Let’s build the right thing</p><h2>Have a complicated Salesforce problem?</h2>
        <p>I’m open to Salesforce architecture and technical leadership opportunities where practical judgment matters as much as platform knowledge.</p>
        <a className="button button-primary" href="https://github.com/robtdavis" target="_blank" rel="noreferrer">Connect through GitHub <span aria-hidden="true">↗</span></a>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
