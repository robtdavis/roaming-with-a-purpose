import type { Metadata } from "next";

const imageUrl = "https://robert-davis-portfolio.rdavis7408gmail-com.chatgpt.site/images/dynamic-data-table/community-page.png";

export const metadata: Metadata = {
  title: "Dynamic Data Table | Robert Davis",
  description: "A reusable, configurable Salesforce data grid for Lightning Experience and Experience Cloud.",
  openGraph: {
    title: "Dynamic Data Table | Robert Davis",
    description: "Administrator-configurable fields, search, sorting, pagination, relationship data, and user-mode security.",
    type: "article",
    images: [{ url: imageUrl, width: 2048, height: 922, alt: "Dynamic Data Table running on a Salesforce Experience Cloud page" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynamic Data Table | Robert Davis",
    description: "A reusable Salesforce data grid for Lightning Experience and Experience Cloud.",
    images: [imageUrl],
  },
};

const capabilities = [
  ["Dynamic schema", "Administrators select the object and fields, including relationship fields such as Account.Name and Owner.Name, without changing component code."],
  ["Search and sorting", "Users can search all configured searchable fields or one selected column, then sort results through server-side processing."],
  ["Pagination controls", "Server-side pagination supports page sizes of 10, 20, or 50 records while a configurable cap keeps the OFFSET-based design bounded."],
  ["Presentation options", "Experience Builder properties control the label, SLDS icon, row numbers, alternating-row shading, alignment, filter, and maximum result count."],
];

const architecture = [
  ["User-mode access", "SOQL runs in user mode so record access and platform security remain part of the execution model."],
  ["Describe validation", "Object and field names are checked against describe metadata, and inaccessible fields are omitted."],
  ["DAO separation", "Data access and controller responsibilities are separated to keep query behavior maintainable and testable."],
  ["Trusted configuration", "The administrator-entered WHERE clause is powerful by design and must remain controlled configuration—not URL or end-user input."],
];

export default function DynamicDataTableCaseStudy() {
  return (
    <main className="case-study data-table-case">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Project navigation"><a href="/#work">All work</a><a href="#product">Product</a><a href="#architecture">Architecture</a><a className="nav-cta" href="#links">Project links</a></nav>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <a className="back-link" href="/#work">← Selected work</a>
          <p className="kicker">Salesforce · Apex · LWC · Experience Cloud</p>
          <h1>Dynamic <em>Data Table</em></h1>
          <p className="case-deck">A reusable data grid that lets administrators configure the object, fields, filtering, presentation, and result limits while giving users search, sorting, and server-side pagination.</p>
          <div className="case-tags"><span>Metadata-driven UI</span><span>Server-side pagination</span><span>User-mode security</span></div>
        </div>
        <aside className="case-summary">
          <p className="case-summary-label">Project brief</p>
          <dl>
            <div><dt>Role</dt><dd>Architect &amp; Developer</dd></div>
            <div><dt>Platform</dt><dd>Salesforce</dd></div>
            <div><dt>Interface</dt><dd>Lightning Web Components</dd></div>
            <div><dt>Logic</dt><dd>Apex</dd></div>
            <div><dt>Targets</dt><dd>Lightning &amp; Experience Cloud</dd></div>
          </dl>
        </aside>
      </section>

      <section className="product-evidence" id="product" aria-labelledby="data-table-product-title">
        <div className="case-section-heading dark">
          <p className="kicker">Configure once, reuse broadly</p>
          <h2 id="data-table-product-title">Administrator controls meet a finished community experience.</h2>
          <p>The paired views show the same component at two important moments: configuration in Experience Builder and use on the published community page.</p>
        </div>

        <figure className="product-shot product-shot-primary">
          <a href="/images/dynamic-data-table/design-attributes.png" target="_blank" rel="noreferrer" aria-label="Open full-size Dynamic Data Table design attributes screenshot">
            <img src="/images/dynamic-data-table/design-attributes.png" alt="Dynamic Data Table alongside its Experience Builder design attributes for object, fields, WHERE clause, label, icon, record limit, row numbers, and shading" />
          </a>
          <figcaption><span>01 / Experience Builder</span><p>Administrators define the object, field list, WHERE clause, table label, icon, maximum records, row numbering, alternating shading, and alignment without editing the component.</p></figcaption>
        </figure>

        <figure className="product-shot product-shot-secondary">
          <a href="/images/dynamic-data-table/community-page.png" target="_blank" rel="noreferrer" aria-label="Open full-size Dynamic Data Table community page screenshot">
            <img src="/images/dynamic-data-table/community-page.png" alt="Dynamic Data Table displaying Contact records on an Experience Cloud community page with search, page-size selection, and pagination" />
          </a>
          <figcaption><span>02 / Community page</span><p>The configured table rendered for users with searchable columns, a search action, selectable row count, relationship data, row numbering, horizontal overflow handling, record counts, and multiple pages.</p></figcaption>
        </figure>
      </section>

      <section className="case-intro">
        <p className="section-index">03 / The problem</p>
        <div>
          <h2>Reusable should mean configurable—not copied and renamed.</h2>
          <p className="case-lead">Salesforce teams repeatedly need searchable tables, but hard-coding an object and field set creates another component to own every time the requirement changes.</p>
          <p>The Dynamic Data Table moves those decisions into trusted administrator configuration. One component can support different objects, fields, labels, icons, filters, and display choices while preserving a consistent user experience and a controlled query path.</p>
        </div>
      </section>

      <section className="case-section tech-section">
        <div className="case-section-heading dark"><p className="kicker">User experience</p><h2>Useful controls for real record sets.</h2></div>
        <div className="tech-grid">{capabilities.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="decision-section" id="architecture">
        <div className="case-section-heading"><p className="kicker kicker-light">Architecture and security</p><h2>Dynamic does not mean uncontrolled.</h2></div>
        <div className="decision-list">
          {architecture.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
      </section>

      <section className="critical-note">
        <p className="kicker kicker-light">Deliberate constraint</p>
        <h2>OFFSET pagination is intentionally capped at 2,000 records.</h2>
        <p>The current design favors a clear, reusable Experience Cloud component for bounded result sets. Larger datasets should move to keyset or seek pagination rather than pretending OFFSET scales forever.</p>
      </section>

      <section className="project-links" id="links">
        <div><p className="kicker">Project links</p><h2>See it, inspect it, or install it.</h2><p>The public repository documents the architecture, security considerations, configuration model, demonstration, and unlocked package.</p></div>
        <div className="project-link-list">
          <a href="https://youtu.be/s5Ko1Pdv5r4" target="_blank" rel="noreferrer"><span>Watch demonstration</span><strong>Video ↗</strong></a>
          <a href="https://github.com/robtdavis/data-table" target="_blank" rel="noreferrer"><span>View public repository</span><strong>Source code ↗</strong></a>
          <a href="https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000EcJxAAK" target="_blank" rel="noreferrer"><span>Install in a test org</span><strong>Unlocked package ↗</strong></a>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
