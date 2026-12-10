import { describe, expect, it } from "vitest";
import { calcEmi, formatINR, validate } from "./emi";

describe("calcEmi", () => {
  it("matches a known value (10 lakh, 10%, 5 years)", () => {
    const r = calcEmi({ amount: 1_000_000, annualRate: 10, months: 60 });
    expect(r.emi).toBeCloseTo(21247.0, 0);
    expect(r.totalInterest).toBeCloseTo(274819.0, -1);
  });

  it("splits evenly when rate is 0", () => {
    const r = calcEmi({ amount: 120_000, annualRate: 0, months: 12 });
    expect(r.emi).toBe(10_000);
    expect(r.totalInterest).toBe(0);
  });

  it("total payable = emi * months", () => {
    const r = calcEmi({ amount: 500_000, annualRate: 8.5, months: 36 });
    expect(r.totalPayable).toBeCloseTo(r.emi * 36, 6);
  });
});

describe("validate", () => {
  it("accepts good input", () => {
    expect(validate({ amount: "500000", rate: "9", tenure: "5" }, "years")).toEqual({});
  });

  it("flags empty and bad values", () => {
    const e = validate({ amount: "", rate: "-1", tenure: "2.5" }, "years");
    expect(e.amount).toBeDefined();
    expect(e.rate).toBeDefined();
    expect(e.tenure).toBeDefined();
  });

  it("rejects amount 0 and rate over the limit", () => {
    const e = validate({ amount: "0", rate: "41", tenure: "12" }, "months");
    expect(e.amount).toBeDefined();
    expect(e.rate).toBeDefined();
    expect(e.tenure).toBeUndefined();
  });

  it("limits tenure to 50 years in either unit", () => {
    expect(validate({ amount: "1000", rate: "5", tenure: "51" }, "years").tenure).toBeDefined();
    expect(validate({ amount: "1000", rate: "5", tenure: "601" }, "months").tenure).toBeDefined();
    expect(validate({ amount: "1000", rate: "5", tenure: "600" }, "months").tenure).toBeUndefined();
  });
});

describe("formatINR", () => {
  it("uses Indian grouping", () => {
    expect(formatINR(1234567)).toContain("12,34,567");
  });
});
