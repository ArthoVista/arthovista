export const BUSINESS_CATEGORIES = [
  "Manufacturing",
  "Services",
  "Trading",
  "Agriculture",
  "Food Processing",
  "Dairy / Animal Husbandry",
  "Biotechnology",
  "Technology / Startup",
  "Other",
];

export const BUSINESS_STAGES = [
  "Planning to Start",
  "Newly Established",
  "Existing Business",
];

export const APPLICANT_CATEGORIES = [
  "Individual",
  "Woman Entrepreneur",
  "SC/ST Entrepreneur",
  "Other",
];

/**
 * Scheme catalog sourced from existing ArthoVista scheme pages and server/utils/seedEligibility.js.
 * Assistance types strictly distinguish Loans, Credit Guarantees, Subsidies, and Grants.
 */
export const SCHEME_CATALOG = [
  {
    code: "MUDRA",
    schemeName: "Pradhan Mantri MUDRA Yojana (PMMY)",
    assistanceType: "Business Loan",
    benefitDisplay: "Shishu up to ₹50K; Kishore ₹50K–₹5L; Tarun ₹5L–₹10L (Tarun Plus up to ₹20L for eligible repeat borrowers)",
    eligibilitySummary: "Non-corporate, non-farm micro and small enterprises in manufacturing, trading, or services. Pure crop agriculture is excluded.",
    explorePath: "/scheme/mudra",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Manufacturing", "Services", "Trading", "Food Processing", "Technology / Startup", "Other"],
    stages: ["Planning to Start", "Newly Established", "Existing Business"],
    maxLoanAmount: 2000000,
    minLoanAmount: 50000,
    note: "Actual loan amount and interest rate depend on lender appraisal.",
  },
  {
    code: "CGTMSE",
    schemeName: "CGTMSE Credit Guarantee",
    assistanceType: "Credit Guarantee",
    benefitDisplay: "Credit guarantee cover for Member Lending Institutions on eligible collateral-free MSME loans up to ₹5 Crore",
    eligibilitySummary: "Micro and Small Enterprises registered under Udyam, applying through a CGTMSE Member Lending Institution.",
    explorePath: "/scheme/cgtmse",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Manufacturing", "Services", "Trading", "Food Processing", "Technology / Startup", "Other"],
    stages: ["Newly Established", "Existing Business"],
    maxLoanAmount: 50000000,
    minLoanAmount: 100000,
    note: "Credit guarantee reduces collateral requirements; it is not a direct grant or guaranteed loan approval.",
  },
  {
    code: "PMEGP",
    schemeName: "PMEGP (Prime Minister's Employment Generation Programme)",
    assistanceType: "Subsidy",
    benefitDisplay: "Credit-linked margin money subsidy for eligible new micro-enterprises (subject to KVIC/DIC project ceilings)",
    eligibilitySummary: "Individuals/new micro-enterprises setting up a fresh manufacturing or service project (not for expanding existing units).",
    explorePath: "/scheme/pmegp",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Manufacturing", "Services", "Food Processing", "Other"],
    stages: ["Planning to Start", "Newly Established"],
    maxLoanAmount: 5000000,
    minLoanAmount: 100000,
    note: "Subsidy percentage depends on urban/rural location and applicant category.",
  },
  {
    code: "STANDUP_INDIA",
    schemeName: "Stand-Up India Scheme",
    assistanceType: "Business Loan",
    benefitDisplay: "Bank financing support between ₹10 Lakh and ₹1 Crore for eligible greenfield enterprises",
    eligibilitySummary: "SC/ST and/or women entrepreneurs (18+) setting up a greenfield enterprise in manufacturing, services, trading, or agri-allied activities.",
    explorePath: "/scheme/stand-up",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Manufacturing", "Services", "Trading", "Food Processing", "Agriculture", "Dairy / Animal Husbandry", "Other"],
    stages: ["Planning to Start", "Newly Established"],
    applicants: ["Woman Entrepreneur", "SC/ST Entrepreneur"],
    minLoanAmount: 1000000,
    maxLoanAmount: 10000000,
    note: "Subject to current scheme availability and participating bank eligibility rules.",
  },
  {
    code: "STARTUP_INDIA_SISFS",
    schemeName: "Startup India Seed Fund Scheme (SISFS)",
    assistanceType: "Grant / Seed Funding",
    benefitDisplay: "Financial assistance via approved incubators for proof-of-concept, prototyping, and market entry",
    eligibilitySummary: "DPIIT-recognized startups meeting age, innovation, and incubator selection guidelines.",
    explorePath: "/scheme/startup-india",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Technology / Startup", "Biotechnology", "Manufacturing", "Services", "Agriculture", "Food Processing"],
    stages: ["Planning to Start", "Newly Established"],
    maxLoanAmount: 5000000,
    minLoanAmount: 50000,
    note: "Disbursed through approved incubators—not an ordinary bank loan.",
  },
  {
    code: "PM_FME",
    schemeName: "PM-FME (Micro Food Processing Enterprises)",
    assistanceType: "Subsidy",
    benefitDisplay: "Credit-linked capital subsidy for eligible micro food-processing units (subject to scheme cap)",
    eligibilitySummary: "Existing or new micro food-processing enterprises, FPOs, SHGs, and cooperatives.",
    explorePath: "/scheme/pm-fme",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Food Processing"],
    stages: ["Planning to Start", "Newly Established", "Existing Business"],
    maxLoanAmount: 10000000,
    minLoanAmount: 50000,
    note: "Requires alignment with state nodal agency / ODOP guidelines where applicable.",
  },
  {
    code: "AHIDF",
    schemeName: "AHIDF (Animal Husbandry Infrastructure Development Fund)",
    assistanceType: "Interest Subvention",
    benefitDisplay: "Term loan support with interest subvention for eligible dairy, meat, and animal feed infrastructure projects",
    eligibilitySummary: "FPOs, private companies, MSMEs, Section 8 companies, and individual entrepreneurs in animal husbandry infrastructure.",
    explorePath: "/scheme/ahidf",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Dairy / Animal Husbandry"],
    stages: ["Planning to Start", "Newly Established", "Existing Business"],
    maxLoanAmount: 100000000,
    minLoanAmount: 500000,
    note: "Assistance is provided as interest subvention on eligible project loans.",
  },
  {
    code: "BIRAC_BIG",
    schemeName: "BIRAC Biotechnology Ignition Grant (BIG)",
    assistanceType: "Grant",
    benefitDisplay: "Grant-in-aid support for proof-of-concept validation of eligible early-stage biotech innovations",
    eligibilitySummary: "Early-stage biotech startups, researchers, and entrepreneurs applying through BIG Partners.",
    explorePath: "/scheme/birac",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Biotechnology"],
    stages: ["Planning to Start", "Newly Established"],
    maxLoanAmount: 5000000,
    minLoanAmount: 50000,
    note: "Non-repayable competitive grant—not a business loan.",
  },
  {
    code: "RKVY",
    schemeName: "RKVY-RAFTAAR (Agri Innovation)",
    assistanceType: "Grant / Seed Funding",
    benefitDisplay: "Incubation and grant-in-aid support for eligible agriculture and agribusiness startups",
    eligibilitySummary: "Agri-entrepreneurs and startups admitted via RKVY-RAFTAAR Agribusiness Incubators (R-ABIs).",
    explorePath: "/scheme/rkvy-raftaar",
    checkEligibilityPath: "/check-eligibility",
    categories: ["Agriculture", "Food Processing", "Dairy / Animal Husbandry"],
    stages: ["Planning to Start", "Newly Established"],
    maxLoanAmount: 2500000,
    minLoanAmount: 50000,
    note: "Grant-based support subject to incubator evaluation and cohort windows.",
  },
];

