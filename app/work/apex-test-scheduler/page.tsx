import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apex Test Scheduler | Robert Davis",
  description: "Schedule Apex tests in Salesforce, manage schedules, review execution history, and receive email summaries. Available as an MIT-licensed unlocked package.",
  openGraph: { title: "Apex Test Scheduler | Robert Davis", description: "Scheduled Apex testing with a Lightning interface and completion emails.", images: [] },
  twitter: { card: "summary", title: "Apex Test Scheduler | Robert Davis", description: "Scheduled Apex testing with a Lightning interface and completion emails.", images: [] },
};

const capabilities = [
  { title: "Schedule and manage", description: "Run all Apex test classes or a selected set. Choose days and a run time, see existing schedules and their next run, and select a schedule to edit, deactivate, or delete." },
  { title: "Review execution", description: "Start a run on demand and review recent execution history, completion status, and total, passed, and failed test counts in the same Lightning interface." },
  { title: "Receive a summary", description: "Send completion summaries to configured recipients, including the run status, timing, and test results. Email delivery depends on the org’s sender and deliverability settings." },
];

export default function ApexTestSchedulerPage() {
  return (
    <main className="work-page scheduler-project">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <a className="back-link" href="/#work"><span aria-hidden="true">←</span> All projects</a>
      </header>
      <section className="work-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="work-hero-inner">
          <p className="kicker">Newest project · Apex Test Scheduler</p>
          <h1>Keep Apex testing on schedule.</h1>
          <p className="work-hero-intro">A Salesforce application that brings recurring test runs, schedule management, execution history, and completion emails into one Lightning experience.</p>
          <div className="work-meta" aria-label="Project technologies"><span>Apex</span><span>Lightning Web Components</span><span>Unlocked package</span><span>MIT license</span></div>
          <div className="hero-actions"><a className="button button-primary" href="#install">Install the package</a><a className="button button-secondary" href="https://github.com/robtdavis/test-class-scheduler" target="_blank" rel="noreferrer">View source ↗</a></div>
        </div>
      </section>
      <section className="scheduler-gallery" aria-labelledby="app-title">
        <p className="kicker">Inside the app</p>
        <h2 id="app-title">Schedules and results in one place.</h2>
        <p>See what is scheduled, adjust its configuration, run tests now, and review recent results without leaving the app.</p>
        <figure><a href="/images/projects/apex-test-scheduler-app.png" target="_blank" rel="noreferrer" aria-label="Open full-size Apex Test Scheduler application screenshot"><img src="/images/projects/apex-test-scheduler-app.png" width="1920" height="917" alt="Apex Test Scheduler showing an existing daily schedule, schedule configuration controls, and recent execution history." /></a><figcaption>The Lightning app with schedule management and recent execution history. Select the image to view it full size.</figcaption></figure>
        <h2>Email results at a glance.</h2>
        <p>The completion notification summarizes the run. This example shows a successful run with 62 tests passed; coverage is reported as unavailable when Tooling API access is not configured.</p>
        <figure><a href="/images/projects/apex-test-scheduler-email.png" target="_blank" rel="noreferrer" aria-label="Open full-size test completion email screenshot"><img src="/images/projects/apex-test-scheduler-email.png" width="1443" height="439" loading="lazy" alt="Apex Test Scheduler completion email showing a successful run with 62 total tests, 62 passed, and zero failed." /></a><figcaption>Example completion email from a Salesforce test org.</figcaption></figure>
      </section>
      <section className="project-notes" aria-labelledby="capabilities-title">
        <div className="notes-heading"><div><p className="kicker">What it does</p><h2 id="capabilities-title">A repeatable testing routine.</h2></div><p>Built with Apex and Lightning Web Components to make scheduled testing visible and manageable for Salesforce teams.</p></div>
        <div className="note-grid">{capabilities.map((item, index) => <article className="note-card" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section className="project-links" id="install">
        <div><p className="kicker">Install and explore</p><h2>Try Apex Test Scheduler.</h2><p>Choose the installation link for your Salesforce environment. After installation, assign the Test Scheduler Admin permission set and open Apex Test Scheduler from the App Launcher. The repository includes setup instructions and the MIT license.</p></div>
        <div className="project-link-list">
          <a href="https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000L5cbAAC" target="_blank" rel="noreferrer"><span>Install in a production org</span><strong>Production installation ↗</strong></a>
          <a href="https://test.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000L5cbAAC" target="_blank" rel="noreferrer"><span>Install in a sandbox</span><strong>Sandbox installation ↗</strong></a>
          <a href="https://github.com/robtdavis/test-class-scheduler" target="_blank" rel="noreferrer"><span>Source code, setup, and MIT license</span><strong>GitHub repository ↗</strong></a>
        </div>
      </section>
      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
