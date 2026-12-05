export const STATE_IMPACT = {
    "IN-AP": { funding: "₹42L", businesses: "18+" },
    "IN-AR": { funding: "₹18L", businesses: "8+" },
    "IN-AS": { funding: "₹56L", businesses: "24+" },
    "IN-BR": { funding: "₹85L", businesses: "38+" },
    "IN-CT": { funding: "₹39L", businesses: "17+" },
    "IN-GA": { funding: "₹22L", businesses: "9+" },
    "IN-GJ": { funding: "₹1.2Cr", businesses: "52+" },
    "IN-HR": { funding: "₹95L", businesses: "41+" },
    "IN-HP": { funding: "₹31L", businesses: "14+" },
    "IN-JH": { funding: "₹47L", businesses: "21+" },
    "IN-KA": { funding: "₹1.5Cr", businesses: "64+" },
    "IN-KL": { funding: "₹78L", businesses: "33+" },
    "IN-MP": { funding: "₹68L", businesses: "29+" },
    "IN-MH": { funding: "₹2.1Cr", businesses: "86+" },
    "IN-MN": { funding: "₹16L", businesses: "7+" },
    "IN-ML": { funding: "₹14L", businesses: "6+" },
    "IN-MZ": { funding: "₹12L", businesses: "5+" },
    "IN-NL": { funding: "₹19L", businesses: "8+" },
    "IN-OR": { funding: "₹72L", businesses: "31+" },
    "IN-PB": { funding: "₹83L", businesses: "36+" },
    "IN-RJ": { funding: "₹91L", businesses: "40+" },
    "IN-SK": { funding: "₹11L", businesses: "5+" },
    "IN-TN": { funding: "₹1.4Cr", businesses: "61+" },
    "IN-TG": { funding: "₹1.1Cr", businesses: "47+" },
    "IN-TR": { funding: "₹21L", businesses: "9+" },
    "IN-UP": { funding: "₹1.7Cr", businesses: "73+" },
    "IN-UT": { funding: "₹48L", businesses: "20+" },
    "IN-WB": { funding: "₹1.05Cr", businesses: "45+" }
};
export const STATE_CONTENT = {
    "IN-AP": {
        name: "Andhra Pradesh",
        schemes: [
            { name: "AP MSME Policy 4.0", benefit: "Micro: 25% FCI, up to ₹25L", type: "Capital subsidy" },
            { name: "Special category incentives", benefit: "Micro: 45%, up to ₹45L", type: "Enhanced subsidy" },
            { name: "Power cost support", benefit: "₹1/unit for 5 years", type: "Power subsidy" }
        ]
    },
    "IN-AR": {
        name: "Arunachal Pradesh",
        schemes: [
            { name: "Industrial Development Policy 2025", benefit: "Up to 50%, max ₹30L in specified slabs", type: "Capital subsidy" },
            { name: "Term-loan interest support", benefit: "5–8%, by category", type: "Interest subsidy" },
            { name: "Working capital support", benefit: "5%, capped at ₹50L", type: "Interest assistance" }
        ]
    },
    "IN-AS": {
        name: "Assam",
        schemes: [
            { name: "Industrial & Investment Policy 2019", benefit: "2% interest support for 5 years", type: "Working capital" },
            { name: "Power subsidy", benefit: "₹2/unit for 5 years", type: "Power subsidy" },
            { name: "Quality certification", benefit: "75%, up to ₹10L", type: "Certification support" }
        ]
    },
    "IN-BR": {
        name: "Bihar",
        status: "Fresh application guidelines to be checked",
        schemes: [
            { name: "Bihar MSME Policy 2026", benefit: "40%, up to ₹20L for specified units", type: "Capital subsidy" },
            { name: "Interest subvention", benefit: "1% for 2 years, up to ₹5L", type: "Interest support" }
        ]
    },
    "IN-CT": {
        name: "Chhattisgarh",
        schemes: [
            { name: "Industrial Development Policy 2024–30", benefit: "Micro: generally 30–40% FCI", type: "Capital subsidy" },
            { name: "Net SGST reimbursement", benefit: "Subject to policy limits", type: "Tax reimbursement" }
        ]
    },
    "IN-GA": {
        name: "Goa",
        schemes: [
            { name: "Capital Subsidy Scheme", benefit: "Micro: 30%, up to ₹10L", type: "Capital subsidy" },
            { name: "Small unit subsidy", benefit: "30%, up to ₹20L", type: "Capital subsidy" },
            { name: "Interest subsidy", benefit: "30% of interest paid, subject to caps", type: "Interest support" }
        ]
    },
    "IN-GJ": {
        name: "Gujarat",
        schemes: [
            { name: "Aatmanirbhar Gujarat MSME Scheme", benefit: "Micro: 10–25%, by location category", type: "Capital subsidy" },
            { name: "Term-loan interest support", benefit: "5–7%, by category", type: "Interest subsidy" }
        ]
    },
    "IN-HR": {
        name: "Haryana",
        schemes: [
            { name: "Progressive MSME & Export Policy 2026", benefit: "15–30% of eligible investment", type: "Capital subsidy" },
            { name: "Priority entrepreneur support", benefit: "Additional eligible assistance", type: "Special incentives" }
        ]
    },
    "IN-HP": {
        name: "Himachal Pradesh",
        schemes: [
            { name: "Mukhyamantri Swavalamban Yojana", benefit: "25% male / 30% women", type: "Capital subsidy" },
            { name: "Interest subsidy", benefit: "5% for 5 years", type: "Interest subsidy" },
            { name: "Eligible investment", benefit: "Plant & machinery up to ₹40L", type: "Investment limit" }
        ]
    },
    "IN-JH": {
        name: "Jharkhand",
        schemes: [
            { name: "Jharkhand MSME Policy 2023", benefit: "Micro: 40% of eligible FCI", type: "Capital subsidy" },
            { name: "Interest subsidy", benefit: "5% annually for 5 years", type: "Interest subsidy" },
            { name: "CGTMSE fee support", benefit: "Eligible fee reimbursement", type: "Fee reimbursement" }
        ]
    },
    "IN-KA": {
        name: "Karnataka",
        schemes: [
            { name: "Industrial Policy 2025–30", benefit: "Micro: 10–30%, zone-wise", type: "Capital subsidy" },
            { name: "Special-category micro units", benefit: "15–35%, zone-wise", type: "Enhanced subsidy" },
            { name: "Small unit assistance", benefit: "Zone-based caps up to ₹2.25Cr", type: "Investment support" }
        ]
    },
    "IN-KL": {
        name: "Kerala",
        schemes: [
            { name: "Kerala Entrepreneur Loan Scheme", benefit: "Eligible loans up to ₹10L", type: "Interest support" },
            { name: "Entrepreneur Support Scheme", benefit: "15–45%, by category", type: "Capital assistance" }
        ]
    },
    "IN-MP": {
        name: "Madhya Pradesh",
        schemes: [
            { name: "MP MSME Development Policy 2025", benefit: "Assistance up to 40% of eligible investment", type: "Investment assistance" },
            { name: "Special entrepreneur assistance", benefit: "Additional annual support for eligible women and SC/ST entrepreneurs", type: "Special incentives" }
        ]
    },
    "IN-MH": {
        name: "Maharashtra",
        schemes: [
            { name: "District Industries Centre Loan Scheme", benefit: "Project-based; no universal loan cap", type: "Bank-linked loan" },
            { name: "DIC seed-capital support", benefit: "As prescribed under applicable scheme rules", type: "State assistance" }
        ]
    },
    "IN-MN": {
        name: "Manipur",
        schemes: [
            { name: "WE Manipur Scheme", benefit: "₹10,000 first-phase grant per eligible SHG member", type: "Grant-in-aid" },
            { name: "Later scheme phases", benefit: "Interest-free loans up to ₹20,000", type: "Phased credit" }
        ]
    },
    "IN-ML": {
        name: "Meghalaya",
        status: "Fresh registration closed as per supplied document",
        schemes: [
            { name: "MIIPP / UNNATI-linked incentives", benefit: "Existing registered beneficiaries only", type: "Investment incentives" },
            { name: "Registration status", benefit: "Deadline recorded: 31 March 2026", type: "Application status" }
        ]
    },
    "IN-MZ": {
        name: "Mizoram",
        schemes: [
            { name: "Bana Kaih Handholding Scheme", benefit: "Project finance up to ₹50L under original scheme", type: "Bank-linked credit" },
            { name: "Interest subvention", benefit: "For eligible compliant borrowers", type: "Interest support" },
            { name: "Handholding 3.0", benefit: "Check current phase guidelines", type: "Current scheme phase" }
        ]
    },
    "IN-NL": {
        name: "Nagaland",
        schemes: [
            { name: "Chief Minister's Micro Finance Initiative", benefit: "Approx. 60% bank loan", type: "Bank finance" },
            { name: "Government subsidy", benefit: "Approx. 30% of project structure", type: "Back-ended subsidy" },
            { name: "Beneficiary contribution", benefit: "Approx. 10%", type: "Own contribution" }
        ]
    },
    "IN-OR": {
        name: "Odisha",
        schemes: [
            { name: "Odisha MSME Development Policy 2022", benefit: "50% eligible term-loan interest", type: "Interest subsidy" },
            { name: "Interest support ceiling", benefit: "Up to ₹1Cr, subject to eligibility", type: "Reimbursement" },
            { name: "Net SGST reimbursement", benefit: "Varies by unit category", type: "Tax reimbursement" }
        ]
    },
    "IN-PB": {
        name: "Punjab",
        schemes: [
            { name: "Industrial & Business Development Policy 2026", benefit: "Up to 20% FCI, max ₹10Cr", type: "Capital subsidy" },
            { name: "Net SGST reimbursement", benefit: "75%, subject to overall ceilings", type: "Tax reimbursement" },
            { name: "Other fiscal incentives", benefit: "Electricity-duty and stamp-duty relief", type: "Duty relief" }
        ]
    },
    "IN-RJ": {
        name: "Rajasthan",
        schemes: [
            { name: "Vishwakarma Yuva Udyami Protsahan", benefit: "8% interest up to ₹1Cr", type: "Interest subsidy" },
            { name: "Margin-money grant", benefit: "25% of loan, max ₹5L", type: "Grant" },
            { name: "Mukhyamantri Yuva Swarojgar", benefit: "Fully subsidised interest for eligible loans", type: "Interest support" }
        ]
    },
    "IN-SK": {
        name: "Sikkim",
        schemes: [
            { name: "Skilled Youth Startup Scheme", benefit: "Project cost up to ₹20L", type: "Bank-linked subsidy" },
            { name: "SYSS subsidy", benefit: "35% general / 50% specified categories", type: "Subsidy" },
            { name: "Sikkim Startup Policy 2025", benefit: "Seed funding up to ₹15L", type: "Startup funding" }
        ]
    },
    "IN-TN": {
        name: "Tamil Nadu",
        schemes: [
            { name: "NEEDS", benefit: "25% subsidy, max ₹50L", type: "Capital subsidy" },
            { name: "NEEDS term loan", benefit: "Up to ₹5Cr", type: "Term loan" },
            { name: "Interest subvention", benefit: "3% under NEEDS", type: "Interest support" }
        ]
    },
    "IN-TG": {
        name: "Telangana",
        schemes: [
            { name: "Telangana MSME Policy 2024", benefit: "Capital subsidy up to 15% FCI", type: "Capital subsidy" },
            { name: "Electricity support", benefit: "₹1/unit for eligible units", type: "Power support" },
            { name: "Pavala Vaddi", benefit: "Interest support by loan category", type: "Interest subsidy" }
        ]
    },
    "IN-TR": {
        name: "Tripura",
        schemes: [
            { name: "TIIPIS 2022", benefit: "30% FCI, max ₹1Cr", type: "Capital subsidy" },
            { name: "Thrust industry incentives", benefit: "40%, max ₹1.25Cr", type: "Enhanced subsidy" }
        ]
    },
    "IN-UP": {
        name: "Uttar Pradesh",
        schemes: [
            { name: "UP MSME Promotion Policy 2022", benefit: "Investment assistance up to 25% FCI", type: "Capital subsidy" },
            { name: "MYUVA Phase 1", benefit: "Loan up to ₹5L; 100% interest subsidy", type: "Interest-free loan" },
            { name: "MYUVA Phase 2", benefit: "₹10–20L loan; 50% interest subsidy", type: "Interest subsidy" }
        ]
    },
    "IN-UT": {
        name: "Uttarakhand",
        schemes: [
            { name: "Uttarakhand MSME Policy 2023", benefit: "Micro: 4% interest subsidy", type: "Interest subsidy" },
            { name: "Small units", benefit: "3% interest subsidy", type: "Interest subsidy" },
            { name: "Medium units", benefit: "2% interest subsidy", type: "Interest subsidy" }
        ]
    },
    "IN-WB": {
        name: "West Bengal",
        schemes: [
            { name: "Bhabishyat Credit Card Scheme", benefit: "Loan up to ₹5L", type: "Collateral-free bank loan" },
            { name: "Margin-money grant", benefit: "10% of project cost, max ₹25,000", type: "Grant" },
            { name: "Beneficiary interest rate", benefit: "4%, subject to scheme terms", type: "Interest support" }
        ]
    }
};