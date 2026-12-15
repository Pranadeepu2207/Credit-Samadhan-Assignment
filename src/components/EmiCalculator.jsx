import { useEmiCalculator } from '../hooks/useEmiCalculator';
import { EmiSummary } from './EmiSummary';
import { InputField } from './InputField';

export function EmiCalculator() {
  const { values, errors, result, handleChange, handleBlur } =
    useEmiCalculator();

  return (
    <section className="calculator-card" aria-labelledby="calculator-title">
      <header className="calculator-header">
        <h1 id="calculator-title" className="calculator-title">
          Loan EMI Calculator
        </h1>
      </header>

      <div className="calculator-body">
        <form
          className="calculator-form"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <InputField
            id="loan-amount"
            label="Loan Amount"
            value={values.amount}
            onChange={(val) => handleChange('amount', val)}
            onBlur={() => handleBlur('amount')}
            error={errors.amount}
            prefix="₹"
            placeholder="500000"
          />

          <InputField
            id="interest-rate"
            label="Interest Rate (p.a.)"
            value={values.rate}
            onChange={(val) => handleChange('rate', val)}
            onBlur={() => handleBlur('rate')}
            error={errors.rate}
            suffix="%"
            placeholder="8.5"
          />

          <InputField
            id="loan-tenure"
            label="Tenure (Months)"
            value={values.tenure}
            onChange={(val) => handleChange('tenure', val)}
            onBlur={() => handleBlur('tenure')}
            error={errors.tenure}
            suffix="mo"
            placeholder="24"
          />
        </form>

        <EmiSummary result={result} />
      </div>
    </section>
  );
}
