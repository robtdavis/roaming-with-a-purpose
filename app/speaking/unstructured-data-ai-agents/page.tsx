import type { Metadata } from "next";

const pdfPath = "/presentations/unlocking-unstructured-data-ai-agents-texas-dreamin-2025.pdf";

export const metadata: Metadata = {
  title: "Unlocking the Power of Unstructured Data for AI Agents | Robert Davis",
  description: "An Agentforce and Data Cloud presentation delivered at Texas Dreamin' 2025.",
  openGraph: { title: "Unlocking the Power of Unstructured Data for AI Agents", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
  twitter: { card: "summary", title: "Unlocking the Power of Unstructured Data for AI Agents", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
};

const events = ["Texas Dreamin'"];
const topics = [
  "Recognizing AI hallucinations and applying Agentforce guardrails",
  "Understanding unstructured text, images, audio, video, and transcripts",
  "Designing clear and reliably grounded prompt templates",
  "Enabling Agentforce and preparing Data Cloud",
  "Uploading release notes to an Agentforce Data Library",
  "Creating a grounded prompt, Agent Builder topic, and end-to-end test",
];

export default function UnstructuredDataAIAgentsPage() {
  return (
    <main className="presentation-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/speaking"><span aria-hidden="true">←</span> All presentations</a>
      </header>

      <section className="presentation-hero">
        <div className="presentation-hero-copy"><p className="kicker">Agentforce · Data Cloud · AI</p><h1>Unlocking the Power of Unstructured Data for AI Agents</h1><p>A practical walkthrough of grounding Salesforce AI agents with unstructured content—from prompt-template design and Data Cloud setup to an Agentforce topic that answers questions using Salesforce release notes.</p><div className="hero-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download presentation <span aria-hidden="true">↓</span></a></div></div>
        <figure className="presentation-cover"><img src="/images/presentations/unstructured-data-ai-agents-cover.png" alt="Texas Dreamin' title slide for Unlocking the Power of Unstructured Data for AI Agents" /><figcaption>Texas Dreamin' 2025 edition · 24 slides</figcaption></figure>
      </section>

      <section className="presentation-history">
        <div><p className="kicker kicker-light">Presented at</p><h2>Grounded AI, demonstrated for the Salesforce community.</h2></div>
        <div className="event-list">{events.map((event, index) => <article key={event}><span>0{index + 1}</span><h3>{event}</h3></article>)}</div>
      </section>

      <section className="presentation-topics">
        <div><p className="kicker">Session topics</p><h2>From unchecked intelligence to a useful, grounded agent.</h2></div>
        <ol>{topics.map((topic, index) => <li key={topic}><span>0{index + 1}</span><strong>{topic}</strong></li>)}</ol>
      </section>

      <section className="deck-section">
        <div className="deck-heading"><div><p className="kicker">Original deck</p><h2>Read the presentation.</h2></div><p>This PDF is preserved as delivered for Texas Dreamin' 2025. Event branding, sponsor slides, links, tool references, and the HIKE2 professional affiliation reflect that historical edition.</p></div>
        <object className="pdf-viewer" data={pdfPath} type="application/pdf" aria-label="Unlocking the Power of Unstructured Data for AI Agents presentation PDF"><p>Your browser cannot display the embedded PDF. <a href={pdfPath}>Open the presentation instead.</a></p></object>
        <div className="deck-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">Open full presentation <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download PDF <span aria-hidden="true">↓</span></a></div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
