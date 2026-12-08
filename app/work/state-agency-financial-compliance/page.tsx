import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Microsoft Dynamics to Salesforce Migration | Robert Davis",
  description:
    "How a state agency moved a decade of financial compliance history from Microsoft Dynamics to Salesforce and brought routine updates in-house.",
};

export default function StateAgencyFinancialCompliancePage() {
  return (
    <main className="case-study">
      <header className="work-header">
        <a className="brand" href="/" aria-label="Robert Davis portfolio home">
          <span className="brand-mark">RD</span>
          <span>Robert Davis</span>
        </a>
        <a className="back-link" href="/#case-studies">Enterprise case studies</a>
      </header>

      <section className="case-hero">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="case-hero-copy">
          <p className="kicker">Enterprise case study</p>
          <h1>A state agency brought financial compliance management <em>in-house with Salesforce.</em></h1>
          <p className="case-deck">
            A state agency relied on outside consultants to maintain its on-premises
            Microsoft Dynamics CRM. After moving approximately 100,000 records spanning
            ten years to Salesforce, agency staff could add a new reporting year to the
            public website, update filing fee rules, and monitor outstanding balances
            directly in Salesforce. Local governments could also submit documents through
            the portal, replacing email submissions.
          </p>
        </div>
        <aside className="case-summary" aria-label="Project summary">
          <dl>
            <div><dt>Client</dt><dd>State agency supporting local government financial compliance</dd></div>
            <div><dt>My role</dt><dd>Salesforce solution design and data migration design</dd></div>
            <div><dt>Platform</dt><dd>Microsoft Dynamics, Salesforce, and an accounting system connected via SOAP</dd></div>
          </dl>
        </aside>
      </section>

      <section className="case-section" aria-labelledby="challenge">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="challenge">Business challenge</h2>
          <p>
            A state agency helps local governments, school districts, and special-purpose
            districts meet statutory requirements for budgets, financial reporting, and audits.
            It used on-premises Microsoft Dynamics to track compliance information and relied
            on an outside consulting firm to maintain the system.
          </p>
          <p>
            The agency wanted a cloud platform to simplify upgrades and security maintenance,
            bring day-to-day administration in-house, and give staff more control over the data
            they tracked.
          </p>
        </div>
      </section>

      <section className="product-evidence" aria-labelledby="architecture">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="architecture">Architecture decisions</h2>
          <p>
            I designed how the data would move from Dynamics to Salesforce. The agency chose
            what to retain, and the migration team executed the transfer. Where Dynamics stored
            repeated entries in separate fields, I designed related Salesforce objects so each
            entry could be stored as its own record. We standardized naming, reviewed which
            legacy fields were still in use, and mapped the retained data object by object.
          </p>
          <p>
            We used Salesforce Flow where practical and configured standard Lightning record
            pages with dynamic visibility for different user groups. We stored delinquency
            follow-up intervals in Custom Metadata so the agency could adjust due dates through
            configuration. We used the Business Rules Engine for filing fee calculations and
            built a reusable Lightning web component that could display different
            Visualforce-rendered PDFs through a page setting.
          </p>
          <p>
            We integrated Salesforce with the agency’s accounting system via SOAP to exchange
            updates and make outstanding balances available in Salesforce.
          </p>
        </div>
      </section>

      <section className="case-section" aria-labelledby="results">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="results">Results</h2>
          <p><strong>Preserved about ten years of history.</strong> The team migrated approximately 100,000 records. About nine agency accountants reconciled record counts, reviewed reports, and checked relationships between migrated records.</p>
          <p><strong>Moved document submissions from email to the portal.</strong> Local governments could upload files directly, and staff could update the associated records through Salesforce Flow.</p>
          <p><strong>Made public reporting easier to maintain.</strong> Staff could add a reporting year to the website by updating a configurable table filter and remove reports from public view when needed.</p>
          <p><strong>Brought fee updates in-house.</strong> Staff could update filing fee rules for financial and audit reports by report type and applicable legislative year.</p>
          <p><strong>Made outstanding balances visible in Salesforce.</strong> Staff could monitor amounts due directly alongside their compliance work.</p>
        </div>
      </section>
    </main>
  );
}
