import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Communication Center | Robert Davis",
  description: "A Salesforce unlocked package for scheduled announcements and searchable FAQs, with content managed through Salesforce records.",
  openGraph: {
    title: "Communication Center | Robert Davis",
    description: "Project updates and practical answers, inside Salesforce.",
    images: [{ url: "https://crmwonders.com/images/communication-center/application.png", width: 1238, height: 916, alt: "Communication Center in Salesforce with an announcement and searchable FAQ accordion" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Communication Center | Robert Davis",
    description: "Project updates and practical answers, inside Salesforce.",
    images: ["https://crmwonders.com/images/communication-center/application.png"],
  },
};

const capabilities = [
  { title: "Announcements with a window", description: "Publish project milestones, rollout notices, and reminders using optional start and end dates. Configure display order and use carousel keys to show different content in different placements." },
  { title: "Answers users can find", description: "A searchable FAQ accordion brings questions and rich-text answers together, with category filtering, sorting, and optional category grouping. Only active FAQs appear." },
  { title: "Content administrators can maintain", description: "Manage announcements and FAQs through Salesforce records in the supplied Comms App. Routine content updates require no code deployment." },
  { title: "Flexible Lightning placement", description: "Both components can be added to Lightning App, Home, and Record Pages. Configure the carousel image height, slide limit, and refresh interval in Lightning App Builder." },
];
const screenshots = [
  { file: "multiple-slides.png", title: "Multiple slides with manual navigation", alt: "Communication Center carousel showing a Project Kick-Off image beside a heading and description, previous and next arrows, Slide 1 of 2, and two position indicators above searchable FAQs", description: "A two-slide carousel shows previous and next controls, a Slide 1 of 2 label, and position indicators. This example combines an image with a heading and description, while multiple FAQ answers stay expanded below." },
  { file: "application.png", title: "The user experience", alt: "Salesforce Communications Center showing a Project Successfully Up and Running announcement above searchable FAQs, category and sorting controls, and an expanded answer", description: "An announcement and categorized FAQs share the same Lightning page. Search, category, and sort controls help users find answers without leaving Salesforce." },
  { file: "slide-configuration.png", title: "Administrator content management", alt: "Communication Slide record in Salesforce showing content, image and link fields, activation, scheduling, carousel key, and display order", description: "The slide record separates content, destination links, and scheduling. Administrators can prepare a draft, choose its placement and order, and activate it when ready." },
];
const safeguards = [
  { title: "Access follows Salesforce permissions", description: "Separate Viewer and Editor permission sets support each feature. Slide records use Private sharing, so readers also need appropriate record access. FAQ records use Public Read/Write internal sharing, with object and field permissions still controlling access." },
  { title: "Clear application boundaries", description: "The carousel separates its LWC presentation, Apex controller, service rules, and selector. The README documents sharing enforcement, CRUD/FLS checks, and user-mode queries." },
  { title: "Deliberate content handling", description: "Slide descriptions display as plain text. Image and destination URLs must use HTTPS, and image-only active slides require alternative text. Navigation is manual, with no automatic rotation." },
];

export default function CommunicationCenterPage() {
  return (
    <main className="case-study user-access-case">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/#work"><span aria-hidden="true">←</span> All projects</a>
      </header>
      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <p className="kicker">Selected work · Communication Center</p>
          <h1>Keep people informed. <em>Put answers within reach.</em></h1>
          <p className="case-deck">Communication Center brings project announcements and frequently asked questions into Salesforce. Two Lightning Web Components give users a place to see what is changing and find practical answers, while administrators manage the content through familiar Salesforce records.</p>
          <div className="case-tags" aria-label="Communication Center technologies"><span>Lightning Web Components</span><span>Apex</span><span>Salesforce records</span><span>Unlocked package</span></div>
        </div>
        <aside className="case-summary" aria-label="Project summary">
          <p className="case-summary-label">Solution snapshot</p>
          <dl><div><dt>Role</dt><dd>Architecture · Apex · LWC</dd></div><div><dt>Focus</dt><dd>User communication &amp; adoption</dd></div><div><dt>Experience</dt><dd>Announcements + searchable FAQs</dd></div><div><dt>Delivery</dt><dd>Open-source unlocked package</dd></div></dl>
        </aside>
      </section>
      <section className="product-evidence" aria-labelledby="product-title">
        <div className="case-section-heading dark"><p className="kicker">Inside the application</p><h2 id="product-title">From an administrator’s update to a user’s answer.</h2><p>Actual Salesforce screenshots show the user experience and the records behind it. Open any image to inspect it at full size.</p></div>
        {screenshots.map(shot => <figure className="product-shot" key={shot.file}><a href={`/images/communication-center/${shot.file}`} target="_blank" rel="noreferrer" aria-label={`Open ${shot.title} screenshot at full size`}><img src={`/images/communication-center/${shot.file}`} alt={shot.alt} width={1238} height={916} loading="lazy" /></a><figcaption><span>{shot.title}</span><p>{shot.description}</p></figcaption></figure>)}
      </section>
      <section className="case-section" aria-labelledby="capabilities-title">
        <div className="case-section-heading dark"><p className="kicker">Capabilities</p><h2 id="capabilities-title">Communication that fits the working day.</h2></div>
        <div className="tech-grid">{capabilities.map((item, index) => <article key={item.title}><span className="section-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section className="privacy-section" aria-labelledby="architecture-title">
        <div><p className="kicker kicker-light">Architecture &amp; controls</p><h2 id="architecture-title">Simple content editing, explicit access.</h2><p>Separate custom objects hold slide and FAQ content. Content management stays in Salesforce, while the components handle presentation, navigation, and discovery.</p></div>
        <div className="safeguard-list">{safeguards.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
      </section>
      <section className="case-section" aria-labelledby="setup-title">
        <div className="case-section-heading dark"><p className="kicker">Deployment notes</p><h2 id="setup-title">Configure the content, placement, and access.</h2><p>Assign the relevant permission sets, configure slide sharing, and add the components to a Lightning page or use the supplied Communications Center App Page. Slides reference image URLs; image hosting and any required Content Security Policy configuration remain org responsibilities.</p><p>The carousel also declares Experience Cloud targets, but end-to-end site behavior has not been tested. Guest access is not supported. The repository documents these boundaries and setup steps.</p></div>
      </section>
      <section className="project-links">
        <div><p className="kicker">Explore the project</p><h2>Review the source. Try it in a sandbox.</h2><p>The repository lists released unlocked package version 0.1.0.1. Package installation has not yet been tested; validate it in a sandbox before production use.</p></div>
        <div className="project-link-list">
          <a href="https://github.com/robtdavis/communication-center" target="_blank" rel="noreferrer"><span>View source &amp; documentation on GitHub</span><strong aria-hidden="true">↗</strong></a>
          <a href="https://test.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000XHQHAA4" target="_blank" rel="noreferrer"><span>Install in a Salesforce sandbox</span><strong aria-hidden="true">↗</strong></a>
          <a href="https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000XHQHAA4" target="_blank" rel="noreferrer"><span>Install in production / Developer Edition</span><strong aria-hidden="true">↗</strong></a>
        </div>
      </section>
      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
