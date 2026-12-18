import { useState } from "react";
import {
  Briefcase, User, Home as HomeIcon, Building, GraduationCap, Cog,
  ChevronDown, PhoneCall, ArrowRight, CheckCircle,
  X, Loader2, Sparkles, FileText, CheckCircle2, AlertCircle, Layers
} from "lucide-react";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import { setEnquirySuccessParam, clearEnquirySuccessParam } from "../utils/enquirySuccessUrl";
import { useConsultation } from "../context/ConsultationContext";
import useFormTracking from "../hooks/useFormTracking";
import { useMobileVerification, isValidIndianMobile } from "../hooks/useMobileVerification";
import { MobileVerifyIcon, MobileVerifyMessage } from "../components/MobileVerifyStatus";
import {
  createPageStructuredData,
  createSimpleWebPageSchema,
  publicSeoPages,
} from "../data/publicSeoPages";

const LOANS_SEO = publicSeoPages.loans;
import axisLogo from "../assets/banks/Axis.png";
import iciciLogo from "../assets/banks/ICICI.png";
import hdfcLogo from "../assets/banks/HDFC.png";
import kotakLogo from "../assets/banks/kotak.png";
import idfcFirstLogo from "../assets/banks/IDFC-First.png";
import sbiLogo from "../assets/banks/sbi.png";
import standardLogo from "../assets/banks/standard_bank.png";
import adityaBirlaLogo from "../assets/banks/Aditya-Birlaa.png";

const banks = [
  { name: "Axis Bank", logo: axisLogo },
  { name: "ICICI Bank", logo: iciciLogo },
  { name: "Kotak Mahindra Bank", logo: kotakLogo },
  { name: "HDFC Bank", logo: hdfcLogo },
  { name: "IDFC First Bank", logo: idfcFirstLogo },
  { name: "Standard Bank", logo: standardLogo },
  { name: "Aditya Birla", logo: adityaBirlaLogo },
  { name: "SBI", logo: sbiLogo },
];

const API_URL = "/api/contact";

const stats = [
  { value: "₹100Cr+", label: "Loans Facilitated" },
  { value: "400+", label: "Clients Funded" },
  { value: "24 hrs", label: "Avg Approval" },
  { value: "85%", label: "Satisfaction Rate" },
];

