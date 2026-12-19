import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { normalizeIndianMobile, verifyMobileReachability } = require("../../server/services/twilioService");
const { buildEmiWebhookPayload } = require("../../server/services/crmSyncService");

test("verifyMobileReachability rejects invalid format and gracefully handles missing Twilio creds", async () => {
  assert.equal(normalizeIndianMobile("9876543210"), "+919876543210");
  assert.equal(normalizeIndianMobile("12345"), null);

  const invalid = await verifyMobileReachability("12345");
  assert.equal(invalid.ok, false);
  assert.equal(invalid.lookupStatus, "invalid_format");

  const validNoCreds = await verifyMobileReachability("9876543210");
  assert.equal(validNoCreds.ok, true);
  assert.equal(validNoCreds.mobileNumber, "+919876543210");
  assert.ok(validNoCreds.checkedAt);
});

test("buildEmiWebhookPayload maps Twilio Lookup metadata with zero OTP fields", () => {
  const payload = buildEmiWebhookPayload({
    eventId: "emi_calc:test",
    externalLeadId: "EMI_9876543210_1000000_10.5_5y",
    fullName: "Ananya Verma",
    mobileNumber: "+919876543210",
    email: "ananya@example.com",
    businessName: "Verma Foods",
    consent: true,
    preferredScheme: "PM-FME",
    requestedLoanAmount: 1000000,
    interestRate: 10.5,
    loanTenure: 5,
    tenureUnit: "years",
    monthlyEmi: 21494,
    totalInterestPayable: 289634,
    totalRepaymentAmount: 1289634,
    businessCategory: "Food Processing",
    businessStage: "Newly Established",
    applicantCategory: "Woman Entrepreneur",
    recommendedSchemes: [{ schemeCode: "PM_FME", schemeName: "PM-FME" }],
    phoneValidationStatus: "valid_reachable",
    phoneLineStatus: "reachable",
    phoneLineType: "mobile",
    phoneLookupAt: "2026-12-19T08:00:00.000Z",
  });

  assert.equal(payload.phoneValidationStatus, "valid_reachable");
  assert.equal(payload.phoneLineStatus, "reachable");
  assert.equal(payload.phoneLineType, "mobile");
  assert.equal(payload.consent, true);
  assert.equal("otpVerificationStatus" in payload, false);
  assert.equal("otpVerificationSid" in payload, false);
});
