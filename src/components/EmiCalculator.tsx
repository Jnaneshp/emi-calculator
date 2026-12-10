"use client";

import { useState } from "react";
import { calcEmi, formatINR, validate } from "@/lib/emi";
import styles from "./EmiCalculator.module.css";

type Unit = "years" | "months";

export default function EmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("9.5");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState<Unit>("years");
  const [touched, setTouched] = useState({ amount: false, rate: false, tenure: false });

  const errors = validate({ amount, rate, tenure }, unit);
  const valid = Object.keys(errors).length === 0;
  const result = valid
    ? calcEmi({
        amount: Number(amount),
        annualRate: Number(rate),
        months: unit === "years" ? Number(tenure) * 12 : Number(tenure),
      })
    : null;

  const touch = (name: keyof typeof touched) => setTouched((t) => ({ ...t, [name]: true }));

  return (
    <section className={styles.card} aria-labelledby="emi-title">
      <h2 id="emi-title" className={styles.title}>Loan EMI Calculator</h2>

      <div className={styles.field}>
        <label htmlFor="amount">Loan amount (₹)</label>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          onBlur={() => touch("amount")}
          aria-invalid={touched.amount && !!errors.amount}
        />
        {touched.amount && errors.amount && <p className={styles.error} role="alert">{errors.amount}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="rate">Interest rate (% per year)</label>
        <input
          id="rate"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          onBlur={() => touch("rate")}
          aria-invalid={touched.rate && !!errors.rate}
        />
        {touched.rate && errors.rate && <p className={styles.error} role="alert">{errors.rate}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="tenure">Tenure</label>
        <div className={styles.row}>
          <input
            id="tenure"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            onBlur={() => touch("tenure")}
            aria-invalid={touched.tenure && !!errors.tenure}
          />
          <select aria-label="Tenure unit" value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {touched.tenure && errors.tenure && <p className={styles.error} role="alert">{errors.tenure}</p>}
      </div>

      <div className={styles.result} aria-live="polite">
        {result ? (
          <>
            <div className={styles.emi}>
              <span>Monthly EMI</span>
              <strong>{formatINR(result.emi)}</strong>
            </div>
            <dl className={styles.details}>
              <div><dt>Total interest</dt><dd>{formatINR(result.totalInterest)}</dd></div>
              <div><dt>Total payable</dt><dd>{formatINR(result.totalPayable)}</dd></div>
            </dl>
          </>
        ) : (
          <p className={styles.hint}>Fix the highlighted fields to see your EMI.</p>
        )}
      </div>
    </section>
  );
}
