import type { Metadata } from "next";

const pdfPath = "/presentations/five-more-tips-vscode-true-north-dreamin-2026.pdf";

export const metadata: Metadata = {
  title: "Five More Tips Every Admin Should Know About VS Code | Robert Davis",
  description: "A practical Salesforce administration presentation delivered at True North Dreamin' 2026.",
  openGraph: { title: "Five More Tips Every Admin Should Know About VS Code", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
  twitter: { card: "summary", title: "Five More Tips Every Admin Should Know About VS Code", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
};

const events = ["True North Dreamin'"];
const topics = [
  "Using SFDX Hardis for org health, governance, and administration",
  "Exploring objects and fields with Salesforce Schema Explorer",
  "Understanding automation with Salesforce Flow Summary",
  "Working faster and thinking through problems with GitHub Copilot",
  "Running reusable scripts with Anonymous Apex Notebook",
  "Reviewing extension publishers, repositories, and security scans",
];

export default function FiveMoreTipsVSCodePage() {
  return (
    <main className="presentation-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/speaking"><span aria-hidden="true">←</span> All presentations</a>
      </header>

      <section className="presentation-hero">
        <div className="presentation-hero-copy"><p className="kicker">Salesforce administration · VS Code</p><h1>Five More Tips Every Admin Should Know About VS Code</h1><p>A follow-up session for Salesforce administrators featuring five practical extensions for org governance, schema exploration, flow documentation, AI-assisted work, and reusable Apex—plus guidance for evaluating extension security.</p><div className="hero-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download presentation <span aria-hidden="true">↓</span></a></div></div>
        <figure className="presentation-cover"><img src="/images/presentations/five-more-tips-vscode-cover.png" alt="True North Dreamin' title slide for Five More Tips Every Admin Should Know About VS Code" /><figcaption>True North Dreamin' 2026 edition · 30 slides</figcaption></figure>
      </section>

      <section className="presentation-history">
        <div><p className="kicker kicker-light">Presented at</p><h2>A practical follow-up shared with the Salesforce community in Toronto.</h2></div>
        <div className="event-list">{events.map((event, index) => <article key={event}><span>0{index + 1}</span><h3>{event}</h3></article>)}</div>
      </section>

      <section className="presentation-topics">
        <div><p className="kicker">Session topics</p><h2>Five useful extensions—and how to install them thoughtfully.</h2></div>
        <ol>{topics.map((topic, index) => <li key={topic}><span>0{index + 1}</span><strong>{topic}</strong></li>)}</ol>
      </section>

      <section className="deck-section">
        <div className="deck-heading"><div><p className="kicker">Original deck</p><h2>Read the presentation.</h2></div><p>This PDF is preserved as delivered for True North Dreamin' 2026. Event branding, sponsor slides, links, and tool references reflect that historical edition.</p></div>
        <object className="pdf-viewer" data={pdfPath} type="application/pdf" aria-label="Five More Tips Every Admin Should Know About VS Code presentation PDF"><p>Your browser cannot display the embedded PDF. <a href={pdfPath}>Open the presentation instead.</a></p></object>
        <div className="deck-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">Open full presentation <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download PDF <span aria-hidden="true">↓</span></a></div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
