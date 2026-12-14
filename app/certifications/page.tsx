import type { Metadata } from "next";
import CertificationSummary from "./certification-summary";
import { additionalCertifications, certificationCount, salesforceCertifications, type Certification } from "./credentials";

const pageTitle = "Professional Certifications | Robert Davis";
const pageDescription = "Explore Robert Davis's Salesforce credentials, Professional Scrum Master I certification, and Microsoft and CompTIA credentials.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
    images: [],
  },
};

function CertificationGrid({ certifications }: { certifications: Certification[] }) {
  return (
    <div className="certification-grid">
      {certifications.map((certification) => (
        <article className={certification.status === "Retired" ? "certification-card retired" : "certification-card"} key={certification.name}>
          <div className="certification-badge"><img src={certification.image} alt="" loading="lazy" /></div>
          <div className="certification-content">
            <div className="certification-meta">
              <span>{certification.category}</span>
              <strong>{certification.status}</strong>
            </div>
            <h3>{certification.href ? (
              <a href={certification.href} target="_blank" rel="noreferrer">{certification.name}</a>
            ) : certification.name}</h3>
            {certification.issued && <p>Issued {certification.issued}</p>}
            {certification.note && <p>{certification.note}</p>}
            {certification.credentialId && <p>Credential ID: {certification.credentialId}</p>}
            {certification.href && <a className="certification-link" href={certification.href} target="_blank" rel="noreferrer">View credential <span aria-hidden="true">↗</span></a>}
            {certification.verification && <a className="certification-link" href={certification.verification} target="_blank" rel="noreferrer">Verify certification <span aria-hidden="true">↗</span></a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function CertificationsPage() {
  return (
    <main className="certifications-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Certifications navigation"><a href="/#work">Selected work</a><a href="https://www.salesforce.com/trailblazer/robertdavis" target="_blank" rel="noreferrer">Trailblazer Profile ↗</a><a className="nav-cta" href="/#contact">Contact</a></nav>
      </header>

      <section className="certifications-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div>
          <a className="back-link" href="/">← Portfolio</a>
          <p className="kicker">Professional certifications</p>
          <h1>Certified across the <em>whole system.</em></h1>
          <p>
            {certificationCount} credentials across Salesforce, Microsoft, CompTIA, and Scrum.org.
            <br />
            <a className="certification-link" href="#additional-certifications">See Scrum and IT certifications</a>
          </p>
        </div>
        <CertificationSummary />
      </section>

      <section className="certifications-section">
        <div className="certifications-heading"><div><p className="kicker">Credential gallery</p><h2>Current Salesforce certification names.</h2></div><p>Explore the Salesforce credentials below. Each badge links to Salesforce credential information; Platform Developer II also includes a verification link.</p></div>
        <CertificationGrid certifications={salesforceCertifications} />
      </section>

      <section className="certifications-section" id="additional-certifications">
        <div className="certifications-heading">
          <h2>Scrum and IT certifications</h2>
          <p>The Microsoft programs shown here have retired. The credentials are part of my certification history.</p>
        </div>
        <CertificationGrid certifications={additionalCertifications} />
      </section>

      <section className="certifications-cta"><div><p className="kicker kicker-light">Verify the full profile</p><h2>See the credentials in Trailhead.</h2></div><a className="button button-secondary" href="https://www.salesforce.com/trailblazer/robertdavis" target="_blank" rel="noreferrer">Open Trailblazer Profile <span aria-hidden="true">↗</span></a></section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
