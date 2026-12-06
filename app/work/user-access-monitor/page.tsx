import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Access Monitor | Robert Davis",
  description:
    "A Salesforce Lightning Web Component for reviewing user access, session signals, login recency, profiles, roles, and permission assignments.",
  openGraph: {
    title: "User Access Monitor | Robert Davis",
    description:
      "A read-only Salesforce operations view built with Lightning Web Components and Apex.",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "User Access Monitor | Robert Davis",
    description:
      "A read-only Salesforce operations view built with Lightning Web Components and Apex.",
    images: [],
  },
};

const safeguards = [
  {
    title: "Purpose-built authorization",
    description:
      "A custom permission gates access to user, permission-assignment, and session information before the service layer runs.",
  },
  {
    title: "Read-only by design",
    description:
      "The component supports investigation and operational awareness without exposing edit, deactivate, or session-termination actions.",
  },
  {
    title: "Bounded session signal",
    description:
      "Recent AuthSession activity is presented as an active-session signal—not an overconfident claim that a person is online right now.",
  },
];

const capabilities = [
  {
    title: "Server-side discovery",
    description:
      "Search and filters run across matching Salesforce users rather than only the records currently rendered in the browser.",
  },
  {
    title: "Scalable pagination",
    description:
      "Cursor-based pagination supports configurable pages of 10, 50, 100, or 200 users without relying on SOQL OFFSET.",
  },
  {
    title: "Access context",
    description:
      "Profiles, roles, direct permission-set counts, permission-set-group counts, account status, and login recency are visible together.",
  },
  {
    title: "Operational navigation",
    description:
      "Sortable, wrapped columns and direct links to Salesforce User records help administrators move from signal to investigation.",
  },
];

export default function UserAccessMonitorPage() {
  return (
    <main className="case-study user-access-case">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home">
          <span className="brand-mark">RD</span>
          <span>Robert Davis</span>
        </a>
        <a className="back-link" href="/#work">
          <span aria-hidden="true">←</span> All projects
        </a>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <p className="kicker">Selected work · User Access Monitor</p>
          <h1>
            See the access story <em>behind every Salesforce user.</em>
          </h1>
          <p className="case-deck">
            User Access Monitor gives administrators one focused, read-only view
            of account status, recent session signals, login history, profiles,
            roles, and permission assignments—without turning investigation into
            another spreadsheet exercise.
          </p>
          <div
            className="case-tags"
            aria-label="User Access Monitor technologies"
          >
            <span>Lightning Web Components</span>
            <span>Apex</span>
            <span>SOQL</span>
            <span>Unlocked package</span>
          </div>
        </div>
        <aside className="case-summary" aria-label="Project summary">
          <p className="case-summary-label">Solution snapshot</p>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>Architecture · Apex · LWC</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>Read-only operations</dd>
            </div>
            <div>
              <dt>Paging</dt>
              <dd>Cursor-based</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Unlocked package</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="product-evidence" aria-labelledby="product-title">
        <div className="case-section-heading dark">
          <p className="kicker">Product evidence</p>
          <h2 id="product-title">
            One view, with the questions already built in.
          </h2>
          <p>
            Search, filter, sort, and page through the complete matching user
            set. Summary metrics keep the operational picture visible while the
            table provides the record-level evidence.
          </p>
        </div>
        <figure className="product-shot">
          <a
            href="/images/user-access-monitor/user-access-monitor.png"
            target="_blank"
            rel="noreferrer"
            aria-label="Open the User Access Monitor screenshot at full size"
          >
            <img
              src="/images/user-access-monitor/user-access-monitor.png"
              alt="User Access Monitor in Salesforce showing user filters, summary metrics, session status, and a paginated user table"
            />
          </a>
          <figcaption>
            <span>Salesforce application view</span>
            <p>
              The interface combines server-side filters, configurable page
              size, active-session indicators, login recency, profile and role
              context, and permission-assignment counts.
            </p>
          </figcaption>
        </figure>
      </section>

      <section className="case-section" aria-labelledby="capabilities-title">
        <div className="case-section-heading dark">
          <p className="kicker">Capabilities</p>
          <h2 id="capabilities-title">
            Designed for real administrative investigation.
          </h2>
        </div>
        <div className="tech-grid">
          {capabilities.map((capability, index) => (
            <article key={capability.title}>
              <span className="section-index">0{index + 1}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="privacy-section" aria-labelledby="safeguards-title">
        <div>
          <p className="kicker kicker-light">Security posture</p>
          <h2 id="safeguards-title">
            Useful access data, deliberately constrained.
          </h2>
          <p>
            Setup-object visibility deserves an explicit boundary. The solution
            combines a custom-permission gate with a read-only experience and
            narrowly scoped server-side selectors.
          </p>
        </div>
        <div className="safeguard-list">
          {safeguards.map((safeguard, index) => (
            <article key={safeguard.title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{safeguard.title}</h3>
                <p>{safeguard.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="project-links">
        <div>
          <p className="kicker">Explore the project</p>
          <h2>Review the implementation or try it in a sandbox.</h2>
          <p>
            The installer below targets Salesforce sandboxes only. Review the
            source and validate the package in a non-production org before
            making any production decision.
          </p>
        </div>
        <div className="project-link-list">
          <a
            href="https://github.com/robtdavis/user-access-monitor"
            target="_blank"
            rel="noreferrer"
          >
            <span>View source on GitHub</span>
            <strong aria-hidden="true">↗</strong>
          </a>
          <a
            href="https://test.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000I7sfAAC"
            target="_blank"
            rel="noreferrer"
          >
            <span>Install in a Salesforce sandbox</span>
            <strong aria-hidden="true">↗</strong>
          </a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Robert Davis</span>
        <span>Salesforce architecture with purpose.</span>
      </footer>
    </main>
  );
}
