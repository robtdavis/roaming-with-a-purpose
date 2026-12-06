import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TrailForge | Robert Davis",
  description: "TrailForge is a Salesforce-based learning application designed to deliver a focused, interactive quiz experience.",
  openGraph: {
    title: "TrailForge | Robert Davis",
    description: "A Salesforce-based learning application and its first quiz-taking walkthrough.",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "TrailForge | Robert Davis",
    description: "A Salesforce-based learning application and its first quiz-taking walkthrough.",
    images: [],
  },
};

const notes = [
  {
    title: "Learner experience",
    description: "A clear, focused path through question selection, navigation, submission, and results.",
  },
  {
    title: "Salesforce-native delivery",
    description: "An interactive learning experience built on the Salesforce platform with Lightning Web Components.",
  },
  {
    title: "Built to evolve",
    description: "A project structure intended to support additional quiz experiences, documentation, and demonstrations over time.",
  },
];

export default function TrailForgePage() {
  return (
    <main className="work-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/#work"><span aria-hidden="true">←</span> All projects</a>
      </header>

      <section className="work-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="work-hero-inner">
          <p className="kicker">Selected work · TrailForge</p>
          <h1>A practical learning experience, built on Salesforce.</h1>
          <p className="work-hero-intro">TrailForge is a Salesforce-based learning application designed to make quiz practice focused, understandable, and easy to navigate.</p>
          <div className="work-meta" aria-label="TrailForge technologies"><span>Salesforce</span><span>Lightning Web Components</span><span>Learning experience</span></div>
        </div>
      </section>

      <section className="walkthrough-section" aria-labelledby="walkthrough-title">
        <div className="walkthrough-layout">
          <div className="walkthrough-copy">
            <p className="kicker">Walkthrough · 01</p>
            <h2 id="walkthrough-title">Taking a quiz in TrailForge</h2>
            <p>This first product walkthrough demonstrates the quiz-taking experience—from selecting answers and navigating between questions to submitting the completed quiz and reviewing the results.</p>
            <a className="button button-secondary" href="https://youtu.be/OnjRN-02v00" target="_blank" rel="noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
          </div>
          <div className="video-frame">
            <iframe
              src="https://www.youtube.com/embed/OnjRN-02v00"
              title="Taking a quiz in TrailForge"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="project-notes" aria-labelledby="notes-title">
        <div className="notes-heading">
          <div><p className="kicker">Project notes</p><h2 id="notes-title">What this work demonstrates.</h2></div>
          <p>TrailForge combines application design and hands-on Salesforce delivery. This page will grow as additional walkthroughs and technical documentation are completed.</p>
        </div>
        <div className="note-grid">
          {notes.map((note, index) => <article className="note-card" key={note.title}><span>0{index + 1}</span><h3>{note.title}</h3><p>{note.description}</p></article>)}
        </div>
      </section>

      <section className="next-section">
        <p className="kicker kicker-light">More to come</p>
        <h2>TrailForge is still being documented.</h2>
        <p>Future additions will cover more of the product experience, implementation decisions, and the thinking behind the solution.</p>
        <a className="button button-secondary" href="/">Return to portfolio</a>
      </section>

      <section className="project-links" id="links">
        <div>
          <p className="kicker">Project links</p>
          <h2>Explore TrailForge.</h2>
          <p>Review the source code, try the live demonstration, or install TrailForge version 0.1.0-1 in a Salesforce sandbox.</p>
        </div>
        <div className="project-link-list">
          <a href="https://github.com/robtdavis/trailforge-oss" target="_blank" rel="noreferrer"><span>View GitHub source code</span><strong>Repository ↗</strong></a>
          <a href="https://hike2-3f-dev-ed.develop.my.site.com/s/" target="_blank" rel="noreferrer"><span>Open the demo site</span><strong>Live demo ↗</strong></a>
          <a href="https://test.salesforce.com/packaging/installPackage.apexp?p0=04tgK0000008cOHQAY" target="_blank" rel="noreferrer"><span>Install in a Salesforce sandbox</span><strong>Unlocked package ↗</strong></a>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
