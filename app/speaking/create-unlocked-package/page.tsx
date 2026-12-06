import type { Metadata } from "next";

const pdfPath = "/presentations/create-your-first-unlocked-package.pdf";

export const metadata: Metadata = {
  title: "Create Your First Unlocked Package | Robert Davis",
  description: "A practical Salesforce packaging presentation delivered at Southeast Dreamin' and Northeast Dreamin'.",
  openGraph: { title: "Create Your First Unlocked Package", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
  twitter: { card: "summary", title: "Create Your First Unlocked Package", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
};

const events = ["Southeast Dreamin'", "Northeast Dreamin'"];
const topics = [
  "Understanding second-generation package types",
  "Evaluating the advantages and tradeoffs of unlocked packages",
  "Preparing and enabling a Dev Hub",
  "Creating a package and its first package version",
  "Promoting, installing, and reporting on a release",
];

export default function CreateUnlockedPackagePage() {
  return (
    <main className="presentation-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/speaking"><span aria-hidden="true">←</span> All presentations</a>
      </header>

      <section className="presentation-hero">
        <div className="presentation-hero-copy"><p className="kicker">Salesforce DX · Packaging</p><h1>Create Your First Unlocked Package</h1><p>A practical walkthrough of second-generation packaging—from choosing an unlocked package and preparing a Dev Hub to creating, promoting, and installing your first release.</p><div className="hero-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download presentation <span aria-hidden="true">↓</span></a></div></div>
        <figure className="presentation-cover"><img src="/images/presentations/create-unlocked-package-cover.png" alt="Southeast Dreamin' title slide for Create Your First Unlocked Package" /><figcaption>Southeast Dreamin' edition · 25 slides</figcaption></figure>
      </section>

      <section className="presentation-history">
        <div><p className="kicker kicker-light">Presented at</p><h2>A practical packaging session shared with two Salesforce communities.</h2></div>
        <div className="event-list">{events.map((event, index) => <article key={event}><span>0{index + 1}</span><h3>{event}</h3></article>)}</div>
      </section>

      <section className="presentation-topics">
        <div><p className="kicker">Session topics</p><h2>From packaging concepts to a working first release.</h2></div>
        <ol>{topics.map((topic, index) => <li key={topic}><span>0{index + 1}</span><strong>{topic}</strong></li>)}</ol>
      </section>

      <section className="deck-section">
        <div className="deck-heading"><div><p className="kicker">Original deck</p><h2>Read the presentation.</h2></div><p>This PDF is preserved as delivered for Southeast Dreamin'. Event branding and the HIKE2 professional affiliation shown in the deck reflect that historical edition.</p></div>
        <object className="pdf-viewer" data={pdfPath} type="application/pdf" aria-label="Create Your First Unlocked Package presentation PDF"><p>Your browser cannot display the embedded PDF. <a href={pdfPath}>Open the presentation instead.</a></p></object>
        <div className="deck-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">Open full presentation <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download PDF <span aria-hidden="true">↓</span></a></div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
