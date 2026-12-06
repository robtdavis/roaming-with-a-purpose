import type { Metadata } from "next";

const pdfPath = "/presentations/streamline-operations-salesforce-email-services.pdf";

export const metadata: Metadata = {
  title: "Streamline Operations with Salesforce Email Services | Robert Davis",
  description: "A Salesforce automation and Apex presentation delivered at Southeast Dreamin'.",
  openGraph: { title: "Streamline Operations with Salesforce Email Services", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
  twitter: { card: "summary", title: "Streamline Operations with Salesforce Email Services", description: "A practical Salesforce community presentation by Robert Davis.", images: [] },
};

const events = ["Southeast Dreamin'"];
const topics = [
  "Choosing between Email-to-Case and a custom Apex Email Service",
  "Working with inbound email content, envelopes, headers, and attachments",
  "Routing arbitration messages and creating accountable follow-up work",
  "Turning Flow error emails into searchable, reportable records",
  "Processing receipt images and creating custom expense records",
  "Classifying email with AI and creating the appropriate Salesforce records",
];

export default function SalesforceEmailServicesPage() {
  return (
    <main className="presentation-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/speaking"><span aria-hidden="true">←</span> All presentations</a>
      </header>

      <section className="presentation-hero">
        <div className="presentation-hero-copy"><p className="kicker">Salesforce automation · Apex</p><h1>Streamline Operations with Salesforce Email Services</h1><p>A practical session on turning inbound email into structured Salesforce work—from custom routing and attachment handling to operational error tracking, expense processing, and AI-assisted classification.</p><div className="hero-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">View PDF <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download presentation <span aria-hidden="true">↓</span></a></div></div>
        <figure className="presentation-cover"><img src="/images/presentations/salesforce-email-services-cover.png" alt="Southeast Dreamin' title slide for Streamline Operations with Salesforce Email Services" /><figcaption>Southeast Dreamin' edition · 28 slides</figcaption></figure>
      </section>

      <section className="presentation-history">
        <div><p className="kicker kicker-light">Presented at</p><h2>Real-world email automation shared with the Salesforce community.</h2></div>
        <div className="event-list">{events.map((event, index) => <article key={event}><span>0{index + 1}</span><h3>{event}</h3></article>)}</div>
      </section>

      <section className="presentation-topics">
        <div><p className="kicker">Session topics</p><h2>When the inbox should become part of the business process.</h2></div>
        <ol>{topics.map((topic, index) => <li key={topic}><span>0{index + 1}</span><strong>{topic}</strong></li>)}</ol>
      </section>

      <section className="deck-section">
        <div className="deck-heading"><div><p className="kicker">Original deck</p><h2>Read the presentation.</h2></div><p>This PDF is preserved as delivered for Southeast Dreamin'. Event branding, sponsor slides, links, demonstrations, and the HIKE2 professional affiliation reflect that historical edition.</p></div>
        <object className="pdf-viewer" data={pdfPath} type="application/pdf" aria-label="Streamline Operations with Salesforce Email Services presentation PDF"><p>Your browser cannot display the embedded PDF. <a href={pdfPath}>Open the presentation instead.</a></p></object>
        <div className="deck-actions"><a className="button button-primary" href={pdfPath} target="_blank" rel="noreferrer">Open full presentation <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={pdfPath} download>Download PDF <span aria-hidden="true">↓</span></a></div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
