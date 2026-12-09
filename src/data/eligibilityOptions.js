import { Landmark, Sparkles, TrendingUp, Percent, Layers } from "lucide-react";

export const FUNDING_CATEGORIES = [
  {
    id: "business_loans",
    supportType: "business_loan",
    title: "Business Loans",
    icon: Landmark,
    description:
      "Explore government-backed business loans, collateral-free credit and credit-linked financing opportunities.",
    examples: [
      "PMMY / MUDRA",
      "CGTMSE-backed lending",
      "Applicable MSME credit programmes",
      "Sector-specific financing schemes",
    ],
  },
  {
    id: "government_grants",
    supportType: "government_grant",
    title: "Government Grants",
    icon: Sparkles,
    description:
      "Discover grant-in-aid opportunities for startups, innovation, research and eligible business projects.",
    examples: [
      "BIRAC BIG",
      "NIDHI programmes",
      "Applicable startup grants",
      "Research and innovation grants",
    ],
  },
  {
    id: "equity_funding",
    supportType: "equity_investment",
    title: "Equity Funding",
    icon: TrendingUp,
    description:
      "Explore investment opportunities, government-supported startup funds and venture capital routes.",
    examples: [
      "Startup India Fund of Funds",
      "Government-supported investment funds",
      "Relevant incubator investment programmes",
    ],
    importantNote:
      "Fund of Funds programmes generally invest through eligible SEBI-registered investment funds (AIFs) rather than directly providing grants to applicants.",
  },
  {
    id: "subsidies_tax",
    supportType: "capital_subsidy",
    title: "Subsidies & Tax Benefits",
    icon: Percent,
    description:
      "Discover potential capital subsidies, interest subsidies, tax incentives and state-level industrial benefits.",
    examples: [
      "PMEGP margin money subsidy",
      "Applicable PMFME support",
      "State industrial incentives",
      "Sector-specific capital and interest subsidies",
    ],
  },
  {
    id: "other_support",
    supportType: "infrastructure_support",
    title: "Other Government Support",
    icon: Layers,
    description:
      "Discover additional government support for business development, certifications, infrastructure and exports.",
    examples: [
      "ZED Certification Scheme",
      "Agriculture Infrastructure Fund",
      "AHIDF & NLM",
      "Export promotion programmes",
    ],
  },
];

export const APPLICANT_TYPES = [
  { value: "individual", label: "Individual" },
  { value: "proprietorship", label: "Proprietorship" },
  { value: "partnership", label: "Partnership" },
  { value: "llp", label: "LLP (Limited Liability Partnership)" },
  { value: "private_limited", label: "Private Limited Company" },
  { value: "public_limited", label: "Public Limited Company" },
  { value: "producer_company", label: "Producer Company" },
  { value: "fpo", label: "FPO (Farmer Producer Organization)" },
  { value: "ngo_trust", label: "NGO / Trust / Society" },
  { value: "other", label: "Other" },
];

export const BUSINESS_SECTORS = [
  { value: "manufacturing", label: "Manufacturing" },
  { value: "agriculture", label: "Agriculture" },
  { value: "food_processing", label: "Food Processing" },
  { value: "dairy_livestock", label: "Dairy & Animal Husbandry" },
  { value: "biotechnology", label: "Biotechnology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "technology_it", label: "Technology / IT" },
  { value: "renewable_energy", label: "Renewable Energy" },
  { value: "education", label: "Education" },
  { value: "retail_trading", label: "Retail & Trading" },
  { value: "services", label: "Services" },
  { value: "export_import", label: "Export / Import" },
  { value: "other", label: "Other" },
];

export const BUSINESS_STAGES = [
  { value: "idea_stage", label: "Idea Stage" },
  { value: "pre_startup", label: "Pre-Startup" },
  { value: "newly_registered", label: "Newly Registered" },
  { value: "existing_business", label: "Existing Business" },
  { value: "business_expansion", label: "Business Expansion" },
];

export const ANNUAL_TURNOVERS = [
  { value: "no_revenue", label: "No Revenue" },
  { value: "below_10_lakh", label: "Below ₹10 Lakh" },
  { value: "10_to_50_lakh", label: "₹10–50 Lakh" },
  { value: "50_lakh_to_1_cr", label: "₹50 Lakh–₹1 Crore" },
  { value: "1_to_5_cr", label: "₹1–5 Crore" },
  { value: "5_to_25_cr", label: "₹5–25 Crore" },
  { value: "above_25_cr", label: "Above ₹25 Crore" },
];

export const SUPPORT_TYPES = [
  { value: "business_loan", label: "Business Loan" },
  { value: "government_grant", label: "Government Grant" },
  { value: "equity_investment", label: "Equity / Investment" },
  { value: "capital_subsidy", label: "Capital Subsidy" },
  { value: "interest_subsidy", label: "Interest Subsidy" },
  { value: "tax_benefits", label: "Tax Benefits" },
  { value: "credit_guarantee", label: "Credit Guarantee" },
  { value: "infrastructure_support", label: "Infrastructure Support" },
  { value: "export_incentives", label: "Export Incentives" },
  { value: "rnd_support", label: "Research & Development Support" },
  { value: "not_sure", label: "Not Sure – Find All Opportunities" },
];

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Chandigarh", "Andaman and Nicobar Islands",
  "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep",
];

export function formatINRCurrency(val) {
  if (val === null || val === undefined || val === "" || Number.isNaN(Number(val))) return "";
  return `₹${Number(val).toLocaleString("en-IN")}`;
}
