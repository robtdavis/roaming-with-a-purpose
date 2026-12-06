import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speaking & Presentations | Robert Davis",
  description: "Salesforce presentations delivered by Robert Davis at community conferences and events.",
  openGraph: { title: "Speaking & Presentations | Robert Davis", description: "Practical Salesforce ideas shared with the community.", images: [] },
  twitter: { card: "summary", title: "Speaking & Presentations | Robert Davis", description: "Practical Salesforce ideas shared with the community.", images: [] },
};

const talks = [
  {
    href: "/speaking/five-tips-vscode",
    image: "/images/presentations/five-tips-vscode-cover.png",
    imageAlt: "Texas Dreamin' title slide for Five Tips Every Admin Should Know About Visual Studio Code",
    category: "Salesforce administration · VS Code",
    title: "Five Tips Every Admin Should Know About Visual Studio Code",
    description: "A practical session showing Salesforce administrators how VS Code can help with metadata, data, comparisons, queries, flows, and extension security.",
    events: ["Southeast Dreamin'", "Texas Dreamin'", "True North Dreamin'", "Forcelandia", "Buckeye Dreamin'"],
  },
  {
    href: "/speaking/five-more-tips-vscode",
    image: "/images/presentations/five-more-tips-vscode-cover.png",
    imageAlt: "True North Dreamin' title slide for Five More Tips Every Admin Should Know About VS Code",
    category: "Salesforce administration · VS Code",
    title: "Five More Tips Every Admin Should Know About VS Code",
    description: "Five practical extensions that help Salesforce administrators work faster, understand their orgs, improve governance, and evaluate extension security.",
    events: ["True North Dreamin'"],
  },
  {
    href: "/speaking/unstructured-data-ai-agents",
    image: "/images/presentations/unstructured-data-ai-agents-cover.png",
    imageAlt: "Texas Dreamin' title slide for Unlocking the Power of Unstructured Data for AI Agents",
    category: "Agentforce · Data Cloud · AI",
    title: "Unlocking the Power of Unstructured Data for AI Agents",
    description: "A practical Agentforce session on grounding AI with unstructured content, building safer prompt templates, and turning Salesforce release notes into useful agent knowledge.",
    events: ["Texas Dreamin'"],
  },
  {
    href: "/speaking/salesforce-email-services",
    image: "/images/presentations/salesforce-email-services-cover.png",
    imageAlt: "Southeast Dreamin' title slide for Streamline Operations with Salesforce Email Services",
    category: "Salesforce automation · Apex",
    title: "Streamline Operations with Salesforce Email Services",
    description: "A practical look at moving beyond Email-to-Case with Apex Email Services that process messages, attachments, operational errors, expenses, and AI-assisted routing.",
    events: ["Southeast Dreamin'"],
  },
  {
    href: "/speaking/create-unlocked-package",
    image: "/images/presentations/create-unlocked-package-cover.png",
    imageAlt: "Southeast Dreamin' title slide for Create Your First Unlocked Package",
    category: "Salesforce DX · Packaging",
    title: "Create Your First Unlocked Package",
    description: "A hands-on introduction to second-generation packaging—from Dev Hub setup and package creation to promoting a release and installing it in an org.",
    events: ["Southeast Dreamin'", "Northeast Dreamin'"],
  },
];

export default function SpeakingPage() {
  return (
    <main className="speaking-page">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/"><span aria-hidden="true">←</span> Portfolio home</a>
      </header>

      <section className="speaking-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div><p className="kicker">Speaking & presentations</p><h1>Ideas tested in the field, then shared with the community.</h1><p>Conference sessions and practical walkthroughs covering Salesforce delivery, developer tools, and the lessons that make complicated work easier to understand.</p></div>
      </section>

      <section className="talks-section">
        {talks.map((talk) => (
          <article className="talk-card" key={talk.href}>
            <a href={talk.href}><img src={talk.image} alt={talk.imageAlt} /></a>
            <div className="talk-card-content">
              <p className="kicker">{talk.category}</p>
              <h2><a href={talk.href}>{talk.title}</a></h2>
              <p>{talk.description}</p>
              <div className="talk-events">{talk.events.map((event) => <span key={event}>{event}</span>)}</div>
              <a className="button button-primary" href={talk.href}>View presentation <span aria-hidden="true">→</span></a>
            </div>
          </article>
        ))}
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
