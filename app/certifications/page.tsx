import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salesforce Certifications | Robert Davis",
  description: "Robert Davis's Salesforce certifications across architecture, development, administration, data, AI, Experience Cloud, sales, service, marketing, UX, and business analysis.",
  openGraph: {
    title: "Salesforce Certifications | Robert Davis",
    description: "Eighteen Salesforce credentials supporting hands-on solution architecture and technical leadership.",
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Salesforce Certifications | Robert Davis",
    description: "Eighteen Salesforce credentials supporting hands-on solution architecture and technical leadership.",
    images: [],
  },
};

const certifications = [
  { category: "Platform", name: "Salesforce Certified Platform Development Lifecycle and Deployment Architect", issued: "Oct 2026", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MACCx&oid=00DF0000000gZsu&lastMod=1746781106000", href: "https://trailheadacademy.salesforce.com/certificate/exam-dev-lifecycle---Plat-Arch-202" },
  { category: "Platform", name: "Salesforce Certified Platform Developer II", issued: "September 6, 2026", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000M9w3J&oid=00DF0000000gZsu&lastMod=1746772244000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-dev2---Plat-Dev-301", credentialId: "8106569", verification: "https://sforce.co/verifycerts" },
  { category: "Agentforce", name: "Salesforce Certified Agentforce Specialist", issued: "Dec 2024", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA14b&oid=00DF0000000gZsu&lastMod=1746774124000", href: "https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201" },
  { category: "Data 360", name: "Salesforce Certified Data 360 Consultant", issued: "Aug 2025", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000ZxOq9&oid=00DF0000000gZsu&lastMod=1772523539000", href: "https://trailheadacademy.salesforce.com/certificate/exam-data-cloud---Data-Con-101" },
  { category: "Experience", name: "Salesforce Certified Experience Cloud Consultant", issued: "Feb 2020", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAC4t&oid=00DF0000000gZsu&lastMod=1746777975000", href: "https://trailheadacademy.salesforce.com/certificate/exam-exp-cld-consultant---EX-Con-101" },
  { category: "Marketing", name: "Salesforce Certified Marketing Cloud Engagement Specialist", issued: "Aug 2020", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfCoD&oid=00DF0000000gZsu&lastMod=1783597648000", href: "https://trailheadacademy.salesforce.com/certificate/exam-mc-email---MC-202" },
  { category: "Platform", name: "Salesforce Certified Platform Administrator", issued: "Dec 2017", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAGlB&oid=00DF0000000gZsu&lastMod=17467806380000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-admin---Plat-Admn-201" },
  { category: "Platform", name: "Salesforce Certified Platform Administrator II", issued: "Jun 2019", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA8Sh&oid=00DF0000000gZsu&lastMod=1746780709000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-admin2---Plat-Admn-301" },
  { category: "Platform", name: "Salesforce Certified Platform App Builder", issued: "Jun 2017", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAEmf&oid=00DF0000000gZsu&lastMod=1746780791000", href: "https://trailheadacademy.salesforce.com/certificate/exam-app-builder---Plat-Admn-202" },
  { category: "Platform", name: "Salesforce Certified Platform Developer", issued: "Nov 2016", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA9LY&oid=00DF0000000gZsu&lastMod=1746780949000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-dev1---Plat-Dev-201" },
  { category: "Platform", name: "Salesforce Certified Platform Data Architect", issued: "Mar 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAH9N&oid=00DF0000000gZsu&lastMod=1746780867000", href: "https://trailheadacademy.salesforce.com/certificate/exam-data-architect---Plat-Arch-201" },
  { category: "Platform", name: "Salesforce Certified Platform Sharing and Visibility Architect", issued: "May 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAEwI&oid=00DF0000000gZsu&lastMod=1746781356000", href: "https://trailheadacademy.salesforce.com/certificate/exam-sharing-visibility---Plat-Arch-205" },
  { category: "Platform", name: "Salesforce Certified Application Architect", issued: "May 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA3cf&oid=00DF0000000gZsu&lastMod=1746774357000", href: "https://trailheadacademy.salesforce.com/certificate/exam-app-architect---App-Arch-301" },
  { category: "Platform", name: "Salesforce Certified Platform User Experience Designer", issued: "Mar 2024", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA970&oid=00DF0000000gZsu&lastMod=1746781558000", href: "https://trailheadacademy.salesforce.com/certificate/exam-ux-designer---Plat-UX-101" },
  { category: "Platform", name: "Salesforce Certified Business Analyst", issued: "Dec 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA5ky&oid=00DF0000000gZsu&lastMod=1746775595000", href: "https://trailheadacademy.salesforce.com/certificate/exam-business-analyst---BA-201" },
  { category: "Sales", name: "Salesforce Certified Agentforce Sales Consultant", issued: "Apr 2018", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfCTG&oid=00DF0000000gZsu&lastMod=1783598243000", href: "https://trailheadacademy.salesforce.com/certificate/exam-sales-consultant---Sales-Con-201" },
  { category: "Service", name: "Salesforce Certified Agentforce Service Consultant", issued: "Aug 2018", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfDCP&oid=00DF0000000gZsu&lastMod=1783597792000", href: "https://trailheadacademy.salesforce.com/certificate/exam-service-consultant---Service-Con-201" },
  { category: "Agentforce", name: "Salesforce Certified AI Associate", issued: "", status: "Retired", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000YMdGt&oid=00DF0000000gZsu&lastMod=1770009252000", href: "https://trailhead.salesforce.com/credentials/aiassociate" },
];

export default function CertificationsPage() {
  return (
    <main className="certifications-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Robert Davis home"><span className="brand-mark">RD</span><span>Robert Davis</span></a>
        <nav aria-label="Certifications navigation"><a href="/#work">Selected work</a><a href="https://www.salesforce.com/trailblazer/robertdavis" target="_blank" rel="noreferrer">Trailblazer Profile ↗</a><a className="nav-cta" href="/#contact">Contact</a></nav>
      </header>

      <section className="certifications-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div><a className="back-link" href="/">← Portfolio</a><p className="kicker">Salesforce credentials</p><h1>Certified across the <em>whole system.</em></h1><p>Eighteen credentials spanning architecture, development, administration, data, AI, Experience Cloud, sales, service, marketing, user experience, and business analysis.</p></div>
        <dl><div><dt>17</dt><dd>Active</dd></div><div><dt>1</dt><dd>Retired</dd></div><div><dt>10</dt><dd>Practice areas</dd></div></dl>
      </section>

      <section className="certifications-section">
        <div className="certifications-heading"><div><p className="kicker">Credential gallery</p><h2>Current Salesforce certification names.</h2></div><p>Explore the Salesforce credentials below. Each badge links to Salesforce credential information; Platform Developer II also includes a verification link.</p></div>
        <div className="certification-grid">
          {certifications.map((certification) => (
            <article className={`certification-card ${certification.status === "Retired" ? "retired" : ""}`} key={certification.name}>
              <div className="certification-badge"><img src={certification.image} alt={`${certification.name} badge`} loading="lazy" /></div>
              <div className="certification-content">
                <div className="certification-meta"><span>{certification.category}</span><strong>{certification.status}</strong></div>
                <h3><a href={certification.href} target="_blank" rel="noreferrer">{certification.name}</a></h3>
                {certification.issued ? <p>Issued {certification.issued}</p> : <p>Retired credential</p>}
                {certification.credentialId && <p>Credential ID: {certification.credentialId}</p>}
                <a className="certification-link" href={certification.href} target="_blank" rel="noreferrer">View credential <span aria-hidden="true">↗</span></a>
                {certification.verification && <a className="certification-link" href={certification.verification} target="_blank" rel="noreferrer">Verify certification <span aria-hidden="true">↗</span></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="certifications-cta"><div><p className="kicker kicker-light">Verify the full profile</p><h2>See the credentials in Trailhead.</h2></div><a className="button button-secondary" href="https://www.salesforce.com/trailblazer/robertdavis" target="_blank" rel="noreferrer">Open Trailblazer Profile <span aria-hidden="true">↗</span></a></section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><a href="/">Return to portfolio ↑</a></footer>
    </main>
  );
}
