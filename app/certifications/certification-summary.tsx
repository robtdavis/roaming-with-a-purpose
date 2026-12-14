import { certificationSummary } from "./credentials";

export default function CertificationSummary() {
  return (
    <dl className="certification-summary" aria-label="Certification counts">
      {certificationSummary.map(({ label, count }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{count}</dd>
        </div>
      ))}
    </dl>
  );
}
