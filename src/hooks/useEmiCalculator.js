import { useMemo, useState } from 'react';
import { calculateEmi } from '../domain/emi';
import { validateEmiInputs } from '../domain/validation';

const INITIAL_VALUES = {
  amount: '500000',
  rate: '8.5',
  tenure: '24',
};

const INITIAL_TOUCHED = {
  amount: false,
  rate: false,
  tenure: false,
};

export function useEmiCalculator() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);

  const allErrors = useMemo(() => validateEmiInputs(values), [values]);

  const visibleErrors = useMemo(
    () => ({
      amount: touched.amount ? allErrors.amount : undefined,
      rate: touched.rate ? allErrors.rate : undefined,
      tenure: touched.tenure ? allErrors.tenure : undefined,
    }),
    [allErrors, touched]
  );

  const result = useMemo(() => {
    if (Object.keys(allErrors).length > 0) {
      return null;
    }

    return calculateEmi({
      principal: Number(values.amount),
      annualRate: Number(values.rate),
      tenureMonths: Number(values.tenure),
    });
  }, [allErrors, values]);

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }

  function handleBlur(field) {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }

  return {
    values,
    errors: visibleErrors,
    result,
    handleChange,
    handleBlur,
  };
}
