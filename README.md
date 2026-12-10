# Loan EMI Calculator

A small loan EMI calculator built with React (Next.js, TypeScript). You enter the loan amount, interest rate and tenure, and it shows the monthly EMI, total interest and total amount payable.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # unit tests
npm run build   # production build
```

## How it works

EMI formula:

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

- `P` = loan amount
- `r` = monthly rate = yearly rate / 12 / 100
- `n` = tenure in months

Total payable is `EMI * n` and total interest is `total payable - P`. If the rate is 0 the formula divides by zero, so that case is handled separately as `P / n`.

## Validation

- Amount: required, more than 0, up to ₹10 crore
- Rate: required, 0 to 40 % per year
- Tenure: required, whole number, at least 1, max 50 years (can be given in years or months)

Errors show under the field after you leave it, and the result only appears when all three inputs are valid.

## Project layout

- `src/lib/emi.ts` – the calculation, validation and ₹ formatting (no React in here)
- `src/lib/emi.test.ts` – tests for the above (Vitest)
- `src/components/EmiCalculator.tsx` – the component

## Notes

I kept the maths in a plain function away from the component so it is easy to test. Amounts are shown rounded to the nearest rupee, but the calculation itself uses the unrounded values. I checked it against a known case: ₹10,00,000 at 10 % for 5 years gives an EMI of about ₹21,247.

Things I would add with more time: a month-by-month repayment table, and a chart for principal vs interest.