/**
 * Transparent rule-based recommendation engine.
 * Never recommends solely on loan amount; considers business category, stage, applicant category, and assistance type.
 */
export function recommendSchemes({
  loanAmount = 0,
  businessCategory = "",
  businessStage = "",
  applicantCategory = "",
} = {}) {
  const amount = Number(loanAmount) || 0;
  const hasProfile = Boolean(businessCategory || businessStage || applicantCategory);

  const scored = SCHEME_CATALOG.map((scheme) => {
    let score = 0;
    const reasons = [];

    const categoryMatch = businessCategory
      ? scheme.categories.includes(businessCategory)
      : false;
    const stageMatch = businessStage
      ? scheme.stages.includes(businessStage)
      : false;
    const applicantRestricted = Array.isArray(scheme.applicants) && scheme.applicants.length > 0;
    const applicantMatch = applicantRestricted
      ? scheme.applicants.includes(applicantCategory)
      : Boolean(applicantCategory);

    // Exclude applicant-restricted scheme if user explicitly picked a non-matching category
    if (applicantRestricted && applicantCategory && !applicantMatch) {
      return null;
    }

    // Exclude sector-specific grants/subsidies when user explicitly picked an unrelated sector
    const isSectorSpecific = ["PM_FME", "AHIDF", "BIRAC_BIG", "RKVY"].includes(scheme.code);
    if (isSectorSpecific && businessCategory && !categoryMatch) {
      return null;
    }

    // Exclude pure crop agriculture from MUDRA (non-farm mandate)
    if (scheme.code === "MUDRA" && businessCategory === "Agriculture") {
      return null;
    }

    // Exclude PMEGP for explicitly existing businesses
    if (scheme.code === "PMEGP" && businessStage === "Existing Business") {
      return null;
    }

    // Category scoring
    if (businessCategory && categoryMatch) {
      score += isSectorSpecific ? 45 : 25;
      reasons.push(`Aligned with ${businessCategory} sector`);
    }

    // Stage scoring
    if (businessStage && stageMatch) {
      score += 20;
      reasons.push(`Relevant for "${businessStage}" stage`);
    }

    // Applicant scoring
    if (applicantRestricted && applicantMatch) {
      score += 30;
      reasons.push(`Targeted for ${applicantCategory}`);
    }

    // Amount range check (never sole driver when profile is specified)
    const inAmountRange =
      amount >= (scheme.minLoanAmount || 0) &&
      amount <= (scheme.maxLoanAmount || Infinity);

    if (amount > 0 && inAmountRange) {
      score += hasProfile ? 15 : 25;
      reasons.push("Loan requirement falls within typical scheme range");
    } else if (amount > 0 && scheme.maxLoanAmount && amount > scheme.maxLoanAmount) {
      // Do not recommend a scheme way below user's requirement unless it's a grant/innovation scheme
      if (scheme.code === "MUDRA" || scheme.code === "PMEGP") {
        return null;
      }
      score -= 10;
    }

    // When no optional profile info is provided, show broadly relevant schemes carefully
    if (!hasProfile) {
      if (isSectorSpecific && scheme.code !== "PM_FME") {
        return null;
      }
      if (applicantRestricted) {
        score = Math.min(score, 35);
      }
    }

    // Avoid showing irrelevant low-score items when user provided specific info
    if (hasProfile && score < 25) {
      return null;
    }

    const relevanceLabel =
      score >= 65
        ? "Strong Match"
        : "Potentially Relevant – Eligibility Verification Required";

    return {
      schemeCode: scheme.code,
      schemeName: scheme.schemeName,
      category: scheme.assistanceType,
      assistanceType: scheme.assistanceType,
      maxBenefitDisplay: scheme.benefitDisplay,
      eligibilitySummary: scheme.eligibilitySummary,
      whyRelevant:
        reasons.length > 0
          ? reasons.join(" • ")
          : "Potentially relevant based on general funding needs; verify eligibility criteria.",
      relevanceLabel,
      note: scheme.note,
      explorePath: scheme.explorePath,
      checkEligibilityPath: scheme.checkEligibilityPath,
      matchScore: Math.max(0, Math.min(100, Math.round(score))),
    };
  }).filter(Boolean);

  return scored.sort((a, b) => b.matchScore - a.matchScore);
}
