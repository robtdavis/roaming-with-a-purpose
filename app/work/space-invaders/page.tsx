import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Space Invaders LWC | Robert Davis",
  description: "A playable Space Invaders-style arcade game built as a Salesforce Lightning Web Component.",
  openGraph: {
    title: "Space Invaders LWC | Robert Davis",
    description: "A playable arcade experience built inside Salesforce with Lightning Web Components and JavaScript.",
    type: "article",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Space Invaders LWC | Robert Davis",
    description: "A playable arcade experience built inside Salesforce with Lightning Web Components and JavaScript.",
    images: [],
  },
};

const capabilities = [
  ["Component state", "Tracks the player, score, lives, enemies, projectiles, and game status through a responsive component experience."],
  ["Real-time interaction", "Turns keyboard input into immediate movement and firing behavior while keeping the game loop smooth and understandable."],
  ["Collision logic", "Detects hits, removes targets, updates the score, and manages the rules that move the game toward victory or defeat."],
  ["Salesforce-native delivery", "Packages an unexpected interactive experience inside the same Lightning Web Component model used for practical business interfaces."],
];

export default function SpaceInvadersCaseStudy() {
  return (
    <main className="case-study space-case">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Project navigation"><a href="/#work">All work</a><a href="#demo">Demo</a><a className="nav-cta" href="#build">The build</a></nav>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <a className="back-link" href="/#work">← Selected work</a>
          <p className="kicker">Salesforce · LWC · JavaScript · Just for fun</p>
          <h1>Space <em>Invaders</em></h1>
          <p className="case-deck">A playable arcade game built as a Lightning Web Component, proving that Salesforce UI engineering can go well beyond forms, tables, and blue Save buttons.</p>
          <div className="case-tags"><span>Interactive LWC</span><span>Game-state management</span><span>Event-driven UI</span></div>
        </div>
        <aside className="case-summary">
          <p className="case-summary-label">Project brief</p>
          <dl>
            <div><dt>Role</dt><dd>Developer</dd></div>
            <div><dt>Platform</dt><dd>Salesforce</dd></div>
            <div><dt>Interface</dt><dd>Lightning Web Components</dd></div>
            <div><dt>Logic</dt><dd>JavaScript</dd></div>
            <div><dt>Purpose</dt><dd>Experimentation &amp; fun</dd></div>
          </dl>
        </aside>
      </section>

      <section className="video-section" id="demo" aria-labelledby="space-demo-title">
        <div className="case-section-heading dark">
          <p className="kicker">Gameplay demonstration</p>
          <h2 id="space-demo-title">Yes, that is Space Invaders running in Salesforce.</h2>
          <p>The short demonstration shows the component in action: player movement, projectiles, enemies, scoring, and the familiar arcade loop—all delivered through an LWC.</p>
        </div>
        <figure className="video-frame">
          <video controls preload="metadata" playsInline aria-label="Demonstration of the Space Invaders Lightning Web Component running in Salesforce">
            <source src="/videos/space-invaders.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          <figcaption><span>01 / Live component</span><p>A working game is a compact demonstration of state, events, timing, rendering, and interaction—not merely a novelty wearing a Salesforce cloud.</p></figcaption>
        </figure>
      </section>

      <section className="case-intro">
        <p className="section-index">02 / Why build it?</p>
        <div>
          <h2>Serious engineering can still have a sense of humor.</h2>
          <p className="case-lead">Business applications and arcade games share more engineering DNA than they first appear to: both react to user input, maintain state, apply rules, render feedback, and recover cleanly as conditions change.</p>
          <p>Building the game inside Salesforce provided a playful way to exercise those fundamentals while demonstrating the flexibility of Lightning Web Components. It also makes the portfolio more human. Not every useful experiment needs a steering committee and a twelve-tab requirements workbook.</p>
        </div>
      </section>

      <section className="case-section" id="build">
        <div className="case-section-heading dark"><p className="kicker">What it demonstrates</p><h2>A small game with real UI engineering underneath.</h2><p>The result brings together the same component skills used to create responsive, dependable Salesforce business experiences.</p></div>
        <div className="tech-grid space-tech-grid">
          {capabilities.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="critical-note space-note">
        <p className="kicker kicker-light">The practical takeaway</p>
        <h2>Lightning Web Components are an application framework—not merely a form builder.</h2>
        <p>Space Invaders is intentionally playful, but the underlying skills transfer directly to guided workflows, operational consoles, rich visual feedback, and other interaction-heavy Salesforce experiences.</p>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