const loans = [
  {
    id: "business-loan",
    icon: Briefcase,
    title: "Business Loan",
    range: "₹1L - ₹50L+",
    detail: "15% - 24% p.a.",
    tenure: "1-5 years",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
    overview: "Unsecured business loans designed for working capital, business expansion, inventory purchase, and equipment financing with zero collateral requirements.",
    eligibility: [
      "Business vintage: Minimum 1 to 2 years in continuous operations",
      "Annual turnover: Minimum ₹15 Lakhs to ₹40 Lakhs",
      "Applicant age: 21 to 65 years",
      "CIBIL score: 650+ preferred (options available for lower scores)"
    ],
    documents: [
      "PAN Card & Aadhaar Card of Promoters/Directors",
      "Business Registration Proof (GST, Udyam, Certificate of Incorporation)",
      "Bank statements for the last 12 months",
      "Income Tax Returns (ITR) & Audited financials for the last 2 years"
    ],
    features: ["Quick approval in 24-48 hrs", "Minimal documentation", "Collateral-free credit options", "Flexible tenure up to 5 years"],
    guideSlug: "business-loan-india",
  },
  {
    id: "personal-loan",
    icon: User,
    title: "Salaried Personal Loan",
    range: "₹50K - ₹40L+",
    detail: "10% - 24% p.a.",
    tenure: "1-5 years",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    overview: "Fast, hassle-free personal funding for salaried professionals to meet planned life milestones, medical emergencies, debt consolidation, or travel.",
    eligibility: [
      "Minimum monthly net salary: ₹20,000 to ₹35,000 (city dependent)",
      "Employment tenure: Minimum 6 months with current employer / 1 year total",
      "Applicant age: 21 to 58 years",
      "CIBIL score: 700+ for best interest rates"
    ],
    documents: [
      "PAN Card & Aadhaar Card",
      "Salary slips for the last 3 months",
      "Salary bank account statements for the last 6 months",
      "Current employment ID card & Form 16 / appointment letter"
    ],
    features: ["Instant approval & disbursal", "100% paperless digital process", "No collateral or security needed", "Competitive salary-tier rates"],
    guideSlug: "salaried-personal-loan-india",
  },
  {
    id: "home-loan",
    icon: HomeIcon,
    title: "Home Loan",
    range: "₹5L - ₹10Cr+",
    detail: "7.35% - 15.5% p.a.",
    tenure: "Up to 30 years",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85",
    overview: "Affordable housing finance for purchase of ready-to-move properties, under-construction units, plot purchase + construction, and balance transfer with top-up.",
    eligibility: [
      "Salaried and Self-Employed individuals with regular source of income",
      "Age: 21 to 65 years at loan maturity",
      "CIBIL score: 720+ for tier-1 bank interest rates (from 8.40% p.a.)",
      "Co-applicant allowed to increase loan eligibility"
    ],
    documents: [
      "KYC (PAN, Aadhaar, Passport / Voter ID)",
      "Income proof (Last 3 months salary slips / 3 years ITR & Computation)",
      "Last 6 months bank statement",
      "Complete property chain papers, Approved building plan & Allotment letter"
    ],
    features: ["Low interest rates starting from 8.40% p.a.", "Extended tenure up to 30 years", "Tax deductions under Section 80C & 24(b)", "Attractive Top-Up loan facility"],
    guideSlug: "home-loan-india",
  },
  {
    id: "lap",
    icon: Building,
    title: "Loan Against Property",
    range: "50-75% of Value",
    detail: "9% - 15% p.a.",
    tenure: "Up to 20 years",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
    overview: "Unlock the highest financial leverage against your residential, commercial, or industrial property at substantially lower interest rates than unsecured loans.",
    eligibility: [
      "Clear marketable title of residential, commercial, or industrial property",
      "Salaried professionals, self-employed businessmen, MSMEs, and Corporates",
      "Repayment track record & verified cash flows",
      "Age: 25 to 70 years"
    ],
    documents: [
      "Title Deeds / Registered Sale Deed of the mortgaged property",
      "Encumbrance Certificate & Tax paid receipts",
      "3 years audited financial statements, ITR, and CMA report",
      "12 months primary banking statements"
    ],
    features: ["High ticket funding up to 75% market value", "Significantly lower interest rates", "Retain property ownership and usage", "Long repayment tenure up to 20 years"],
    guideSlug: "loan-against-property-india",
  },
  {
    id: "education-loan",
    icon: GraduationCap,
    title: "Education Loan",
    range: "Up to ₹50L+",
    detail: "9% - 15% p.a.",
    tenure: "Up to 15 years",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
    overview: "Comprehensive student financing for premier higher education in India and top universities abroad, covering tuition fees, living costs, and travel.",
    eligibility: [
      "Confirmed admission in recognized university/college in India or abroad",
      "Co-borrower (Parent/Guardian/Spouse) with stable income profile",
      "Collateral-free loans available up to ₹7.5 Lakh (and up to ₹50L for premier institutes)",
      "Merit-based underwriting"
    ],
    documents: [
      "Admission confirmation letter & fee structure breakdown",
      "Academic mark sheets (10th, 12th, Graduation, GRE/GMAT/IELTS)",
      "Co-applicant KYC, ITR for 2 years & 6 months bank statement",
      "Passport and Visa copy (for foreign studies)"
    ],
    features: ["Covers 100% course fees + living expenses", "Moratorium period (Course duration + 6-12 months)", "No collateral required up to ₹7.5 Lakh", "Income tax deduction on interest under Section 80E"],
    guideSlug: "education-loan-india",
  },
  {
    id: "machinery-loan",
    icon: Cog,
    title: "Machinery Loan",
    range: "₹1L - ₹5Cr+",
    detail: "8% - 18% p.a.",
    tenure: "Up to 7 years",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
    overview: "Asset-backed financing for industrial machinery, plant equipment, technological modernization, and commercial tools for manufacturing and service MSMEs.",
    eligibility: [
      "Manufacturing, engineering, food processing, or specialized service units",
      "Business operation for minimum 2 years with positive cash flow",
      "Machinery from reputable OEM suppliers/dealers",
      "Eligible for interest subvention & subsidy under central schemes"
    ],
    documents: [
      "Proforma Invoice / Quotation of machinery from manufacturer",
      "Business KYC & Udyam MSME Registration Certificate",
      "Last 2–3 years audited Balance Sheet & P&L with schedules",
      "Last 12 months active bank account statements"
    ],
    features: ["Primary collateral is the machinery itself", "Funding up to 80-90% of equipment cost", "Subsidized interest options for MSMEs", "Tenure up to 7 years matching asset life"],
    guideSlug: "machinery-loan-india",
  },
];

