export type EmiInput = {
  amount: number; // loan amount in rupees
  annualRate: number; // interest rate, percent per year
  months: number; // tenure in months
};

export type EmiResult = {
  emi: number;
  totalInterest: number;
  totalPayable: number;
};

export const LIMITS = {
  maxAmount: 100_000_000, // 10 crore
  maxRate: 40,
  maxMonths: 600, // 50 years
};

// Returns an error message per field. Empty object means the input is fine.
export function validate(raw: { amount: string; rate: string; tenure: string }, unit: "years" | "months") {
  const errors: { amount?: string; rate?: string; tenure?: string } = {};

  const amount = Number(raw.amount);
  if (raw.amount.trim() === "" || Number.isNaN(amount)) errors.amount = "Enter the loan amount";
  else if (amount <= 0) errors.amount = "Amount must be more than 0";
  else if (amount > LIMITS.maxAmount) errors.amount = "Amount can't be more than ₹10 crore";

  const rate = Number(raw.rate);
  if (raw.rate.trim() === "" || Number.isNaN(rate)) errors.rate = "Enter the interest rate";
  else if (rate < 0) errors.rate = "Rate can't be negative";
  else if (rate > LIMITS.maxRate) errors.rate = `Rate can't be more than ${LIMITS.maxRate}%`;

  const tenure = Number(raw.tenure);
  if (raw.tenure.trim() === "" || Number.isNaN(tenure)) errors.tenure = "Enter the tenure";
  else if (!Number.isInteger(tenure) || tenure < 1) errors.tenure = "Tenure must be a whole number, at least 1";
  else if ((unit === "years" ? tenure * 12 : tenure) > LIMITS.maxMonths) errors.tenure = "Tenure can't be more than 50 years";

  return errors;
}

// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1), r = monthly rate
export function calcEmi({ amount, annualRate, months }: EmiInput): EmiResult {
  const r = annualRate / 12 / 100;
  const emi = r === 0 ? amount / months : (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayable = emi * months;
  return { emi, totalInterest: totalPayable - amount, totalPayable };
}

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}
