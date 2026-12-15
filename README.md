# Loan EMI Calculator

A clean, lightweight Loan EMI Calculator built with React and Vite. You enter a loan amount, an annual interest rate, and a loan tenure in months, and it immediately shows your **Monthly EMI** and **Total Interest** payable.

## What It Does

- **Inputs:** Loan Amount (₹), Interest Rate (% per annum), and Tenure (in months).
- **Input Validation:** Checks that every field is filled in with a valid number in the right range (amount greater than 0, interest rate between 0 and 100, and tenure as a whole number of at least 1 month). Errors only appear after you interact with a field.
- **Outputs:** Displays the calculated **Monthly EMI** and **Total Interest** in Indian Rupee (`₹`) formatting, or `—` when any input is invalid.

## How We Built It

Instead of putting all the math, validation, and UI into a single component, we separated the app into small, focused layers so each part is easy to read and maintain:

1. **Pure Math & Rules (`src/domain/`)**
   - `emi.js` handles the standard reducing-balance EMI formula, converts the annual interest rate into a monthly rate, and safely handles the `0%` interest edge case so it never divides by zero.
   - `validation.js` checks the raw text inputs and returns clear, field-level error messages.
   - `formatters.js` formats numbers as `INR` currency using the browser's `Intl.NumberFormat`.

2. **State Management (`src/hooks/`)**
   - `useEmiCalculator.js` keeps track of the form values and which fields the user has touched. It derives validation errors and the final EMI result automatically whenever an input changes.

3. **User Interface (`src/components/` & `src/index.css`)**
   - `EmiCalculator.jsx` brings together the three input fields and the summary card.
   - `InputField.jsx` is a reusable input component with accessible labels, prefixes/suffixes, and inline error messages.
   - `EmiSummary.jsx` displays the Monthly EMI and Total Interest.
   - `index.css` styles the layout using a warm four-color palette: `rgb(203, 112, 135)`, `rgb(237, 190, 202)`, `rgb(255, 214, 220)`, and `rgb(255, 241, 228)`.

## Running the App Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Screenshots

### Default Calculation
![Loan EMI Calculator default state](./screenshots/01-emi-calculator-default.png)

### 0% Interest Rate Edge Case
![Zero percent interest rate calculation](./screenshots/02-zero-interest-edge-case.png)

### Input Validation & Error Handling
![Input validation and inline error messages](./screenshots/03-input-validation-errors.png)