const steps = [
  { num: "01", t: "Consultation", d: "Experts assess your needs and suggest the best loan type." },
  { num: "02", t: "Document Check", d: "We review and fix document issues before submission." },
  { num: "03", t: "Application Filing", d: "We prepare and file the application for approval." },
  { num: "04", t: "Track & Follow Up", d: "We track, respond to queries, and keep you updated." },
  { num: "05", t: "Loan Disbursal", d: "We guide on timely disbursal and repayments." },
];

const faqs = [
  { q: "What is the minimum CIBIL score required?", a: "Most lenders prefer a CIBIL score of 700 or above for the best interest rates. However, we work with NBFCs that can approve loans with scores as low as 600." },
  { q: "How long does loan approval take?", a: "Approval typically takes 24-72 hours once all documents are submitted, with disbursal following within 3-7 business days." },
  { q: "Is collateral required for a business loan?", a: "Not always. Many of our banking partners offer collateral-free loans up to ₹50 lakh under government-backed guarantee schemes like CGTMSE." },
  { q: "Who can apply for a Salaried Personal Loan?", a: "Salaried individuals with a minimum monthly income and at least 1 year of continuous employment can apply." },
  { q: "What is a Machinery Loan and who is it for?", a: "It funds purchase of new or used machinery/equipment for manufacturing businesses, secured against the machinery itself." },
  { q: "How does ArthoVista help with loan applications?", a: "We match you to the right lender, prepare and verify documentation, and follow up on your behalf until disbursal." },
];

