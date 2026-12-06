import type { Metadata } from "next";

const pdfPath = "/presentations/five-tips-vscode-texas-dreamin-2025.pdf";

export const metadata: Metadata = {
  title: "Five Tips Every Admin Should Know About Visual Studio Code | Robert Davis",
  description: "A practical Salesforce administration presentation delivered at Southeast Dreamin', Texas Dreamin', True North Dreamin', Forcelandia, and Buckeye Dreamin'.",
  openGraph: { title: "Five Tips Every Admin Should Know About Visual Studio Code", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
  twitter: { card: "summary", title: "Five Tips Every Admin Should Know About Visual Studio Code", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
};

const events = ["Southeast Dreamin'", "Texas Dreamin'", "True North Dreamin'", "Forcelandia", "Buckeye Dreamin'"];
const topics = [
  "Moving Salesforce metadata between orgs",
  "Loading records into Custom Metadata Types",
  "Comparing large text files and troubleshooting differences",
  "Running SOQL and exporting query results",
  "Evaluating Flow tools and extension security",
];

export default function FiveTipsVSCodePage() {
  return (
    <main className="presentation-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/speaking"><span aria-hidden="true">←</span> All presentations</a>
      </header>

      <section className="presentation-hero">
        <div className="presentation-hero-copy"><p className="kicker">Salesforce administration · VS Code</p><h1>Five Tips Every Admin Should Know About Visual Studio Code</h1><p>A practical introduction to using VS Code as more than a code editor—from moving Salesforce metadata and querying records to visualizing flows and selecting extensions safely.</p><div className="hero-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download presentation <span aria-hidden="true">↓</span></a></div></div>
        <figure className="presentation-cover"><img src="/images/presentations/five-tips-vscode-cover.png" alt="Texas Dreamin' title slide for Five Tips Every Admin Should Know About Visual Studio Code" /><figcaption>Texas Dreamin' 2025 edition · 24 slides</figcaption></figure>
      </section>

      <section className="presentation-history">
        <div><p className="kicker kicker-light">Presented at</p><h2>One session, shared across five Salesforce communities.</h2></div>
        <div className="event-list">{events.map((event, index) => <article key={event}><span>0{index + 1}</span><h3>{event}</h3></article>)}</div>
      </section>

      <section className="presentation-topics">
        <div><p className="kicker">Session topics</p><h2>Useful things admins can do without becoming full-time developers.</h2></div>
        <ol>{topics.map((topic, index) => <li key={topic}><span>0{index + 1}</span><strong>{topic}</strong></li>)}</ol>
      </section>

      <section className="deck-section">
        <div className="deck-heading"><div><p className="kicker">Original deck</p><h2>Read the presentation.</h2></div><p>This PDF is preserved as delivered for Texas Dreamin' 2025. Event sponsor slides and the professional affiliation shown in the deck reflect that historical edition.</p></div>
        <object className="pdf-viewer" data={pdfPath} type="application/pdf" aria-label="Five Tips Every Admin Should Know About Visual Studio Code presentation PDF"><p>Your browser cannot display the embedded PDF. <a href={pdfPath}>Open the presentation instead.</a></p></object>
        <div className="deck-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">Open full presentation <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download PDF <span aria-hidden="true">↓</span></a></div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
