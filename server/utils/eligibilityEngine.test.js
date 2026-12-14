// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { evaluateScheme, evaluateAllSchemes } from './eligibilityEngine';

describe('Deterministic Eligibility Matching Engine', () => {
  const samplePmegpScheme = {
    code: 'PMEGP',
    schemeName: 'PMEGP',
    category: 'subsidies_tax',
    department: 'KVIC',
    status: 'active',
    applicationWindowStatus: 'open',
    requiredDocuments: ['DPR'],
  };

  const samplePmegpRule = {
    sectors: ['manufacturing', 'services'],
    businessTypes: ['individual', 'proprietorship'],
    states: ['all'],
    ruralUrban: ['rural', 'urban'],
    businessStages: ['idea_stage', 'pre_startup', 'newly_registered'],
    supportTypes: ['capital_subsidy', 'not_sure'],
    requirements: {
      newUnitOnly: true,
      maximumProjectCost: 5000000,
    },
    exclusions: [
      {
        field: 'businessStage',
        op: 'in',
        value: ['existing_business', 'business_expansion'],
        reason: 'PMEGP is strictly for new micro-enterprises.',
      },
    ],
  };

  it('marks profile as LIKELY_ELIGIBLE when all mandatory conditions pass', () => {
    const profile = {
      businessName: 'New Spice Unit',
      applicantType: 'proprietorship',
      sector: 'manufacturing',
      state: 'Uttar Pradesh',
      ruralUrban: 'rural',
      businessStage: 'pre_startup',
      udyamRegistration: 'no',
      dpiitRecognition: 'not_applicable',
      gstRegistration: 'no',
      totalProjectCost: 2500000,
      fundingRequired: 2000000,
      supportTypes: ['capital_subsidy'],
    };

    const res = evaluateScheme(profile, samplePmegpScheme, samplePmegpRule);
    expect(res.status).toBe('LIKELY_ELIGIBLE');
    expect(res.failureReasons).toHaveLength(0);
    expect(res.criteriaSatisfied.length).toBeGreaterThan(0);
  });

  it('marks profile as NOT_CURRENTLY_ELIGIBLE when exclusion triggers', () => {
    const profile = {
      businessName: 'Old Factory',
      applicantType: 'proprietorship',
      sector: 'manufacturing',
      state: 'Maharashtra',
      ruralUrban: 'urban',
      businessStage: 'existing_business',
      totalProjectCost: 2000000,
      supportTypes: ['capital_subsidy'],
    };

    const res = evaluateScheme(profile, samplePmegpScheme, samplePmegpRule);
    expect(res.status).toBe('NOT_CURRENTLY_ELIGIBLE');
    expect(res.failureReasons.some((r) => r.includes('new micro-enterprises'))).toBe(true);
  });

  it('supports OR logic groups (e.g. Stand-Up India Women or SC/ST)', () => {
    const standUpScheme = {
      code: 'STAND-UP',
      schemeName: 'Stand-Up India',
      category: 'business_loans',
      department: 'MoF',
      status: 'active',
      applicationWindowStatus: 'open',
      requiredDocuments: [],
    };
    const standUpRule = {
      sectors: ['manufacturing'],
      businessTypes: ['proprietorship'],
      states: ['all'],
      ruralUrban: ['urban'],
      businessStages: ['pre_startup'],
      supportTypes: ['business_loan'],
      requirements: {},
      logicGroups: [
        {
          operator: 'OR',
          label: 'Women or SC/ST ownership required',
          conditions: [
            { field: 'isWomenOwned', op: 'eq', value: true, label: 'Women-owned' },
            { field: 'specialCategory', op: 'in', value: ['sc', 'st'], label: 'SC/ST promoter' },
          ],
        },
      ],
    };

    const womenProfile = {
      applicantType: 'proprietorship',
      sector: 'manufacturing',
      state: 'Delhi',
      ruralUrban: 'urban',
      businessStage: 'pre_startup',
      isWomenOwned: true,
      specialCategory: 'general',
    };
    expect(evaluateScheme(womenProfile, standUpScheme, standUpRule).status).toBe('LIKELY_ELIGIBLE');

    const generalMaleProfile = {
      ...womenProfile,
      isWomenOwned: false,
      specialCategory: 'general',
    };
    expect(evaluateScheme(generalMaleProfile, standUpScheme, standUpRule).status).toBe('NOT_CURRENTLY_ELIGIBLE');
  });

  it('marks scheme as VERIFICATION_REQUIRED when scheme status is verification_required', () => {
    const stateScheme = {
      ...samplePmegpScheme,
      code: 'STATE-POLICY',
      status: 'verification_required',
      applicationWindowStatus: 'verification_required',
    };
    const profile = {
      applicantType: 'proprietorship',
      sector: 'manufacturing',
      state: 'Uttar Pradesh',
      ruralUrban: 'urban',
      businessStage: 'pre_startup',
      totalProjectCost: 1500000,
    };

    const res = evaluateScheme(profile, stateScheme, samplePmegpRule);
    expect(res.status).toBe('VERIFICATION_REQUIRED');
  });

  it('evaluates all categories when supportTypes includes not_sure', () => {
    const profile = {
      applicantType: 'proprietorship',
      sector: 'manufacturing',
      state: 'Gujarat',
      ruralUrban: 'urban',
      businessStage: 'pre_startup',
      supportTypes: ['not_sure'],
    };

    const { results, summaryCounts } = evaluateAllSchemes(profile, [
      { scheme: samplePmegpScheme, rule: samplePmegpRule },
    ]);
    expect(results).toHaveLength(1);
    expect(summaryCounts.totalEvaluated).toBe(1);
  });
});