export default function Loans() {
  useDocumentMetadata(LOANS_SEO.title, LOANS_SEO.description, {
    canonical: LOANS_SEO.canonical,
    image: LOANS_SEO.image,
    imageAlt: LOANS_SEO.imageAlt,
  });
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    amount: "",
    city: "",
    // Business loan
    businessVintage: "1 to 3 Years",
    annualTurnover: "₹50L – ₹1 Crore",
    businessConstitution: "Private Limited",
    // Personal loan
    monthlySalary: "",
    companyName: "",
    salaryMode: "Direct Bank Transfer",
    existingEmi: "",
    // Home loan
    propertyStage: "Ready to Move Property",
    propertyCost: "",
    employmentType: "Salaried Professional",
    // LAP
    propertyCategory: "Residential Property",
    propertyMarketValue: "",
    propertyOwnership: "Self Owned",
    // Education loan
    studyDestination: "Abroad - USA / Canada",
    degreeLevel: "Masters / MBA / MS",
    coApplicantOccupation: "",
    admissionStatus: "Confirmed Offer Letter Received",
    // Machinery loan
    machineryDescription: "",
    machineryQuotation: "",
    procurementType: "Domestic / Indigenous OEM Purchase",
    factoryLocation: ""
  });
  const [formStatus, setFormStatus] = useState("idle"); // idle | loading | success | error
  const [formMsg, setFormMsg] = useState("");
  const {
    verifyStatus,
    verifyMessage,
    verifyMobile,
    resetVerification,
  } = useMobileVerification();

  const { openConsultationModal } = useConsultation();
  const { trackFieldInteraction, trackFormSubmit, resetFormTracking } =
    useFormTracking({
      formId: `loan_modal_${selectedLoan?.id || "general"}`,
      formName: "loan_application_form",
      serviceName: selectedLoan ? `${selectedLoan.title} Leads` : "Business & MSME Loan Leads",
      isActive: Boolean(selectedLoan),
    });

  const handleApplyClick = (loan) => {
    setSelectedLoan(loan);
    setFormStatus("idle");
    clearEnquirySuccessParam();
    setFormMsg("");
    resetVerification();
    resetFormTracking();
  };

  const handleLoanFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setFormStatus("error");
      setFormMsg("Please enter your full name and phone number.");
      return;
    }
    if (!isValidIndianMobile(formData.phone)) {
      setFormStatus("error");
      setFormMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (verifyStatus === "checking") {
      setFormStatus("error");
      setFormMsg("Please wait while we verify your mobile number.");
      return;
    }
    if (verifyStatus === "failed") {
      setFormStatus("error");
      setFormMsg(verifyMessage || "Your mobile number could not be verified. Please use an active Indian number.");
      return;
    }
    setFormStatus("loading");

    let specificParams = "";
    if (selectedLoan?.id === "business-loan") {
      specificParams = `Vintage: ${formData.businessVintage}, Turnover: ${formData.annualTurnover}, Entity: ${formData.businessConstitution}`;
    } else if (selectedLoan?.id === "personal-loan") {
      specificParams = `Monthly Salary: ₹${formData.monthlySalary || "N/A"}, Employer: ${formData.companyName || "N/A"}, Salary Mode: ${formData.salaryMode}, Existing EMIs: ₹${formData.existingEmi || "0"}`;
    } else if (selectedLoan?.id === "home-loan") {
      specificParams = `Property Stage: ${formData.propertyStage}, Est. Property Cost: ₹${formData.propertyCost || "N/A"}, Income Source: ${formData.employmentType}`;
    } else if (selectedLoan?.id === "lap") {
      specificParams = `Property Type: ${formData.propertyCategory}, Market Value: ₹${formData.propertyMarketValue || "N/A"}, Ownership: ${formData.propertyOwnership}`;
    } else if (selectedLoan?.id === "education-loan") {
      specificParams = `Destination: ${formData.studyDestination}, Degree: ${formData.degreeLevel}, Co-Applicant: ${formData.coApplicantOccupation || "N/A"}, Admission: ${formData.admissionStatus}`;
    } else if (selectedLoan?.id === "machinery-loan") {
      specificParams = `Machinery: ${formData.machineryDescription || "N/A"}, Quotation Value: ₹${formData.machineryQuotation || "N/A"}, Procurement: ${formData.procurementType}, Plant Location: ${formData.factoryLocation || formData.city || "N/A"}`;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email || "loans-applicant@arthovista.in",
          service: selectedLoan ? `${selectedLoan.title} Leads` : "Business & MSME Loan Leads",
          message: `Required Amount: ₹${formData.amount || "Not specified"}, City/State: ${formData.city || "Not specified"}, [${specificParams}]`,
          source: `individual-loan-form-${selectedLoan?.id || "general"}`,
        }),
      });
      if (res.ok) {
        setFormStatus("success");
        setEnquirySuccessParam();
        setFormMsg(`Your application for ${selectedLoan?.title} has been received! Our specialized loan desk will verify your profile and contact you within 24 hours.`);
        trackFormSubmit(selectedLoan ? `${selectedLoan.title} Leads` : "Business & MSME Loan Leads");
      } else {
        setFormStatus("error");
        setFormMsg("Submission error. Please call +91 93190 13789 directly.");
      }
    } catch {
      setFormStatus("error");
      setFormMsg("Network error. Please call +91 93190 13789 directly.");
    }
  };

  return (
    <div>
      <script type="application/ld+json">
        {JSON.stringify(
          createPageStructuredData(createSimpleWebPageSchema(LOANS_SEO), faqs)
        )}
      </script>

      {/* ====== HERO ====== */}
      <section className="relative py-16 px-6 border-b border-slate-200">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="eyebrow">Smart Financing</div>
          <h1
            className="font-display font-black text-slate-900 mt-2"
            style={{ fontSize: "clamp(30px, 5vw, 54px)" }}
          >
            Loan <span className="highlight">Products</span>
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto font-normal leading-relaxed">
            Smart funding for every need — from Business Loans to Home Loans, Education to Machinery. Get the best rates with our expert guidance.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button
              onClick={() => openConsultationModal("Business & MSME Loan Leads")}
              className="btn-3d inline-flex items-center gap-2 bg-gradient-to-r from-[#087A52] via-[#159B68] to-[#087A52] hover:from-[#066644] hover:via-[#0D875A] hover:to-[#066644] text-white font-bold text-sm px-6 py-3 rounded-xl cursor-pointer shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              Check Loan Eligibility <ArrowRight size={15} />
            </button>
            <a href="tel:+919319013789" className="btn-outline-3d">
              <PhoneCall size={15} /> +91 93190 13789
            </a>
          </div>
        </div>
      </section>

      {/* ====== STATS BAR ====== */}
      <section className="stats-section">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== LOAN CARDS ====== */}

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="eyebrow">All Products</div>
            <h2 className="section-title">
              Choose Your <span className="highlight">Loan Type</span>
            </h2>
            <p className="text-slate-600 mt-3 font-medium text-base max-w-xl mx-auto">
              We partner with India's top banks and NBFCs to get you the best rates and quickest approvals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loans.map((l) => (
              <div
                key={l.title}
                className="h-[450px] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col"
              >
                <div className="flex flex-col h-full">

                  {/* Image Header */}
                  <div
                    className="relative h-[224px] shrink-0 bg-cover bg-center flex flex-col justify-between p-6 overflow-hidden"
                    style={{ backgroundImage: `url(${l.image})` }}
                  >
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-[#071426]/50 to-[#071426]/90" />

                    <div className="relative z-10 flex items-center justify-between">
                      <div className="w-12 h-12 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center">
                        <l.icon size={23} className="text-white" />
                      </div>

                      <div className="text-right">
                        <div className="text-white/80 text-xs font-semibold">
                          Interest Rate
                        </div>
                        <div className="text-white font-bold text-sm bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full mt-1">
                          {l.detail}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-display font-black text-white text-xl">
                        {l.title}
                      </h3>
                      <div className="text-white font-black text-3xl mt-1">
                        {l.range}
                      </div>
                      <div className="text-white/85 font-medium text-xs mt-2">
                        Tenure: {l.tenure}
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-6 w-12 h-[3px] bg-[#F65408] rounded-full z-10" />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 bg-white flex-1 flex flex-col">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
                      {l.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-start gap-1.5 text-[13px] leading-snug font-medium text-slate-700"
                        >
                          <CheckCircle
                            size={14}
                            className="text-[#299B20] shrink-0 mt-0.5"
                          />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-auto pt-3">
                      <button
                        onClick={() => handleApplyClick(l)}
                        className="flex-1 bg-[#16835D] hover:bg-[#126B4C] text-white font-bold text-xs py-2.5 rounded-lg transition-all duration-300 cursor-pointer shadow-md shadow-green-500/20">
                        Apply Now
                      </button>

                      <button onClick={() => handleApplyClick(l)}
                        className="flex-1 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold py-2.5 rounded-lg hover:bg-slate-50 transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer">
                        <span>Full Details</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  5 STEPS  */}
      <section className="py-16 px-6 border-t border-slate-200"
        style={{ background: "linear-gradient(135deg, rgb(9, 30, 66) 0%, rgb(14, 45, 99) 45%, rgb(7, 23, 51) 100%)", }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="eyebrow text-orange-300">Simple Process</div>
            <h2 className="section-title" style={{ color: "#FFFFFF" }}>
              Your Loan in 5 Simple Steps
            </h2>
          </div>

          <div className="grid sm:grid-cols-5 gap-4">
            {steps.map((s, i) => (
              <div key={s.num} className="relative text-center bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center mx-auto mb-4 shadow-md shadow-orange-500/20">
                  <span className="font-display font-black text-white text-lg">{s.num}</span>
                </div>
                <p className="font-bold text-slate-900 text-sm">{s.t}</p>
                <p className="text-xs font-medium text-slate-600 mt-1.5 leading-relaxed">{s.d}</p>

                {i < 4 && (
                  <div className="hidden sm:block absolute top-7 left-[70%] w-[60%] h-0.5 bg-gradient-to-r from-orange-500/40 to-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  BANKING PARTNERS  */}
      <section className="py-16 border-t border-b border-slate-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="eyebrow">Trusted Partners</div>
            <h2 className="section-title">Our Banking <span className="highlight">Partners</span></h2>
            <p className="text-slate-600 text-sm mt-2 font-medium">
              We work with India's most trusted public and private sector lending institutions.
            </p>
          </div>
        </div>
        {/* Bank Partners Marquee */}
        <section className="relative w-full overflow-hidden py-8 bg-[#F5F3EB] border-slate-100">
          <div className="relative flex overflow-hidden">
            {/* Left and Right Fade */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#F5F3EB] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#F5F3EB] to-transparent pointer-events-none" />
            {/* Marquee Track */}
            <div className="flex w-max animate-bank-marquee">
              {[...banks, ...banks].map((bank, index) => (
                <div key={`${bank.name}-${index}`}
                  className="flex items-center justify-center shrink-0 mx-5 sm:mx-8 w-28 sm:w-36 h-14">
                  <img src={bank.logo} alt={bank.name} className="max-w-full max-h-10 object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <style>{` @keyframes bank-marquee {
      from {transform: translateX(0);}
      to { transform: translateX(-50%);}
    }
    .animate-bank-marquee {
      animation: bank-marquee 35s linear infinite;
      width: max-content;
    }`}</style>
        </section>
      </section>

      {/* ====== FAQ SECTION ====== */}

      <section className="py-16 px-6 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="eyebrow">Got Questions?</div>
            <h2 className="section-title">
              Common <span className="highlight">Loan Questions</span>
            </h2>
            <p className="text-slate-600 mt-2 font-medium text-sm">
              Everything you need to know about loan eligibility, interest rates, documentation, and application processes.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((f, idx) => (
              <div
                key={f.q}
                className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border border-slate-200 shadow-xs ${openFaq === idx ? "ring-2 ring-teal-500" : ""
                  }`}
              >
                <button
                  className="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {f.q}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-teal-600 transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? "max-h-60 pb-5 px-5" : "max-h-0"
                    }`}
                >
                  <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                    {f.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== DEDICATED INDIVIDUAL LOAN MODAL & CUSTOM FORM ====== */}
      {selectedLoan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101E36]/65"
          onClick={() => setSelectedLoan(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#101E36] p-6 sm:p-8 relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E99A45]" />

              <button
                onClick={() => setSelectedLoan(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                title="Close"
              >
                <X size={20} />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold uppercase tracking-wider">
                  Dedicated Application Form
                </span>
                <span className="px-3 py-1 rounded-full bg-[#E99A45]/15 text-[#F3B66F] text-xs font-semibold">
                  Disbursal in 24–72 Hrs
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0">
                  <selectedLoan.icon size={28} />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    {selectedLoan.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-white/75 text-xs sm:text-sm font-medium mt-2">
                    <span>Limit: {selectedLoan.range}</span>
                    <span>•</span>
                    <span>Rate: {selectedLoan.detail}</span>
                    <span>•</span>
                    <span>Tenure: {selectedLoan.tenure}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 grid md:grid-cols-12 gap-8 bg-white">

              {/* Left Column: Loan Specifications */}
              <div className="md:col-span-6 space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#16835D] tracking-wider mb-2 flex items-center gap-2">
                    <Layers size={15} /> Product Overview
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed bg-[#F5F3EB] p-4 rounded-xl border border-slate-200">
                    {selectedLoan.overview}
                  </p>
                </div>

                {/* Eligibility Criteria */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#16835D] tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle2 size={15} /> Eligibility Criteria
                  </h4>
                  <div className="space-y-3 bg-[#F5F3EB] p-4 rounded-xl border border-slate-200">
                    {selectedLoan.eligibility.map((el, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <CheckCircle size={15} className="text-[#16835D] shrink-0 mt-0.5" />
                        <span>{el}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documents Checklist */}
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#C47A2C] tracking-wider mb-3 flex items-center gap-2">
                    <FileText size={15} /> Mandatory Documents Checklist
                  </h4>
                  <div className="space-y-3 bg-[#F5F3EB] p-4 rounded-xl border border-slate-200">
                    {selectedLoan.documents.map((doc, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D9903D] mt-1.5 shrink-0" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Individual Loan Form */}
              <div className="md:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EAF5EF] border border-[#D3E9DB] text-[#16835D] text-xs font-semibold mb-3">
                    <Sparkles size={13} />
                    {selectedLoan.title} Specific Form
                  </div>

                  <h4 className="font-display font-bold text-xl text-[#101E36]">
                    Apply for {selectedLoan.title}
                  </h4>

                  <p className="text-slate-500 text-sm mt-1 mb-5">
                    Share a few details about your requirements so our team can assess your application.
                  </p>

                  {formStatus === "success" ? (
                    <div className="p-5 rounded-xl bg-[#F0F8F3] border border-[#CFE6D7] text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-[#DDF1E4] text-[#16835D] flex items-center justify-center mx-auto">
                        <CheckCircle size={28} />
                      </div>
                      <p className="font-bold text-[#101E36] text-sm">
                        Application Received!
                      </p>
                      <p className="text-sm text-[#28734F] leading-relaxed">
                        {formMsg}
                      </p>
                      <button
                        onClick={() => {
                          setFormStatus("idle");
                          clearEnquirySuccessParam();
                          setFormMsg("");
                          resetFormTracking();
                        }}
                        className="mt-2 text-sm text-[#16835D] underline font-semibold cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleLoanFormSubmit}
                      onChange={(e) => {
                        const target = e.target;
                        trackFieldInteraction(
                          target.name || target.placeholder || target.tagName.toLowerCase(),
                          target.value
                        );
                      }}
                      className="space-y-4"
                    >
                      {formStatus === "error" && (
                        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                          <AlertCircle size={15} className="shrink-0" />
                          <span>{formMsg}</span>
                        </div>
                      )}

                      {/* Common Basic Fields */}
                      <div>
                        <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                          Applicant Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Anand Verma"
                          className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                            Mobile Number *
                          </label>
                          <div className="relative">
                            <input
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={(e) => {
                                setFormData({ ...formData, phone: e.target.value });
                                if (verifyStatus !== "idle") resetVerification();
                              }}
                              onBlur={() => verifyMobile(formData.phone)}
                              placeholder="e.g. 9876543210"
                              className={`w-full px-3.5 pr-10 py-3 rounded-lg bg-white border text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 font-medium ${
                                verifyStatus === "verified"
                                  ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/15 bg-emerald-50/30"
                                  : verifyStatus === "failed"
                                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/15 bg-red-50/30"
                                  : "border-slate-300 focus:border-[#16835D] focus:ring-[#16835D]/10"
                              }`}
                            />
                            <MobileVerifyIcon status={verifyStatus} />
                          </div>
                          <MobileVerifyMessage status={verifyStatus} message={verifyMessage} />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="e.g. anand@domain.com"
                            className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                            Required Loan Amount (₹) *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            placeholder="e.g. 25,00,000"
                            className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                            City / Location *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="e.g. Noida, Delhi NCR"
                            className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                          />
                        </div>
                      </div>

                      {/* 1. BUSINESS LOAN */}
                      {selectedLoan.id === "business-loan" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Business Vintage
                              </label>
                              <select
                                value={formData.businessVintage}
                                onChange={(e) => setFormData({ ...formData, businessVintage: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="1 to 3 Years">1 to 3 Years</option>
                                <option value="3 to 5 Years">3 to 5 Years</option>
                                <option value="5+ Years">5+ Years</option>
                                <option value="Less than 1 Year">Less than 1 Year</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Annual Turnover
                              </label>
                              <select
                                value={formData.annualTurnover}
                                onChange={(e) => setFormData({ ...formData, annualTurnover: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="₹20L – ₹50L">₹20L – ₹50 Lakh</option>
                                <option value="₹50L – ₹1 Crore">₹50L – ₹1 Crore</option>
                                <option value="₹1Cr – ₹5 Crore">₹1Cr – ₹5 Crore</option>
                                <option value="₹5 Crore+">₹5 Crore+</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                              Business Legal Constitution
                            </label>
                            <select
                              value={formData.businessConstitution}
                              onChange={(e) => setFormData({ ...formData, businessConstitution: e.target.value })}
                              className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                            >
                              <option value="Proprietorship">Sole Proprietorship</option>
                              <option value="Private Limited">Private Limited Company</option>
                              <option value="LLP">Limited Liability Partnership (LLP)</option>
                              <option value="Partnership">Partnership Firm</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* 2. PERSONAL LOAN */}
                      {selectedLoan.id === "personal-loan" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Monthly Net Salary (₹) *
                              </label>
                              <input
                                type="text"
                                value={formData.monthlySalary}
                                onChange={(e) => setFormData({ ...formData, monthlySalary: e.target.value })}
                                placeholder="e.g. ₹55,000"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Employer / Company
                              </label>
                              <input
                                type="text"
                                value={formData.companyName}
                                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                placeholder="e.g. TCS, HCL, Govt/PSU"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Salary Credit Mode
                              </label>
                              <select
                                value={formData.salaryMode}
                                onChange={(e) => setFormData({ ...formData, salaryMode: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Direct Bank Transfer">Direct Bank Transfer</option>
                                <option value="Company Cheque">Company Cheque</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Existing Monthly EMIs (₹)
                              </label>
                              <input
                                type="text"
                                value={formData.existingEmi}
                                onChange={(e) => setFormData({ ...formData, existingEmi: e.target.value })}
                                placeholder="e.g. ₹8,000 or Nil"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 3. HOME LOAN */}
                      {selectedLoan.id === "home-loan" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div>
                            <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                              Property Purchase Status
                            </label>
                            <select
                              value={formData.propertyStage}
                              onChange={(e) => setFormData({ ...formData, propertyStage: e.target.value })}
                              className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                            >
                              <option value="Ready to Move Property">Ready to Move House / Flat</option>
                              <option value="Under Construction">Under Construction Project</option>
                              <option value="Resale Property">Resale Residential Property</option>
                              <option value="Plot + Construction">Plot Purchase + Self Construction</option>
                              <option value="Balance Transfer">Home Loan Balance Transfer + Top-Up</option>
                            </select>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Estimated Property Value (₹)
                              </label>
                              <input
                                type="text"
                                value={formData.propertyCost}
                                onChange={(e) => setFormData({ ...formData, propertyCost: e.target.value })}
                                placeholder="e.g. ₹80 Lakh"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Income Profile
                              </label>
                              <select
                                value={formData.employmentType}
                                onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Salaried Professional">Salaried Professional</option>
                                <option value="Self Employed Business">Business Owner / MSME</option>
                                <option value="Self Employed Professional">Doctor / CA / Lawyer</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. LOAN AGAINST PROPERTY */}
                      {selectedLoan.id === "lap" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div>
                            <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                              Property Type to Mortgage
                            </label>
                            <select
                              value={formData.propertyCategory}
                              onChange={(e) => setFormData({ ...formData, propertyCategory: e.target.value })}
                              className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                            >
                              <option value="Residential Property">Residential House / Villa / Flat</option>
                              <option value="Commercial Property">Commercial Office / Retail Shop</option>
                              <option value="Industrial Property">Industrial Shed / Factory Land</option>
                            </select>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Estimated Market Value (₹)
                              </label>
                              <input
                                type="text"
                                value={formData.propertyMarketValue}
                                onChange={(e) => setFormData({ ...formData, propertyMarketValue: e.target.value })}
                                placeholder="e.g. ₹2.5 Crore"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Property Ownership
                              </label>
                              <select
                                value={formData.propertyOwnership}
                                onChange={(e) => setFormData({ ...formData, propertyOwnership: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Self Owned">Single / Self Owned</option>
                                <option value="Joint Family">Joint / Co-Owned with Family</option>
                                <option value="Company Owned">Company / Firm Owned</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 5. EDUCATION LOAN */}
                      {selectedLoan.id === "education-loan" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Study Destination
                              </label>
                              <select
                                value={formData.studyDestination}
                                onChange={(e) => setFormData({ ...formData, studyDestination: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Abroad - USA / Canada">USA / Canada</option>
                                <option value="Abroad - UK / Europe">UK / Europe / Germany</option>
                                <option value="Abroad - Australia / NZ">Australia / New Zealand</option>
                                <option value="India - IIT/IIM/Premier">Premier Indian Institute (IIT/IIM)</option>
                                <option value="India - Other University">Other Indian University</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Degree Level
                              </label>
                              <select
                                value={formData.degreeLevel}
                                onChange={(e) => setFormData({ ...formData, degreeLevel: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Masters / MBA / MS">Masters / MBA / MS</option>
                                <option value="Undergraduate / Bachelors">Undergraduate / Bachelors</option>
                                <option value="Doctoral / PhD">PhD / Fellowship</option>
                              </select>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Co-Applicant Occupation
                              </label>
                              <input
                                type="text"
                                value={formData.coApplicantOccupation}
                                onChange={(e) => setFormData({ ...formData, coApplicantOccupation: e.target.value })}
                                placeholder="e.g. Salaried / Business"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Admission Status
                              </label>
                              <select
                                value={formData.admissionStatus}
                                onChange={(e) => setFormData({ ...formData, admissionStatus: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Confirmed Offer Letter Received">Offer Letter Received</option>
                                <option value="Applied / Awaiting Decision">Applied / Awaiting Result</option>
                                <option value="GRE/GMAT Cleared">GRE/GMAT/IELTS Cleared</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 6. MACHINERY LOAN */}
                      {selectedLoan.id === "machinery-loan" && (
                        <div className="space-y-4 pt-4 border-t border-slate-200">
                          <div>
                            <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                              Machinery Type / Description
                            </label>
                            <input
                              type="text"
                              value={formData.machineryDescription}
                              onChange={(e) => setFormData({ ...formData, machineryDescription: e.target.value })}
                              placeholder="e.g. 5-Axis CNC Machine, Food Packaging Line"
                              className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Quotation / Invoice Value (₹)
                              </label>
                              <input
                                type="text"
                                value={formData.machineryQuotation}
                                onChange={(e) => setFormData({ ...formData, machineryQuotation: e.target.value })}
                                placeholder="e.g. ₹45,00,000"
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm placeholder:text-slate-400 focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#26364D] mb-1.5">
                                Procurement Channel
                              </label>
                              <select
                                value={formData.procurementType}
                                onChange={(e) => setFormData({ ...formData, procurementType: e.target.value })}
                                className="w-full px-3 py-3 rounded-lg bg-white border border-slate-300 text-[#101E36] text-sm focus:outline-none focus:border-[#16835D] focus:ring-2 focus:ring-[#16835D]/10 font-medium"
                              >
                                <option value="Domestic / Indigenous OEM Purchase">Domestic OEM Manufacturer</option>
                                <option value="Direct Import Machinery">Direct Import Machinery</option>
                                <option value="Refurbished Certified Machine">Certified Refurbished</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={formStatus === "loading"}
                        className="w-full py-3.5 rounded-lg bg-[#16835D] text-white text-sm font-bold cursor-pointer flex items-center justify-center gap-2 mt-5 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {formStatus === "loading" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>Submitting {selectedLoan.title} Application...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit {selectedLoan.title} Application</span>
                            <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-slate-200 text-center">
                  <p className="text-xs text-slate-500 font-medium">
                    🔒 100% Confidential · Free Assessment · Zero Advance Fees
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}