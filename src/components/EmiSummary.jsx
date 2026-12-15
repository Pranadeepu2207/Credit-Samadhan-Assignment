import { formatCurrency } from '../domain/formatters';

export function EmiSummary({ result }) {
  return (
    <section className="summary-card" aria-live="polite">
      <div className="summary-item summary-item-primary">
        <span className="summary-label">Monthly EMI</span>
        <strong className="summary-value summary-value-primary">
          {result ? formatCurrency(result.monthlyEmi) : '—'}
        </strong>
      </div>
      <div className="summary-item">
        <span className="summary-label">Total Interest</span>
        <strong className="summary-value">
          {result ? formatCurrency(result.totalInterest) : '—'}
        </strong>
      </div>
    </section>
  );
}
