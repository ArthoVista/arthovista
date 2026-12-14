import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { syncEligibilityLeadToCrm } = require('./crmSyncService');

describe('crmSyncService', () => {
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    process.env.CRM_WEBHOOK_URL = 'https://crm.example.com/api/webhooks/website-eligibility';
    process.env.CRM_WEBHOOK_SECRET = 'test-secret';
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('awaits webhook delivery and returns resolved result', async () => {
    let settled = false;
    globalThis.fetch = vi.fn().mockImplementation(async () => {
      await new Promise((r) => setTimeout(r, 20));
      settled = true;
      return {
        ok: true,
        status: 201,
        text: async () => JSON.stringify({ success: true, leadId: 'LD-10299' }),
      };
    });

    const result = await syncEligibilityLeadToCrm({
      lead: { _id: 'lead-1', fullName: 'Test User', mobileNumber: '+919876543210' },
      assessment: { assessmentId: 'AV-ELIG-2026-TEST' },
      report: { reportId: 'AV-RPT-2026-TEST' },
      results: [],
    });

    expect(settled).toBe(true);
    expect(result.ok).toBe(true);
    expect(result.data.leadId).toBe('LD-10299');
  });

  it('catches webhook errors non-fatally so user responses never fail', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('network timeout'));

    const result = await syncEligibilityLeadToCrm({
      lead: { _id: 'lead-2', fullName: 'Test User', mobileNumber: '+919876543210' },
      assessment: { assessmentId: 'AV-ELIG-2026-FAIL' },
      report: null,
      results: [],
    });

    expect(result.ok).toBe(false);
    expect(result.error).toContain('network timeout');
  });
});
