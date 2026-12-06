import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OOPS Data Masking | Robert Davis",
  description: "A case study in safety-first Salesforce data masking, governance, and controlled execution.",
  openGraph: {
    title: "OOPS Data Masking | Robert Davis",
    description: "A safety-first Salesforce application for governed data-masking runs.",
    type: "article",
    images: [{
      url: "https://robert-davis-portfolio.rdavis7408gmail-com.chatgpt.site/images/oops/oops-configuration-preview.png",
      width: 1920,
      height: 917,
      alt: "OOPS configuration review with a completed Salesforce data-masking preview",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OOPS Data Masking | Robert Davis",
    description: "A safety-first Salesforce application for governed data-masking runs.",
    images: ["https://robert-davis-portfolio.rdavis7408gmail-com.chatgpt.site/images/oops/oops-configuration-preview.png"],
  },
};

const flow = [
  { number: "01", title: "Configure", text: "Select objects and fields, then assign an appropriate masking strategy to each field." },
  { number: "02", title: "Preview", text: "Review expected transformations before Salesforce records are changed." },
  { number: "03", title: "Authorize", text: "Confirm the environment, permissions, scope, and explicit execution safeguards." },
  { number: "04", title: "Execute", text: "Run masking through controlled processing with exceptions and results captured for review." },
  { number: "05", title: "Report", text: "Provide a governed record of what ran, what changed, and what requires attention." },
];

const safeguards = [
  ["Sandbox-first execution", "Normal operation is designed for sandboxes. Production use is treated as an exceptional, controlled scenario."],
  ["Layered production override", "Production requires two permissions, an enabled configuration setting, and explicit console confirmation."],
  ["Preview before change", "Administrators can inspect expected masking results before committing to a data-changing operation."],
  ["Permission-based control", "Execution rights are deliberately separated from general application access."],
  ["Exceptions and traceability", "Masking runs and exceptions create an operational record instead of leaving administrators to reconstruct events afterward."],
  ["Retention controls", "Run history can be purged after a defined retention period to keep operational data manageable."],
];

const decisions = [
  { label: "Governance", title: "Make the dangerous path deliberately difficult.", text: "Masking is valuable precisely because it changes sensitive data. OOPS treats production execution as an exception that must pass multiple independent controls—not as a convenient checkbox." },
  { label: "Usability", title: "Make safety visible to the administrator.", text: "Environment banners, preview results, typed confirmation, and plain-language warnings keep consequences visible at the point of action." },
  { label: "Scale", title: "Separate configuration from execution.", text: "Administrators define reusable masking behavior while processing handles record scope and results. This keeps the experience understandable as the number of objects and fields grows." },
  { label: "Operations", title: "Design for the day after the run.", text: "Run records, exception handling, reporting, and retention matter because a production-quality tool must explain what happened after the button was pressed." },
];

export default function OopsCaseStudy() {
  return (
    <main className="case-study">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Case study navigation"><a href="/#work">All work</a><a href="#architecture">Architecture</a><a className="nav-cta" href="#links">Project links</a></nav>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <a className="back-link" href="/#work">← Selected work</a>
          <p className="kicker">Salesforce · Apex · LWC · Governance</p>
          <h1>OOPS <em>Data Masking</em></h1>
          <p className="case-deck">A safety-first Salesforce application for configuring masking strategies, previewing expected changes, and executing governed masking runs.</p>
          <div className="case-tags"><span>Hands-on architecture</span><span>Security by design</span><span>Operational governance</span></div>
        </div>
        <aside className="case-summary">
          <p className="case-summary-label">Project brief</p>
          <dl>
            <div><dt>Role</dt><dd>Architect &amp; Developer</dd></div>
            <div><dt>Platform</dt><dd>Salesforce</dd></div>
            <div><dt>Interface</dt><dd>Lightning Web Components</dd></div>
            <div><dt>Logic</dt><dd>Apex</dd></div>
            <div><dt>Focus</dt><dd>Safety, control, traceability</dd></div>
          </dl>
        </aside>
      </section>

      <section className="case-intro">
        <p className="section-index">01 / The problem</p>
        <div>
          <h2>Useful test data should not expose real people.</h2>
          <p className="case-lead">Salesforce teams need realistic non-production data to test integrations, automation, reporting, and user workflows. Copies of production data can also carry names, email addresses, telephone numbers, and other information that should not remain recognizable.</p>
          <p>The challenge is larger than replacing a few fields. Administrators need a repeatable way to define masking behavior, understand the scope, preview the outcome, control who may execute it, and preserve enough evidence to support governance and troubleshooting.</p>
        </div>
      </section>

      <section className="product-evidence" aria-labelledby="product-evidence-title">
        <div className="case-section-heading dark">
          <p className="kicker">Product walkthrough</p>
          <h2 id="product-evidence-title">See the controls before the records change.</h2>
          <p>These views show how OOPS separates configuration, preview, and execution so administrators can understand the scope before authorizing a data-changing operation.</p>
        </div>

        <figure className="product-shot product-shot-primary">
          <a href="/images/oops/oops-configuration-preview.png" target="_blank" rel="noreferrer" aria-label="Open full-size OOPS configuration and preview screenshot">
            <img src="/images/oops/oops-configuration-preview.png" alt="OOPS configuration review with a completed preview of 34 Salesforce records" />
          </a>
          <figcaption>
            <span>01 / Configuration and preview</span>
            <p>OOPS configuration review and completed preview. Administrators can inspect the selected scope and proposed transformations before authorizing any Salesforce record changes.</p>
          </figcaption>
        </figure>

        <figure className="product-shot product-shot-secondary">
          <a href="/images/oops/oops-email-strategy.png" target="_blank" rel="noreferrer" aria-label="Open full-size OOPS email strategy screenshot">
            <img src="/images/oops/oops-email-strategy.png" alt="OOPS field configuration showing the Contact Email field using the Email Suffix masking strategy" />
          </a>
          <figcaption>
            <span>02 / Field-level strategy</span>
            <p>Configuring the Contact Email field to use the Email Suffix strategy, replacing the domain with <code>.invalid</code>.</p>
          </figcaption>
        </figure>
      </section>

      <section className="case-flow" id="architecture">
        <div className="case-section-heading"><p className="kicker kicker-light">Operating flow</p><h2>Configuration to governed execution.</h2></div>
        <div className="flow-list">
          {flow.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}
        </div>
      </section>

      <section className="case-section">
        <div className="case-section-heading dark"><p className="kicker">Safety architecture</p><h2>Guardrails are part of the product.</h2><p>OOPS does not rely on a warning label and crossed fingers. Its controls work together to reduce accidental or unauthorized execution.</p></div>
        <div className="safeguard-grid">
          {safeguards.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="decision-section">
        <div className="case-section-heading"><p className="kicker kicker-light">Architectural decisions</p><h2>The reasoning behind the build.</h2></div>
        <div className="decision-list">
          {decisions.map((decision, index) => <article key={decision.label}><span>0{index + 1}</span><div><p className="decision-label">{decision.label}</p><h3>{decision.title}</h3><p>{decision.text}</p></div></article>)}
        </div>
      </section>

      <section className="case-section tech-section">
        <div className="case-section-heading dark"><p className="kicker">Technical shape</p><h2>Built natively on Salesforce.</h2></div>
        <div className="tech-grid">
          <article><h3>Lightning experience</h3><p>Administrator-facing components for configuration, preview, execution status, warnings, and results.</p></article>
          <article><h3>Apex services</h3><p>Server-side orchestration for field strategies, scoped processing, validation, exception capture, and governance controls.</p></article>
          <article><h3>Configurable behavior</h3><p>Settings and metadata-driven controls keep operational choices outside hard-coded execution paths.</p></article>
          <article><h3>Purpose-built data model</h3><p>Masking runs and exceptions provide traceability, reporting, and a foundation for retention management.</p></article>
        </div>
      </section>

      <section className="critical-note">
        <p className="kicker kicker-light">Critical operating constraint</p>
        <h2>Executing masking modifies Salesforce records.</h2>
        <p>OOPS is designed for normal use in a sandbox. The production override exists only for controlled testing and exceptional scenarios, with formal authorization and layered controls.</p>
      </section>

      <section className="project-links" id="links">
        <div><p className="kicker">Project links</p><h2>See the work in action.</h2><p>Watch the complete walkthrough or inspect the public source code, documentation, and safety guidance.</p></div>
        <div className="project-link-list">
          <a href="https://youtu.be/evWvp8OJH9E" target="_blank" rel="noreferrer"><span>Watch demonstration</span><strong>Video ↗</strong></a>
          <a href="https://github.com/robtdavis/oops-data-masking" target="_blank" rel="noreferrer"><span>Inspect the project</span><strong>Source code ↗</strong></a>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
