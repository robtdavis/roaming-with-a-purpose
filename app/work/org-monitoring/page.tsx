import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Org Monitoring | Robert Davis",
  description: "A Salesforce unlocked package for scheduled organization-limit monitoring, historical snapshots, consolidated email alerts, and configurable retention.",
};

const capabilities = [
  { title: "Organization-wide visibility", description: "Dynamically reads limits exposed by System.OrgLimits.getMap() with positive maximum values. The dashboard shows usage, remaining capacity, percentage consumed, and Normal, Warning, or Critical status." },
  { title: "Schedules that fit operations", description: "Run every 1, 2, 4, 6, 8, 12, or 24 hours on selected weekdays, with a configurable offset from midnight. Scheduling follows the time zone of the scheduling user." },
  { title: "One consolidated alert", description: "Configurable Warning and Critical thresholds feed a single HTML and plain-text email summarizing breached limits, rather than an individual message for each limit." },
  { title: "History with a retention policy", description: "Persist historical readings for search, sorting, and date filtering. Batch cleanup supports 30, 60, 90, or 120 days of retention, or Keep Forever, with run audit records for operational visibility." },
];
const screenshots = [
  { file: "dashboard.png", title: "Production dashboard", alt: "Org Monitoring production dashboard showing current organization limit readings and status summaries", description: "Current usage, status counts, historical sample totals, and scheduling context in one operational view." },
  { file: "configuration.png", title: "Administrator configuration", alt: "Org Monitoring configuration panel with thresholds, scheduling, retention, and alert recipients", description: "Configure thresholds, run days, frequency, time offset, retention, and email recipients; manage scheduled jobs from the same interface." },
  { file: "demo.png", title: "Interactive demo mode", alt: "Org Monitoring demo dashboard displaying simulated Warning and Critical organization limits", description: "Simulate Warning and Critical conditions using actual limit names without saving simulated readings or changing production schedules." },
  { file: "email.png", title: "Consolidated alert email", alt: "Org Monitoring demonstration email summarizing breached limits with severity and usage metrics", description: "Review actionable limit metrics in a single notification. Demo emails are clearly labeled DEMO – FOR TESTING ONLY." },
];
const safeguards = [
  { title: "Explicit administrative access", description: "The Org Monitoring Administrator permission set and Manage Org Monitoring custom permission provide the administrative access boundary." },
  { title: "Layered Apex architecture", description: "Controllers expose the UI entry points; services coordinate monitoring, configuration, scheduling, and email; selectors and repositories isolate data access. Scheduled and batch Apex handle recurring work and cleanup." },
  { title: "Clear monitoring boundaries", description: "Coverage is limited to organization limits exposed by System.OrgLimits.getMap(). Salesforce email limits still apply, and the scheduling user's time zone determines run times." },
];

export default function OrgMonitoringPage() {
  return (
    <main className="case-study user-access-case">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/#work"><span aria-hidden="true">←</span> All projects</a>
      </header>
      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <p className="kicker">Selected work · Org Monitoring</p>
          <h1>See the limits. <em>Act before they become problems.</em></h1>
          <p className="case-deck">Org Monitoring brings current Salesforce organization-limit usage, scheduled historical snapshots, and consolidated threshold alerts into one application. Administrators can define the monitoring policy, investigate readings, and control retention without stitching together a separate reporting process.</p>
          <div className="case-tags" aria-label="Org Monitoring technologies"><span>Lightning Web Components</span><span>Apex</span><span>Scheduled &amp; Batch Apex</span><span>Unlocked package</span></div>
        </div>
        <aside className="case-summary" aria-label="Project summary">
          <p className="case-summary-label">Solution snapshot</p>
          <dl><div><dt>Role</dt><dd>Architecture · Apex · LWC</dd></div><div><dt>Focus</dt><dd>Org health &amp; operations</dd></div><div><dt>Delivery</dt><dd>Unlocked package · v0.1</dd></div><div><dt>License</dt><dd>MIT · Open source</dd></div></dl>
        </aside>
      </section>
      <section className="case-section" aria-labelledby="capabilities-title">
        <div className="case-section-heading dark"><p className="kicker">Capabilities</p><h2 id="capabilities-title">From a limit reading to an operational response.</h2></div>
        <div className="tech-grid">{capabilities.map((item, index) => <article key={item.title}><span className="section-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section className="product-evidence" aria-labelledby="product-title">
        <div className="case-section-heading dark"><p className="kicker">Inside the application</p><h2 id="product-title">The dashboard, policy, and alert working together.</h2><p>Actual application screenshots show the production experience and the dedicated demo mode. Open any image to inspect it at full size.</p></div>
        {screenshots.map(shot => <figure className="product-shot" key={shot.file}><a href={`/images/org-monitoring/${shot.file}`} target="_blank" rel="noreferrer" aria-label={`Open ${shot.title} screenshot at full size`}><img src={`/images/org-monitoring/${shot.file}`} alt={shot.alt} loading="lazy" /></a><figcaption><span>{shot.title}</span><p>{shot.description}</p></figcaption></figure>)}
      </section>
      <section className="privacy-section" aria-labelledby="architecture-title">
        <div><p className="kicker kicker-light">Architecture &amp; controls</p><h2 id="architecture-title">Operational visibility with deliberate boundaries.</h2><p>Three custom objects separate configuration, historical limit snapshots, and monitoring run audits. The repository includes Apex and LWC Jest tests alongside the application source.</p></div>
        <div className="safeguard-list">{safeguards.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
      </section>
      <section className="case-section" aria-labelledby="setup-title">
        <div className="case-section-heading dark"><p className="kicker">Getting started</p><h2 id="setup-title">Install, authorize, and define your monitoring policy.</h2><p>Assign the Org Monitoring Administrator permission set, activate the supplied Org Monitoring Lightning page or add the two components to your own page, and initialize the Default configuration. Then choose thresholds, recipients, frequency, and retention. The GitHub README provides the complete configuration reference and known limitations.</p></div>
      </section>
      <section className="project-links">
        <div><p className="kicker">Explore the project</p><h2>Review the source or install the package.</h2><p>Start in a Salesforce sandbox and validate the configuration before installing in production. Package version: 0.1.0-1.</p></div>
        <div className="project-link-list">
          <a href="https://github.com/robtdavis/org-monitor" target="_blank" rel="noreferrer"><span>View source &amp; documentation on GitHub</span><strong aria-hidden="true">↗</strong></a>
          <a href="https://test.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000TPELAA4" target="_blank" rel="noreferrer"><span>Install in a Salesforce sandbox</span><strong aria-hidden="true">↗</strong></a>
          <a href="https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000TPELAA4" target="_blank" rel="noreferrer"><span>Install in production / Developer Edition</span><strong aria-hidden="true">↗</strong></a>
        </div>
      </section>
      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
