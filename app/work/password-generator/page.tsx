import type { Metadata } from "next";

const imageUrl = "https://robert-davis-portfolio.rdavis7408gmail-com.chatgpt.site/images/password-generator/password-generator.png";

export const metadata: Metadata = {
  title: "Password Generator LWC | Robert Davis",
  description: "A secure client-side password generator built as a Salesforce Lightning Web Component for Salesforce and Experience Cloud.",
  openGraph: {
    title: "Password Generator LWC | Robert Davis",
    description: "Configurable password generation, strength feedback, and privacy-first client-side execution in Salesforce.",
    type: "article",
    images: [{ url: imageUrl, width: 2048, height: 1283, alt: "Secure Password Generator Lightning Web Component" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Password Generator LWC | Robert Davis",
    description: "A privacy-first password generator built for Salesforce and Experience Cloud.",
    images: [imageUrl],
  },
};

const features = [
  ["Configurable rules", "Choose a length from 8 to 30 characters and include uppercase, lowercase, numbers, and symbols with adjustable minimum counts."],
  ["Useful feedback", "A strength indicator explains the result using the score, length, and number of selected character types."],
  ["Practical controls", "Generate another password, show or hide the value, exclude ambiguous characters, and copy the result with one action."],
  ["Accessible and responsive", "Keyboard controls, accessible labels, and a layout that adapts across desktop and mobile experiences."],
];

const privacy = [
  "No Apex calls",
  "No Salesforce record access",
  "No password storage",
  "No browser or Salesforce logging",
];

export default function PasswordGeneratorCaseStudy() {
  return (
    <main className="case-study password-case">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Project navigation"><a href="/#work">All work</a><a href="#product">Product</a><a className="nav-cta" href="#source">Source code</a></nav>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <a className="back-link" href="/#work">← Selected work</a>
          <p className="kicker">Salesforce · LWC · Experience Cloud · Security</p>
          <h1>Password <em>Generator</em></h1>
          <p className="case-deck">A secure, configurable password generator that runs entirely in the browser and can be placed on Salesforce or public Experience Cloud pages.</p>
          <div className="case-tags"><span>Client-side generation</span><span>No password storage</span><span>Accessible UI</span></div>
        </div>
        <aside className="case-summary">
          <p className="case-summary-label">Project brief</p>
          <dl>
            <div><dt>Role</dt><dd>Developer</dd></div>
            <div><dt>Platform</dt><dd>Salesforce</dd></div>
            <div><dt>Interface</dt><dd>Lightning Web Components</dd></div>
            <div><dt>Logic</dt><dd>Client-side JavaScript</dd></div>
            <div><dt>Targets</dt><dd>Lightning &amp; Experience Cloud</dd></div>
          </dl>
        </aside>
      </section>

      <section className="product-evidence" id="product" aria-labelledby="password-product-title">
        <div className="case-section-heading dark">
          <p className="kicker">Product experience</p>
          <h2 id="password-product-title">Strong passwords without sending them anywhere.</h2>
          <p>The component combines precise password rules with immediate strength feedback, show-or-hide controls, regeneration, and one-click copying.</p>
        </div>
        <figure className="product-shot product-shot-primary">
          <a href="/images/password-generator/password-generator.png" target="_blank" rel="noreferrer" aria-label="Open full-size Password Generator screenshot">
            <img src="/images/password-generator/password-generator.png" alt="Password Generator LWC showing a 16-character strong password, strength meter, and character-type controls" />
          </a>
          <figcaption><span>01 / Configurable generation</span><p>A 16-character password using uppercase, lowercase, numbers, and symbols, with minimum counts and a clear strength assessment visible before copying.</p></figcaption>
        </figure>
      </section>

      <section className="case-intro">
        <p className="section-index">02 / Design goal</p>
        <div>
          <h2>Make the secure choice easy—and keep the password private.</h2>
          <p className="case-lead">Password tools should help users create stronger credentials without quietly creating another place where those credentials could be exposed.</p>
          <p>This component generates every password inside the user’s browser. It does not call Apex, read or write Salesforce records, store generated values, or send passwords back to Salesforce. That architecture makes it suitable for authenticated Lightning pages as well as public Experience Cloud experiences.</p>
        </div>
      </section>

      <section className="case-section tech-section">
        <div className="case-section-heading dark"><p className="kicker">Component capabilities</p><h2>Configurable without becoming complicated.</h2></div>
        <div className="tech-grid">
          {features.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="privacy-section">
        <div><p className="kicker kicker-light">Privacy boundary</p><h2>The generated password stays with the user.</h2><p>The component deliberately avoids server-side processing and persistent data pathways.</p></div>
        <ul>{privacy.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="project-links" id="source">
        <div><p className="kicker">Project link</p><h2>Inspect the implementation.</h2><p>The public repository includes the Lightning Web Component, Experience Cloud targets, feature documentation, and deployment guidance.</p></div>
        <div className="project-link-list">
          <a href="https://github.com/robtdavis/password-generator-lwc" target="_blank" rel="noreferrer"><span>View public repository</span><strong>Source code ↗</strong></a>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
