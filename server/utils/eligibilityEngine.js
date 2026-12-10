/**
 * Deterministic, Rule-Based Multi-Scheme Eligibility Matching Engine
 * Evaluates a BusinessProfile against structured Scheme + SchemeEligibilityRule records.
 */

const CURRENT_YEAR = new Date().getFullYear();

function getNestedValue(obj, path) {
  if (!obj || !path) return undefined;
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function evaluateCondition(profile, condition) {
  const actual = getNestedValue(profile, condition.field);
  const expected = condition.value;

  if (actual === undefined || actual === null || actual === '') {
    return { status: 'missing', label: condition.label };
  }

  let passed = false;
  switch (condition.op) {
    case 'eq':
      passed = actual === expected;
      break;
    case 'neq':
      passed = actual !== expected;
      break;
    case 'in':
      passed = Array.isArray(expected) && expected.includes(actual);
      break;
    case 'not_in':
      passed = Array.isArray(expected) && !expected.includes(actual);
      break;
    case 'gte':
      passed = Number(actual) >= Number(expected);
      break;
    case 'lte':
      passed = Number(actual) <= Number(expected);
      break;
    case 'gt':
      passed = Number(actual) > Number(expected);
      break;
    case 'lt':
      passed = Number(actual) < Number(expected);
      break;
    case 'exists':
      passed = Boolean(actual);
      break;
    case 'contains_any':
      passed = Array.isArray(actual) && Array.isArray(expected) && expected.some((v) => actual.includes(v));
      break;
    default:
      passed = false;
  }

  return { status: passed ? 'pass' : 'fail', label: condition.label };
}

function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return 'N/A';
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function evaluateScheme(profile, scheme, rule) {
  const reasonsForMatching = [];
  const criteriaSatisfied = [];
  const criteriaNeedingVerification = [];
  const missingRequirements = [];
  const failureReasons = [];
  const nextSteps = [];

  // Guard: missing rule or paused/outdated scheme
  if (!rule || scheme.status === 'verification_required' || scheme.applicationWindowStatus === 'verification_required') {
    criteriaNeedingVerification.push(
      'Official scheme guidelines, state-specific notification, or active application window requires consultant verification.'
    );
  }

  if (scheme.applicationWindowStatus === 'call_based' || scheme.applicationWindowStatus === 'periodic') {
    criteriaNeedingVerification.push(
      `Applications are ${scheme.applicationWindowStatus === 'call_based' ? 'call-based' : 'periodic/cohort-based'}; verify current open call window on the official portal.`
    );
  }

  if (scheme.applicationWindowStatus === 'closed' || scheme.status === 'paused') {
    failureReasons.push('This scheme application window is currently marked as closed or paused.');
  } 

  // 1. Check Exclusions first
  if (rule && Array.isArray(rule.exclusions)) {
    for (const excl of rule.exclusions) {
      const res = evaluateCondition(profile, { ...excl, label: excl.reason });
      if (res.status === 'pass') {
        failureReasons.push(excl.reason);
      }
    }
  }

  // 2. Sector Check
  if (rule) {
    const sectors = rule.sectors || ['all'];
    if (sectors.includes('all') || sectors.includes(profile.sector)) {
      criteriaSatisfied.push(`Business sector (${profile.sector.replace(/_/g, ' ')}) is eligible`);
      reasonsForMatching.push(`Aligned with your ${profile.sector.replace(/_/g, ' ')} sector`);
    } else {
      failureReasons.push(`Sector "${profile.sector.replace(/_/g, ' ')}" is outside this scheme's covered sectors.`);
    }

    // 3. Business / Applicant Type Check
    const businessTypes = rule.businessTypes || ['all'];
    if (businessTypes.includes('all') || businessTypes.includes(profile.applicantType)) {
      criteriaSatisfied.push(`Applicant/entity type (${profile.applicantType.replace(/_/g, ' ')}) is permitted`);
    } else {
      failureReasons.push(`Entity type "${profile.applicantType.replace(/_/g, ' ')}" is not eligible under current scheme rules.`);
    }

    // 4. State & Rural/Urban Check
    const states = rule.states || ['all'];
    const normalizedState = (profile.state || '').toLowerCase();
    const stateMatch =
      states.includes('all') ||
      states.some((s) => s.toLowerCase() === normalizedState || s.toLowerCase() === 'all');
    if (stateMatch) {
      criteriaSatisfied.push(
        states.includes('all') ? 'Pan-India scheme availability' : `Available in ${profile.state}`
      );
    } else {
      failureReasons.push(`Scheme is restricted to specific states (${states.join(', ')}) and not ${profile.state}.`);
    }

    const ruralUrban = rule.ruralUrban || ['rural', 'urban', 'semi_urban'];
    if (ruralUrban.includes(profile.ruralUrban)) {
      criteriaSatisfied.push(`Location type (${profile.ruralUrban.replace(/_/g, ' ')}) is covered`);
    } else {
      failureReasons.push(`Location type "${profile.ruralUrban}" is not covered.`);
    }

    // 5. Business Stage Check
    const stages = rule.businessStages || ['all'];
    if (stages.includes('all') || stages.includes(profile.businessStage)) {
      criteriaSatisfied.push(`Business stage (${profile.businessStage.replace(/_/g, ' ')}) matches scheme scope`);
      reasonsForMatching.push(`Supports ${profile.businessStage.replace(/_/g, ' ')} stage businesses`);
    } else {
      failureReasons.push(`Business stage "${profile.businessStage.replace(/_/g, ' ')}" does not match scheme stage criteria.`);
    }

    // 6. Structured Requirements
    const req = rule.requirements || {};

    // Udyam
    if (req.udyamRegistration === 'required') {
      if (profile.udyamRegistration === 'yes') {
        criteriaSatisfied.push('Udyam Registration is active');
      } else if (profile.udyamRegistration === 'applied') {
        criteriaNeedingVerification.push('Udyam Registration is currently in "Applied" status — certificate needed before filing.');
        missingRequirements.push('Active Udyam Registration Certificate');
      } else {
        failureReasons.push('Mandatory Udyam Registration is not yet completed.');
        missingRequirements.push('Udyam MSME Registration');
        nextSteps.push('Complete free Udyam Registration on udyamregistration.gov.in before applying.');
      }
    } else if (req.udyamRegistration === 'preferred' && profile.udyamRegistration === 'yes') {
      criteriaSatisfied.push('Udyam Registration available (strengthens application)');
    }

    // DPIIT
    if (req.dpiitRecognition === 'required') {
      if (profile.dpiitRecognition === 'yes') {
        criteriaSatisfied.push('DPIIT Startup Recognition is active');
      } else if (profile.dpiitRecognition === 'applied') {
        criteriaNeedingVerification.push('DPIIT Startup Recognition is pending approval.');
        missingRequirements.push('Approved DPIIT Startup Recognition Certificate');
      } else {
        failureReasons.push('Mandatory DPIIT Startup Recognition is required for this scheme.');
        missingRequirements.push('DPIIT Startup Recognition');
        nextSteps.push('Apply for DPIIT recognition on the Startup India portal if incorporated as Pvt Ltd, LLP, or Partnership.');
      }
    } else if (req.dpiitRecognition === 'preferred' && profile.dpiitRecognition === 'yes') {
      criteriaSatisfied.push('DPIIT Startup Recognition available');
    }

    // GST
    if (req.gstRegistration === 'required') {
      if (profile.gstRegistration === 'yes') {
        criteriaSatisfied.push('GST Registration is active');
      } else {
        failureReasons.push('GST Registration is mandatory for this scheme.');
        missingRequirements.push('Active GST Registration');
      }
    }

    // Project Cost Min/Max
    if (req.minimumProjectCost !== null && req.minimumProjectCost !== undefined) {
      if (profile.totalProjectCost === null || profile.totalProjectCost === undefined) {
        criteriaNeedingVerification.push(`Minimum project cost of ${formatINR(req.minimumProjectCost)} needs confirmation.`);
      } else if (Number(profile.totalProjectCost) >= Number(req.minimumProjectCost)) {
        criteriaSatisfied.push(`Project cost meets minimum threshold (${formatINR(req.minimumProjectCost)})`);
      } else {
        failureReasons.push(`Project cost (${formatINR(profile.totalProjectCost)}) is below the minimum ${formatINR(req.minimumProjectCost)}.`);
      }
    }

    if (req.maximumProjectCost !== null && req.maximumProjectCost !== undefined) {
      if (profile.totalProjectCost === null || profile.totalProjectCost === undefined) {
        criteriaNeedingVerification.push(`Project cost must be within ceiling of ${formatINR(req.maximumProjectCost)}.`);
      } else if (Number(profile.totalProjectCost) <= Number(req.maximumProjectCost)) {
        criteriaSatisfied.push(`Project cost is within scheme ceiling (${formatINR(req.maximumProjectCost)})`);
      } else {
        failureReasons.push(`Project cost (${formatINR(profile.totalProjectCost)}) exceeds scheme ceiling of ${formatINR(req.maximumProjectCost)}.`);
      }
    }

    // Funding Required Min/Max
    if (req.minimumFundingRequired !== null && req.minimumFundingRequired !== undefined) {
      if (profile.fundingRequired === null || profile.fundingRequired === undefined) {
        criteriaNeedingVerification.push(`Minimum funding requirement of ${formatINR(req.minimumFundingRequired)} needs confirmation.`);
      } else if (Number(profile.fundingRequired) >= Number(req.minimumFundingRequired)) {
        criteriaSatisfied.push(`Requested funding meets minimum requirement (${formatINR(req.minimumFundingRequired)})`);
      } else {
        failureReasons.push(`Requested funding (${formatINR(profile.fundingRequired)}) is below minimum ${formatINR(req.minimumFundingRequired)}.`);
      }
    }

    if (req.maximumFundingRequired !== null && req.maximumFundingRequired !== undefined) {
      if (profile.fundingRequired === null || profile.fundingRequired === undefined) {
        criteriaNeedingVerification.push(`Funding requirement must be within ${formatINR(req.maximumFundingRequired)}.`);
      } else if (Number(profile.fundingRequired) <= Number(req.maximumFundingRequired)) {
        criteriaSatisfied.push(`Requested funding is within scheme limit (${formatINR(req.maximumFundingRequired)})`);
        reasonsForMatching.push(`Funding need (${formatINR(profile.fundingRequired)}) fits within scheme ceiling`);
      } else {
        failureReasons.push(`Requested funding (${formatINR(profile.fundingRequired)}) exceeds scheme limit of ${formatINR(req.maximumFundingRequired)}.`);
      }
    }

    // Vintage Years
    if (req.maximumVintageYears !== null && req.maximumVintageYears !== undefined) {
      if (!profile.establishmentYear) {
        criteriaNeedingVerification.push(`Business age must be <= ${req.maximumVintageYears} years (establishment year not provided).`);
      } else {
        const age = Math.max(0, CURRENT_YEAR - Number(profile.establishmentYear));
        if (age <= req.maximumVintageYears) {
          criteriaSatisfied.push(`Entity vintage (${age} yrs) is within ${req.maximumVintageYears}-year limit`);
        } else {
          failureReasons.push(`Entity vintage (${age} yrs) exceeds maximum ${req.maximumVintageYears} years allowed.`);
        }
      }
    }

    if (req.minimumVintageYears !== null && req.minimumVintageYears !== undefined) {
      if (!profile.establishmentYear) {
        criteriaNeedingVerification.push(`Minimum vintage of ${req.minimumVintageYears} years needs verification.`);
      } else {
        const age = Math.max(0, CURRENT_YEAR - Number(profile.establishmentYear));
        if (age >= req.minimumVintageYears) {
          criteriaSatisfied.push(`Entity vintage (${age} yrs) meets minimum ${req.minimumVintageYears}-year requirement`);
        } else {
          failureReasons.push(`Entity vintage (${age} yrs) is below minimum ${req.minimumVintageYears} years.`);
        }
      }
    }

    // New vs Existing unit
    if (req.newUnitOnly && (profile.businessStage === 'existing_business' || profile.businessStage === 'business_expansion')) {
      failureReasons.push('Scheme is restricted to new/greenfield units only.');
    }
    if (req.existingUnitOnly && (profile.businessStage === 'idea_stage' || profile.businessStage === 'pre_startup')) {
      failureReasons.push('Scheme requires an existing operational business unit.');
    }

    // 7. Custom Logic Groups (AND / OR)
    if (Array.isArray(rule.logicGroups)) {
      for (const group of rule.logicGroups) {
        const results = (group.conditions || []).map((c) => evaluateCondition(profile, c));
        if (group.operator === 'OR') {
          const anyPass = results.some((r) => r.status === 'pass');
          const anyMissing = results.some((r) => r.status === 'missing');
          if (anyPass) {
            const passedLabels = results.filter((r) => r.status === 'pass').map((r) => r.label);
            criteriaSatisfied.push(passedLabels.join(' / '));
          } else if (anyMissing) {
            criteriaNeedingVerification.push(group.label || 'Additional eligibility condition needs verification.');
          } else {
            failureReasons.push(group.label || 'Mandatory OR eligibility condition not met.');
          }
        } else {
          // AND
          for (const r of results) {
            if (r.status === 'pass') criteriaSatisfied.push(r.label);
            else if (r.status === 'missing') criteriaNeedingVerification.push(`${r.label} (needs verification)`);
            else failureReasons.push(`Requirement not met: ${r.label}`);
          }
        }
      }
    }

    // 8. Verification checklist items from rule
    if (Array.isArray(rule.verificationChecklist)) {
      for (const item of rule.verificationChecklist) {
        criteriaNeedingVerification.push(item);
      }
    }
  }

  // Determine Final Status
  let status = 'POTENTIALLY_ELIGIBLE';
  if (failureReasons.length > 0) {
    status = 'NOT_CURRENTLY_ELIGIBLE';
  } else if (
    !rule ||
    scheme.status === 'verification_required' ||
    scheme.applicationWindowStatus === 'verification_required'
  ) {
    status = 'VERIFICATION_REQUIRED';
  } else if (criteriaNeedingVerification.length === 0 && missingRequirements.length === 0) {
    status = 'LIKELY_ELIGIBLE';
  } else if (
    missingRequirements.length === 0 &&
    criteriaNeedingVerification.length <= 2 &&
    scheme.applicationWindowStatus === 'open'
  ) {
    // All user-supplied mandatory conditions passed; remaining items are standard bank/authority appraisal checks
    status = 'LIKELY_ELIGIBLE';
  } else {
    status = 'POTENTIALLY_ELIGIBLE';
  }

  // Build Default Next Steps
  if (status === 'LIKELY_ELIGIBLE' || status === 'POTENTIALLY_ELIGIBLE') {
    nextSteps.push('Keep your Detailed Project Report (DPR) and entity registration documents ready.');
    if (scheme.isIndirectFundOfFunds) {
      nextSteps.push('Prepare an institutional pitch deck to approach SEBI-registered AIFs backed by this Fund of Funds.');
    } else {
      nextSteps.push('Consult an Artho Vista advisor to validate document readiness and initiate official filing.');
    }
  } else if (status === 'VERIFICATION_REQUIRED') {
    nextSteps.push('Request an Artho Vista consultant review to verify current state/department notification and window status.');
  } else if (nextSteps.length === 0) {
    nextSteps.push('Review the unmet requirements above or speak with an Artho Vista advisor for alternative schemes.');
  }

  // Match score for sorting
  let matchScore = 0;
  if (status === 'LIKELY_ELIGIBLE') matchScore = 90 + Math.min(10, criteriaSatisfied.length);
  else if (status === 'POTENTIALLY_ELIGIBLE') matchScore = 65 + Math.min(15, criteriaSatisfied.length * 2);
  else if (status === 'VERIFICATION_REQUIRED') matchScore = 50;
  else matchScore = Math.max(10, 35 - failureReasons.length * 5);

  const indicativeBenefitNote = scheme.isIndirectFundOfFunds
    ? scheme.fundOfFundsNote || 'Fund of Funds programmes invest via SEBI-registered AIFs rather than direct grants.'
    : 'Preliminary match only. Actual benefit, ceiling, and sanction depend on document verification and authority/lender approval.';

  return {
    status,
    matchScore,
    reasonsForMatching: reasonsForMatching.length > 0 ? reasonsForMatching : ['Evaluated against your business profile and funding preferences'],
    criteriaSatisfied,
    criteriaNeedingVerification,
    missingRequirements,
    failureReasons,
    requiredDocuments: scheme.requiredDocuments || [],
    nextSteps,
    indicativeBenefitNote,
  };
}

function shouldEvaluateScheme(profile, scheme, rule) {
  const supportTypes = profile.supportTypes || [];
  if (supportTypes.length === 0 || supportTypes.includes('not_sure')) {
    return true;
  }
  const ruleSupportTypes = (rule && rule.supportTypes) || [];
  if (ruleSupportTypes.length === 0) return true;
  return supportTypes.some((st) => ruleSupportTypes.includes(st));
}

function evaluateAllSchemes(profile, schemesWithRules) {
  const results = [];
  for (const { scheme, rule } of schemesWithRules) {
    if (scheme.status === 'archived') continue;
    if (!shouldEvaluateScheme(profile, scheme, rule)) continue;

    const evaluation = evaluateScheme(profile, scheme, rule);
    results.push({
      scheme,
      rule,
      evaluation,
    });
  }

  // Sort: LIKELY_ELIGIBLE -> POTENTIALLY_ELIGIBLE -> VERIFICATION_REQUIRED -> NOT_CURRENTLY_ELIGIBLE
  results.sort((a, b) => b.evaluation.matchScore - a.evaluation.matchScore);

  const summaryCounts = {
    totalEvaluated: results.length,
    likelyEligible: results.filter((r) => r.evaluation.status === 'LIKELY_ELIGIBLE').length,
    potentiallyEligible: results.filter((r) => r.evaluation.status === 'POTENTIALLY_ELIGIBLE').length,
    notCurrentlyEligible: results.filter((r) => r.evaluation.status === 'NOT_CURRENTLY_ELIGIBLE').length,
    verificationRequired: results.filter((r) => r.evaluation.status === 'VERIFICATION_REQUIRED').length,
  };

  return { results, summaryCounts };
}

module.exports = {
  evaluateScheme,
  evaluateAllSchemes,
  evaluateCondition,
  formatINR,
};
