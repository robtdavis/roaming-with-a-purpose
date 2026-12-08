import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier Onboarding and Service History | Robert Davis",
  description:
    "How I designed and built a Salesforce solution that connected carrier registration, signed agreements, purchase history, and support cases.",
};

const carrierProcesses = [
  {
    id: "before",
    title: "Before",
    platform: "Smartsheet",
    steps: [
      "Carrier submits a public registration form",
      "Submission goes to a sheet based on carrier type",
      "Smartsheet sends emails when criteria are met",
      "Staff pull information across sheets for reporting",
    ],
    service: "Support cases were tracked in separate spreadsheets.",
  },
  {
    id: "after",
    title: "After",
    platform: "Salesforce",
    steps: [
      "Carrier registers through Experience Cloud",
      "Staff track the sale on a Salesforce opportunity",
      "Carrier signs the agreement through DocuSign",
      "Opportunity closes and Flow updates the account",
    ],
    service: "Staff can see purchases, signed agreements, and support cases from the account.",
  },
];

export default function CarrierOnboardingPage() {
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
          <h1>Bringing carrier sales and service history <em>together in Salesforce.</em></h1>
          <p className="case-deck">
            A legal services firm brought carrier registration, signed agreements,
            purchase history, and support cases into one account view for its
            international operations in the United States and Canada.
          </p>
        </div>
        <aside className="case-summary" aria-label="Project summary">
          <dl>
            <div><dt>Client</dt><dd>Legal services firm serving specialized transportation carriers in the United States and Canada</dd></div>
            <div><dt>My role</dt><dd>I designed and built the Salesforce solution.</dd></div>
            <div><dt>Platform</dt><dd>Sales Cloud, Service Cloud, Experience Cloud, and DocuSign</dd></div>
          </dl>
        </aside>
      </section>

      <section className="case-section" aria-labelledby="challenge">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="challenge">Business challenge</h2>
          <p>
            The firm managed information for roughly 6,000 carriers across the
            United States and Canada and typically received about 30 registrations
            per month. Carriers registered through a public Smartsheet form. Submissions went
            to a sheet based on one of two carrier types, and Smartsheet sent emails
            when records met certain criteria. Staff used multiple sheets for
            reporting and kept account information and support cases in separate spreadsheets.
          </p>
          <p>
            The firm’s spreadsheet-based process could no longer keep pace with
            growing carrier and transaction volumes. Staff needed a relational data model that could retain purchase
            history, bring sales and service information together, and support
            reporting on business performance and return on investment. The firm
            also wanted to nurture prospective registrants and keep customers
            informed about new products and services.
          </p>
        </div>
      </section>

      <section className="product-evidence" aria-labelledby="architecture">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="architecture">Architecture and design</h2>
          <p>
            Carriers registered through an Experience Cloud site that submitted
            their information directly to Salesforce. I designed the account to
            show current carrier information and used related opportunities,
            products, and assets to preserve sales history. Price books supported
            additional offerings as the firm grew. Opportunity Contact Roles
            captured the people involved in each purchase, and forms drew on
            information already in Salesforce.
          </p>
          <p>
            Sales Path guided staff through the opportunity stages. DocuSign sent
            agreements for signature and updated the opportunity when the
            agreement was signed. When the opportunity closed, a record-triggered
            Flow updated the relevant account fields. Nightly Batch Apex jobs
            monitored signature progress and where carriers stood in the pipeline.
            Flow and Apex also supported scheduled notifications to internal departments.
          </p>
        </div>
      </section>

      <section className="case-section carrier-process-section" aria-labelledby="process-title">
        <h2 id="process-title">The carrier workflow before and after</h2>
        <figure className="carrier-process">
          <div className="carrier-process-grid">
            {carrierProcesses.map(({ id, title, platform, steps, service }) => (
              <section className={`carrier-process-card carrier-process-${id}`} aria-labelledby={`process-${id}`} key={id}>
                <h3 id={`process-${id}`}>{title}<span>{platform}</span></h3>
                <ol className="carrier-process-steps">
                  {steps.map((step) => <li key={step}><span>{step}</span></li>)}
                </ol>
                <p className="carrier-process-service">{service}</p>
              </section>
            ))}
          </div>
          <figcaption>
            When a former customer returned, staff could open the account to see
            what the carrier had bought before, where the new agreement stood,
            and whether any support cases were still open.
          </figcaption>
        </figure>
      </section>

      <aside className="case-section" aria-labelledby="carrier-design-decision">
        <div className="case-section-heading carrier-case-copy carrier-design-decision">
          <h2 id="carrier-design-decision">Design decision</h2>
          <h3>Keep the account current and preserve sales history</h3>
          <p>
            I used the account to show the latest carrier information and kept
            the details of each sale in related opportunities, products, assets,
            and signed agreements. Staff could see where a carrier stood today
            and trace what they had purchased over time.
          </p>
        </div>
      </aside>

      <section className="case-section" aria-labelledby="carrier-architecture-decision">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="carrier-architecture-decision">Architecture decision</h2>
          <p>
            I led the design of the Experience Cloud portal for carrier onboarding.
            We needed carriers to submit and update their own information while
            keeping internal compliance reviews private. I worked with the onboarding
            and compliance teams to decide what carriers could see, what they could
            change, and which steps required staff approval. We designed the portal
            so carriers could correct their submissions directly while staff retained
            control of the approval process in Salesforce.
          </p>
        </div>
      </section>

      <section className="case-section" aria-labelledby="outcome">
        <div className="case-section-heading carrier-case-copy">
          <h2 id="outcome">What changed after launch</h2>
          <p>
            Staff could start from the account and see what a carrier had bought,
            when a subscription began or expired, who made the purchase decision,
            and which signed DocuSign agreement went with each opportunity. They
            could also review open and resolved support cases and related email
            correspondence from the same account.
          </p>
          <p>
            When a former customer returned, staff could see prior subscriptions,
            the status of the current opportunity, and any open service issues
            from one place. The firm could also track customer training, on-site
            visits, and outreach that had previously lived in separate spreadsheets.
          </p>
          <h3>Room to scale and grow</h3>
          <p>
            Salesforce gave the firm room to handle more carriers and transactions
            across both countries and add new products as the business grew. The
            shared customer data also gave the firm a foundation for marketing
            campaigns that could guide prospects through registration and keep
            existing clients informed about the firm’s latest activities,
            products, and services. Those campaigns could help bring in new clients
            and improve the return on the firm’s marketing investment.
          </p>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} Robert Davis</span><span>Salesforce architecture with purpose.</span></footer>
    </main>
  );
}
