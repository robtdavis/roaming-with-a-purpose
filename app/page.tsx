const projects = [
  { eyebrow: "Salesforce · Apex · LWC · Unlocked Package", title: "Communication Center", description: "Keep users informed with scheduled announcements and a searchable FAQ. Administrators manage content directly in Salesforce records.", status: "Featured Project", href: "/work/communication-center" },
  { eyebrow: "Salesforce · Apex · LWC · Unlocked Package", title: "Org Monitoring", description: "Track organization limits, schedule historical snapshots, receive consolidated threshold alerts, and manage retention from one Salesforce application.", status: "View Project", href: "/work/org-monitoring" },
  { eyebrow: "Salesforce · Apex · LWC · Unlocked Package", title: "Apex Test Scheduler", description: "Schedule Apex test runs, manage existing schedules, review execution history, and receive completion summaries by email.", status: "View Project", href: "/work/apex-test-scheduler" },
  { eyebrow: "Salesforce · Apex · LWC", title: "OOPS Data Masking", description: "A safety-first Salesforce application for configuring, previewing, and executing governed data-masking runs.", status: "View Project", href: "/work/oops" },
  { eyebrow: "Salesforce · Apex · LWC · Security", title: "User Access Monitor", description: "A read-only operational view of Salesforce users, active-session signals, access context, login recency, and permission assignments.", status: "View Project", href: "/work/user-access-monitor" },
  { eyebrow: "Salesforce · LWC · Learning", title: "TrailForge", description: "A Salesforce-based learning application that delivers an interactive quiz experience for focused certification practice.", status: "View Project", href: "/work/trailforge" },
  { eyebrow: "Salesforce · LWC · Experience Cloud", title: "Password Generator", description: "A secure client-side password generator with configurable rules, strength feedback, and no password storage.", status: "View Project", href: "/work/password-generator" },
  { eyebrow: "Salesforce · Apex · LWC · Experience Cloud", title: "Dynamic Data Table", description: "A reusable, administrator-configurable data grid with search, sorting, pagination, relationship fields, and user-mode security.", status: "View Project", href: "/work/dynamic-data-table" },
  { eyebrow: "Salesforce · LWC · JavaScript", title: "Space Invaders", description: "A playable arcade game built as a Lightning Web Component—because even an architect should occasionally defend Salesforce from pixels.", status: "View Project", href: "/work/space-invaders" },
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
        <nav aria-label="Primary navigation"><a href="#case-studies">Work</a><a href="/speaking">Speaking</a><a href="#approach">Approach</a><a href="/certifications">Certifications</a><a className="nav-cta" href="#contact">Contact</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">Salesforce Solution Architect</p>
          <h1>I turn complex business problems into Salesforce solutions that <em>actually hold together.</em></h1>
          <p className="hero-intro">I’m Robert Davis—a hands-on architect who connects people, process, data, security, and technology. I’ve spent more than 15 years helping teams move from “we need Salesforce to…” to a solution they can confidently run and evolve.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#case-studies">Explore my work</a>
            <a className="button button-secondary" href="/Robert-Davis-Resume.pdf?v=25b56314429a" download>Download résumé <span aria-hidden="true">↓</span></a>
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

      <section className="project-section enterprise-section" id="case-studies" aria-labelledby="case-studies-title">
        <h2 id="case-studies-title">Enterprise Case Studies</h2>
        <article className="enterprise-card">
          <div className="enterprise-card-copy">
            <p className="project-eyebrow">Sales Cloud · Service Cloud · Experience Cloud · DocuSign</p>
            <h3>Carrier Onboarding and Service History</h3>
            <p>
              I designed and built a Salesforce solution for a firm serving carriers in the
              United States and Canada. It moved registration from Smartsheet to
              Experience Cloud and brought agreements, purchases, and support cases together.
            </p>
          </div>
          <a className="project-status project-link" href="/work/carrier-onboarding">Read case study <span aria-hidden="true">→</span></a>
        </article>
        <article className="enterprise-card">
          <div className="enterprise-card-copy">
            <p className="project-eyebrow">Public Sector · Data Migration · SOAP Integration</p>
            <h3>State Agency Financial Compliance</h3>
            <p>
              A state agency moved approximately 100,000 records from Microsoft Dynamics
              to Salesforce and brought public reporting and filing fee updates in-house.
            </p>
          </div>
          <a className="project-status project-link" href="/work/state-agency-financial-compliance">Read case study <span aria-hidden="true">→</span></a>
        </article>
      </section>

      <section className="project-section" id="work" aria-labelledby="apps-title">
        <div className="section-heading">
          <h2 id="apps-title">Salesforce Apps &amp; Tools</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${index === 0 ? "featured" : ""}`} key={project.title}>
              <div className="project-number">0{index + 1}</div><p className="project-eyebrow">{project.eyebrow}</p>
              <h3>{project.title}</h3><p>{project.description}</p>
              {project.href ? (
                <a className="project-status project-link" href={project.href}>{project.status} <span aria-hidden="true">→</span></a>
              ) : (
                <span className="project-status">{project.status}</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="speaking-preview">
        <div className="speaking-preview-copy">
          <p className="kicker">Speaking & presentations</p>
          <h2>Practical Salesforce ideas, shared with the community.</h2>
          <p>I turn hands-on lessons into presentations that help administrators and developers use their tools with more confidence.</p>
          <a className="button button-primary" href="/speaking">Explore presentations <span aria-hidden="true">→</span></a>
        </div>
        <a className="speaking-preview-card" href="/speaking/five-tips-vscode">
          <img src="/images/presentations/five-tips-vscode-cover.png" alt="Texas Dreamin' title slide for Five Tips Every Admin Should Know About Visual Studio Code" />
          <div><span>Featured presentation</span><strong>Five Tips Every Admin Should Know About Visual Studio Code</strong><small>Southeast Dreamin' · Texas Dreamin' · True North Dreamin' · Forcelandia · Buckeye Dreamin'</small></div>
        </a>
      </section>

      <section className="approach" id="approach">
        <div><p className="kicker kicker-light">How I work</p><h2>System vision, with sleeves rolled up.</h2></div>
        <div className="principles">{principles.map((principle, index) => <div className="principle" key={principle}><span>0{index + 1}</span><p>{principle}</p></div>)}</div>
      </section>

      <section className="credentials-preview">
        <div><p className="kicker">Salesforce credentials</p><h2>Architecture depth, backed by platform breadth.</h2><p>Eighteen Salesforce credentials spanning architecture, development, administration, data, AI, Experience Cloud, sales, service, marketing, UX, and business analysis.</p><a className="button button-primary" href="/certifications">View all certifications <span aria-hidden="true">→</span></a></div>
        <dl><div><dt>17</dt><dd>Active credentials</dd></div><div><dt>1</dt><dd>Retired credential</dd></div><div><dt>2016</dt><dd>First Salesforce certification</dd></div></dl>
      </section>

      <section className="contact" id="contact">
        <p className="kicker">Let’s build the right thing</p><h2>Have a complicated Salesforce problem?</h2>
        <p>I’m open to Salesforce architecture and technical leadership opportunities where practical judgment matters as much as platform knowledge.</p>
        <div className="contact-actions">
          <a className="button button-primary" href="https://www.linkedin.com/in/robert-davis-sfdc-professional" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href="https://www.salesforce.com/trailblazer/robertdavis" target="_blank" rel="noreferrer">Trailblazer Profile <span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href="https://github.com/robtdavis" target="_blank" rel="noreferrer">View GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
