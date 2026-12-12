const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const connectDB = require('../config/db');
const Lead = require('../models/Lead');
const EligibilityAssessment = require('../models/EligibilityAssessment');
const AssessmentResult = require('../models/AssessmentResult');
const GeneratedReport = require('../models/GeneratedReport');
const { pushEligibilityLeadToCrm } = require('../services/crmSyncService');

const forceRefresh = process.argv.includes('--force');

async function waitForMongoConnection(timeoutMs = 15000) {
  const started = Date.now();
  while (mongoose.connection.readyState !== 1) {
    if (Date.now() - started > timeoutMs) {
      throw new Error('Timed out waiting for MongoDB connection.');
    }
    await new Promise((r) => setTimeout(r, 250));
  }
}

async function run() {
  if (!process.env.CRM_WEBHOOK_URL) {
    throw new Error('CRM_WEBHOOK_URL is not set in .env');
  }

  await connectDB();
  await waitForMongoConnection();

  const leads = await Lead.find({}).sort({ createdAt: 1 }).lean();
  console.log(`Found ${leads.length} eligibility lead(s) in MongoDB.`);

  let created = 0;
  let updated = 0;
  let alreadyProcessed = 0;
  let failed = 0;

  for (const lead of leads) {
    try {
      const [assessment, report, results] = await Promise.all([
        lead.assessmentId
          ? EligibilityAssessment.findById(lead.assessmentId).lean()
          : null,
        lead.assessmentId
          ? GeneratedReport.findOne({ assessmentId: lead.assessmentId }).lean()
          : null,
        lead.assessmentId
          ? AssessmentResult.find({ assessmentId: lead.assessmentId }).sort({ matchScore: -1 }).lean()
          : [],
      ]);

      const result = await pushEligibilityLeadToCrm({
        lead,
        assessment,
        report,
        results,
        eventType: forceRefresh ? 'backfill_refresh' : 'backfill_sync',
        eventIdOverride: forceRefresh ? `elig:${lead._id}:refresh:${Date.now()}` : '',
      });

      const action = result?.data?.action || result?.data?.status || 'synced';
      if (action === 'created') created += 1;
      else if (action === 'updated') updated += 1;
      else if (action === 'already_processed') alreadyProcessed += 1;

      console.log(`✔ ${lead.fullName} (${lead.mobileNumber}) -> ${action}${result?.data?.leadId ? ` [${result.data.leadId}]` : ''}`);
    } catch (err) {
      failed += 1;
      console.error(`✖ ${lead.fullName} (${lead.mobileNumber}) -> ${err.message}`);
    }
  }

  console.log('\nSync summary:', {
    total: leads.length,
    created,
    updated,
    alreadyProcessed,
    failed,
  });

  await mongoose.disconnect();
  process.exit(failed > 0 ? 1 : 0);
}

run().catch(async (err) => {
  console.error('Backfill script failed:', err.message);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore
  }
  process.exit(1);
});
