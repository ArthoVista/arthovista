import { describe, expect, it } from "vitest";
import {
  EMI_LIMITS,
  calculateEmi,
  formatCompactINR,
  formatINR,
  validateEmiInputs,
} from "./emiCalculator";
import { recommendSchemes } from "./schemeRecommendations";

describe("emiCalculator", () => {
  it("calculates standard reducing-balance EMI accurately", () => {
    const res = calculateEmi({
      principal: 1000000,
      annualRate: 12,
      tenure: 5,
      tenureUnit: "years",
    });
    expect(res).not.toBeNull();
    expect(res.totalMonths).toBe(60);
    expect(res.monthlyEmi).toBe(22244);
    expect(res.totalRepayment).toBeGreaterThan(1000000);
    expect(res.totalInterest).toBe(res.totalRepayment - res.principal);
  });

  it("handles zero-interest loans separately", () => {
    const res = calculateEmi({
      principal: 120000,
      annualRate: 0,
      tenure: 12,
      tenureUnit: "months",
    });
    expect(res).not.toBeNull();
    expect(res.monthlyEmi).toBe(10000);
    expect(res.totalInterest).toBe(0);
    expect(res.totalRepayment).toBe(120000);
  });

  it("validates min/max boundaries for principal, rate, and tenure", () => {
    expect(validateEmiInputs({ principal: 49999, annualRate: 10.5, tenure: 5, tenureUnit: "years" }).valid).toBe(false);
    expect(validateEmiInputs({ principal: EMI_LIMITS.MAX_PRINCIPAL + 1, annualRate: 10.5, tenure: 5, tenureUnit: "years" }).valid).toBe(false);
    expect(validateEmiInputs({ principal: 50000, annualRate: 35, tenure: 5, tenureUnit: "years" }).valid).toBe(false);
    expect(validateEmiInputs({ principal: 50000, annualRate: 10.5, tenure: 5, tenureUnit: "months" }).valid).toBe(false);
    expect(validateEmiInputs({ principal: 50000, annualRate: 10.5, tenure: 21, tenureUnit: "years" }).valid).toBe(false);
    expect(validateEmiInputs({ principal: EMI_LIMITS.MAX_PRINCIPAL, annualRate: 10.5, tenure: 20, tenureUnit: "years" }).valid).toBe(true);
  });

  it("formats INR values using Indian numbering system", () => {
    expect(formatINR(100000)).toBe("₹1,00,000");
    expect(formatINR(1000000)).toBe("₹10,00,000");
    expect(formatINR(10000000)).toBe("₹1,00,00,000");
    expect(formatCompactINR(10000000)).toBe("₹1 Cr");
    expect(formatCompactINR(1500000)).toBe("₹15 L");
  });
});

describe("schemeRecommendations", () => {
  it("recommends PM-FME for food processing and distinguishes subsidy assistance type", () => {
    const recs = recommendSchemes({
      loanAmount: 1500000,
      businessCategory: "Food Processing",
      businessStage: "Newly Established",
      applicantCategory: "Individual",
    });
    const pmfme = recs.find((s) => s.schemeCode === "PM_FME");
    expect(pmfme).toBeDefined();
    expect(pmfme.assistanceType).toBe("Subsidy");
    expect(recs.find((s) => s.schemeCode === "BIRAC_BIG")).toBeUndefined();
  });

  it("recommends Stand-Up India only for eligible woman or SC/ST applicants", () => {
    const womanRecs = recommendSchemes({
      loanAmount: 2500000,
      businessCategory: "Manufacturing",
      businessStage: "Planning to Start",
      applicantCategory: "Woman Entrepreneur",
    });
    expect(womanRecs.find((s) => s.schemeCode === "STANDUP_INDIA")).toBeDefined();

    const indRecs = recommendSchemes({
      loanAmount: 2500000,
      businessCategory: "Manufacturing",
      businessStage: "Planning to Start",
      applicantCategory: "Individual",
    });
    expect(indRecs.find((s) => s.schemeCode === "STANDUP_INDIA")).toBeUndefined();
  });

  it("recommends BIRAC BIG as a Grant for Biotechnology startups and excludes MUDRA for pure Agriculture", () => {
    const biotechRecs = recommendSchemes({
      loanAmount: 2000000,
      businessCategory: "Biotechnology",
      businessStage: "Planning to Start",
      applicantCategory: "Individual",
    });
    const birac = biotechRecs.find((s) => s.schemeCode === "BIRAC_BIG");
    expect(birac).toBeDefined();
    expect(birac.assistanceType).toBe("Grant");

    const agriRecs = recommendSchemes({
      loanAmount: 500000,
      businessCategory: "Agriculture",
      businessStage: "Newly Established",
      applicantCategory: "Individual",
    });
    expect(agriRecs.find((s) => s.schemeCode === "MUDRA")).toBeUndefined();
    expect(agriRecs.find((s) => s.schemeCode === "RKVY")).toBeDefined();
  });
});
