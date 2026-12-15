export function validateEmiInputs({ amount, rate, tenure }) {
  const errors = {};

  if (amount.trim() === '') {
    errors.amount = 'Loan amount is required.';
  } else {
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      errors.amount = 'Enter a valid amount greater than 0.';
    }
  }

  if (rate.trim() === '') {
    errors.rate = 'Interest rate is required.';
  } else {
    const parsedRate = Number(rate);
    if (!Number.isFinite(parsedRate) || parsedRate < 0 || parsedRate > 100) {
      errors.rate = 'Enter a rate between 0 and 100.';
    }
  }

  if (tenure.trim() === '') {
    errors.tenure = 'Tenure is required.';
  } else {
    const parsedTenure = Number(tenure);
    if (!Number.isInteger(parsedTenure) || parsedTenure < 1) {
      errors.tenure = 'Enter a whole number of months (at least 1).';
    }
  }

  return errors;
}
