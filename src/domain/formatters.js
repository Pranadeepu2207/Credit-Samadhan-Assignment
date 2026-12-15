const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

export function formatCurrency(value) {
  if (!Number.isFinite(value)) {
    return '—';
  }
  return currencyFormatter.format(value);
}
