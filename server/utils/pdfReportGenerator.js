const PDFDocument = require('pdfkit');
const path = require('path');
const fs = require('fs');

const BRAND = {
  navy: '#091E42',
  teal: '#0D9488',
  orange: '#F65408',
  slateDark: '#1E293B',
  slate: '#475569',
  slateMuted: '#64748B',
  border: '#E2E8F0',
  bgLight: '#F8FAFC',
  green: '#15803D',
  greenBg: '#DCFCE7',
  amber: '#B45309',
  amberBg: '#FEF3C7',
  red: '#B91C1C',
  redBg: '#FEE2E2',
  gray: '#475569',
  grayBg: '#F1F5F9',
};

const CATEGORY_LABELS = {
  business_loans: 'Business Loans',
  government_grants: 'Government Grants',
  equity_funding: 'Equity Funding',
  subsidies_tax: 'Subsidies & Tax Benefits',
  other_support: 'Other Government Support',
};

const STATUS_LABELS = {
  LIKELY_ELIGIBLE: 'LIKELY ELIGIBLE',
  POTENTIALLY_ELIGIBLE: 'POTENTIALLY ELIGIBLE',
  NOT_CURRENTLY_ELIGIBLE: 'NOT CURRENTLY ELIGIBLE',
  VERIFICATION_REQUIRED: 'VERIFICATION REQUIRED',
};

function cleanPdfText(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/₹/g, 'Rs. ')
    .replace(/[–—]/g, '-')
    .replace(/•/g, '*');
}

function formatINR(val) {
  if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) {
    return 'Not Specified';
  }
  return `Rs. ${Number(val).toLocaleString('en-IN')}`;
}

function formatDate(d) {
  if (!d) return 'N/A';
  return new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function humanize(str) {
  if (!str) return 'N/A';
  return String(str)
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getStatusColors(status) {
  switch (status) {
    case 'LIKELY_ELIGIBLE':
      return { text: BRAND.green, bg: BRAND.greenBg };
    case 'POTENTIALLY_ELIGIBLE':
      return { text: BRAND.amber, bg: BRAND.amberBg };
    case 'NOT_CURRENTLY_ELIGIBLE':
      return { text: BRAND.red, bg: BRAND.redBg };
    default:
      return { text: BRAND.gray, bg: BRAND.grayBg };
  }
}

function drawFooter(doc, pageNumber, totalPages, reportId) {
  const bottomY = doc.page.height - 38;
  doc.save();
  doc.strokeColor(BRAND.border).lineWidth(0.75).moveTo(45, bottomY - 8).lineTo(doc.page.width - 45, bottomY - 8).stroke();
  doc
    .fontSize(7.5)
    .fillColor(BRAND.slateMuted)
    .text(
      `Artho Vista | Preliminary Eligibility Report (${reportId}) — Indicative only; subject to official verification.`,
      45,
      bottomY,
      { width: 390, align: 'left' }
    );
  doc
    .fontSize(8)
    .fillColor(BRAND.slate)
    .text(`Page ${pageNumber} of ${totalPages}`, doc.page.width - 135, bottomY, {
      width: 90,
      align: 'right',
    });
  doc.restore();
}

function generateEligibilityReportPDF({ report, assessment, lead, results }) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 45,
        bufferPages: true,
        info: {
          Title: `Artho Vista Eligibility Report - ${report.reportId}`,
          Author: 'Artho Vista Financial Advisory',
          Subject: 'Multi-Scheme Business Funding Eligibility Report',
        },
      });

      const chunks = [];
      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      const profile = assessment.profileSnapshot || {};
      const summary = assessment.summaryCounts || {};
      const eligibleResults = (results || []).filter((r) => r.status !== 'NOT_CURRENTLY_ELIGIBLE');
      const pageWidth = doc.page.width - 90;

      // Locate emblem logo
      const logoPath = path.resolve(__dirname, '../../public/logo-emblem.png');
      const hasLogo = fs.existsSync(logoPath);

      // ================= PAGE 1: COVER & SUMMARY =================
      doc.rect(0, 0, doc.page.width, 115).fill(BRAND.navy);
      if (hasLogo) {
        try {
          doc.image(logoPath, 45, 28, { height: 52 });
        } catch {
          // ignore logo decode errors
        }
      }
      doc
        .font('Helvetica-Bold')
        .fontSize(20)
        .fillColor('#FFFFFF')
        .text('ARTHO VISTA', hasLogo ? 112 : 45, 32);
      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#94A3B8')
        .text('MSME & Startup Financial Advisory | Pan-India Business Support', hasLogo ? 112 : 45, 57);

      doc
        .font('Helvetica-Bold')
        .fontSize(10)
        .fillColor(BRAND.orange)
        .text(`REPORT ID: ${report.reportId}`, doc.page.width - 220, 36, { width: 175, align: 'right' });
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor('#CBD5E1')
        .text(`Generated: ${formatDate(report.generatedAt)}`, doc.page.width - 220, 52, { width: 175, align: 'right' });

      doc.y = 138;
      doc
        .font('Helvetica-Bold')
        .fontSize(22)
        .fillColor(BRAND.navy)
        .text('Personalized Business Funding Eligibility Report', 45, doc.y);

      doc.moveDown(0.4);
      doc
        .font('Helvetica')
        .fontSize(10.5)
        .fillColor(BRAND.slate)
        .text(
          'Prepared based on your business profile questionnaire across Business Loans, Government Grants, Equity Funding, Subsidies & Tax Benefits, and Other Government Support Schemes.',
          { width: pageWidth }
        );

      doc.moveDown(1.2);

      // Applicant & Business Overview Box
      const boxTop = doc.y;
      doc.roundedRect(45, boxTop, pageWidth, 132, 6).fillAndStroke(BRAND.bgLight, BRAND.border);

      doc.font('Helvetica-Bold').fontSize(11).fillColor(BRAND.navy).text('APPLICANT & BUSINESS OVERVIEW', 60, boxTop + 14);

      const leftColX = 60;
      const rightColX = 315;
      let rowY = boxTop + 36;

      const overviewPairs = [
        ['Applicant Name', lead.fullName || 'N/A', 'Business Name', profile.businessName || 'N/A'],
        ['Mobile Number', lead.mobileNumber || 'N/A', 'Business Sector', humanize(profile.sector)],
        ['Business Location', `${profile.district ? `${profile.district}, ` : ''}${profile.state || 'N/A'} (${humanize(profile.ruralUrban)})`, 'Requested Funding', formatINR(profile.fundingRequired)],
        ['Assessment ID', assessment.assessmentId, 'Assessment Date', formatDate(assessment.createdAt)],
      ];

      for (const [l1, v1, l2, v2] of overviewPairs) {
        doc.font('Helvetica-Bold').fontSize(8.5).fillColor(BRAND.slateMuted).text(l1.toUpperCase(), leftColX, rowY);
        doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateDark).text(String(v1), leftColX, rowY + 10, { width: 235 });

        doc.font('Helvetica-Bold').fontSize(8.5).fillColor(BRAND.slateMuted).text(l2.toUpperCase(), rightColX, rowY);
        doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateDark).text(String(v2), rightColX, rowY + 10, { width: 215 });
        rowY += 24;
      }

      doc.y = boxTop + 150;

      // Summary of Scheme Matches
      doc.font('Helvetica-Bold').fontSize(13).fillColor(BRAND.navy).text('Summary of Potential Scheme Matches', 45, doc.y);
      doc.moveDown(0.5);

      const cardW = (pageWidth - 16) / 3;
      const cardY = doc.y;
      const summaryCards = [
        { label: 'Likely Eligible', value: summary.likelyEligible || 0, color: BRAND.green, bg: BRAND.greenBg },
        { label: 'Potentially Eligible', value: summary.potentiallyEligible || 0, color: BRAND.amber, bg: BRAND.amberBg },
        { label: 'Verification Required', value: summary.verificationRequired || 0, color: BRAND.gray, bg: BRAND.grayBg },
      ];

      summaryCards.forEach((c, idx) => {
        const cx = 45 + idx * (cardW + 8);
        doc.roundedRect(cx, cardY, cardW, 64, 5).fillAndStroke(c.bg, BRAND.border);
        doc.font('Helvetica-Bold').fontSize(22).fillColor(c.color).text(String(c.value), cx + 10, cardY + 12, { width: cardW - 20, align: 'center' });
        doc.font('Helvetica-Bold').fontSize(9).fillColor(BRAND.slateDark).text(c.label, cx + 6, cardY + 42, { width: cardW - 12, align: 'center' });
      });

      const noticeTop = cardY + 82;
      const noticeText = `Matching Schemes Included: ${eligibleResults.length} (out of ${summary.totalEvaluated || results.length} evaluated). These results are preliminary matches based on the business information you provided. Loans, grants, equity, and subsidies are not combined as guaranteed funds; each scheme is subject to independent verification and authority approval.`;
      doc.font('Helvetica').fontSize(8.8);
      const noticeTextHeight = doc.heightOfString(noticeText, { width: pageWidth - 26, lineGap: 2 });
      const noticeBoxHeight = noticeTextHeight + 40;

      doc
        .roundedRect(45, noticeTop, pageWidth, noticeBoxHeight, 5)
        .fillAndStroke('#FFF7ED', '#FED7AA');
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor('#9A3412')
        .text('Preliminary Assessment Notice', 58, noticeTop + 12);
      doc
        .font('Helvetica')
        .fontSize(8.8)
        .fillColor('#7C2D12')
        .text(noticeText, 58, noticeTop + 27, { width: pageWidth - 26, lineGap: 2 });

      // ================= PAGE 2: BUSINESS PROFILE =================
      doc.addPage();
      doc.font('Helvetica-Bold').fontSize(16).fillColor(BRAND.navy).text('Business & Financial Profile', 45, 45);
      doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateMuted).text('Snapshot of the responses submitted during the eligibility assessment.', 45, 67);
      doc.moveTo(45, 84).lineTo(doc.page.width - 45, 84).strokeColor(BRAND.teal).lineWidth(1.5).stroke();

      const profileRows = [
        ['Business / Applicant Name', profile.businessName || 'N/A'],
        ['Applicant / Entity Type', humanize(profile.applicantType)],
        ['Business Sector', humanize(profile.sector)],
        ['Location', `${profile.district ? `${profile.district}, ` : ''}${profile.state || 'N/A'} (${humanize(profile.ruralUrban)})`],
        ['Business Stage', humanize(profile.businessStage)],
        ['Year of Establishment', profile.establishmentYear || 'Not Applicable / Not Provided'],
        ['Udyam Registration', humanize(profile.udyamRegistration)],
        ['DPIIT Startup Recognition', humanize(profile.dpiitRecognition)],
        ['GST Registration', humanize(profile.gstRegistration)],
        ['Annual Turnover', humanize(profile.annualTurnover)],
        ['Total Project Cost', formatINR(profile.totalProjectCost)],
        ['Existing Business Investment', formatINR(profile.existingInvestment)],
        ['Plant & Machinery Investment', formatINR(profile.plantMachineryInvestment)],
        ['Amount of Funding Required', formatINR(profile.fundingRequired)],
        ['Available Own Contribution', formatINR(profile.ownContribution)],
        ['Existing Business Loan', profile.hasExistingLoan === 'yes' ? `Yes (${formatINR(profile.outstandingLoanAmount)})` : humanize(profile.hasExistingLoan)],
        ['Funding Purpose', humanize(profile.fundingPurpose)],
        ['Requested Support Types', (profile.supportTypes || []).map(humanize).join(', ') || 'All Categories'],
      ];

      let py = 98;
      profileRows.forEach(([label, value], i) => {
        if (py > doc.page.height - 90) {
          doc.addPage();
          py = 50;
        }
        if (i % 2 === 0) {
          doc.rect(45, py - 3, pageWidth, 22).fill(BRAND.bgLight);
        }
        doc.font('Helvetica-Bold').fontSize(9).fillColor(BRAND.slate).text(label, 54, py + 2, { width: 190 });
        doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateDark).text(String(value), 255, py + 2, { width: pageWidth - 220 });
        py += 23;
      });

      // ================= PAGE 3+: SCHEME MATCHES =================
      doc.addPage();
      doc.font('Helvetica-Bold').fontSize(16).fillColor(BRAND.navy).text('Evaluated Scheme Matches', 45, 45);
      doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateMuted).text('Detailed breakdown of matching schemes, eligibility criteria, required documents, and official sources.', 45, 67);
      doc.moveTo(45, 84).lineTo(doc.page.width - 45, 84).strokeColor(BRAND.teal).lineWidth(1.5).stroke();

      let sy = 98;
      if (eligibleResults.length === 0) {
        doc.font('Helvetica').fontSize(10).fillColor(BRAND.slate).text(
          'No matching schemes were found for the current business profile parameters. Please consult an Artho Vista advisor for tailored alternatives.',
          45,
          sy,
          { width: pageWidth }
        );
      }

      for (const item of eligibleResults) {
        const snap = item.schemeSnapshot || {};
        const statusStyle = getStatusColors(item.status);

        // Estimate block height & break page cleanly if near bottom
        if (sy > doc.page.height - 220) {
          doc.addPage();
          sy = 50;
        }

        const schemeTitle = cleanPdfText(snap.schemeName || 'Government Scheme');
        doc.font('Helvetica-Bold').fontSize(10.5);
        const titleH = doc.heightOfString(schemeTitle, { width: pageWidth - 165 });
        const headerH = Math.max(28, titleH + 14);

        // Scheme Header Bar
        doc.roundedRect(45, sy, pageWidth, headerH, 4).fill(BRAND.navy);
        doc.font('Helvetica-Bold').fontSize(10.5).fillColor('#FFFFFF').text(schemeTitle, 55, sy + 7, { width: pageWidth - 165 });

        // Status pill
        doc.roundedRect(doc.page.width - 185, sy + (headerH - 18) / 2, 132, 18, 3).fill(statusStyle.bg);
        doc.font('Helvetica-Bold').fontSize(7.5).fillColor(statusStyle.text).text(STATUS_LABELS[item.status] || item.status, doc.page.width - 185, sy + (headerH - 18) / 2 + 5, { width: 132, align: 'center' });

        sy += headerH + 8;

        const writeDetail = (heading, textVal) => {
          if (!textVal) return;
          const cleaned = cleanPdfText(textVal);
          if (sy > doc.page.height - 80) {
            doc.addPage();
            sy = 50;
          }
          doc.font('Helvetica-Bold').fontSize(8.5).fillColor(BRAND.teal).text(heading, 50, sy);
          sy += 11;
          doc.font('Helvetica').fontSize(8.8).fillColor(BRAND.slateDark).text(cleaned, 50, sy, { width: pageWidth - 10, lineGap: 1.5 });
          sy = doc.y + 6;
        };

        writeDetail(
          'Category & Department',
          `${CATEGORY_LABELS[snap.category] || humanize(snap.category)} | ${snap.department || 'Government of India'}`
        );
        writeDetail('Potential Benefit', `${snap.maxBenefitDisplay || ''} — ${snap.benefitDescription || ''}`);
        if (snap.isIndirectFundOfFunds && snap.fundOfFundsNote) {
          writeDetail('Fund of Funds Structure Note', snap.fundOfFundsNote);
        }
        if (item.reasonsForMatching?.length) {
          writeDetail('Why It Matches', item.reasonsForMatching.join('; '));
        }
        if (item.criteriaSatisfied?.length) {
          writeDetail('Criteria Satisfied', item.criteriaSatisfied.map((c) => `• ${c}`).join('\n'));
        }
        if (item.failureReasons?.length) {
          writeDetail('Unmet Requirements', item.failureReasons.map((c) => `• ${c}`).join('\n'));
        }
        if (item.criteriaNeedingVerification?.length || item.missingRequirements?.length) {
          const verif = [...(item.missingRequirements || []), ...(item.criteriaNeedingVerification || [])];
          writeDetail('Missing Information / Verification Required', verif.map((c) => `• ${c}`).join('\n'));
        }
        if (item.requiredDocuments?.length) {
          writeDetail('Required Documents', item.requiredDocuments.map((d) => `• ${d}`).join('\n'));
        }
        writeDetail('Application Process', snap.applicationProcess);
        writeDetail(
          'Official Source & Verification',
          `Source: ${snap.sourceUrl || 'Official Government Portal'} | Last Verified: ${formatDate(snap.lastVerifiedAt)} | Rule v${item.ruleVersionUsed || 1}`
        );

        doc.moveTo(45, sy + 2).lineTo(doc.page.width - 45, sy + 2).strokeColor(BRAND.border).lineWidth(0.75).stroke();
        sy += 14;
      }

      // ================= FINAL PAGE: NEXT STEPS & DISCLAIMER =================
      doc.addPage();
      doc.font('Helvetica-Bold').fontSize(16).fillColor(BRAND.navy).text('Recommended Next Steps', 45, 45);
      doc.moveTo(45, 68).lineTo(doc.page.width - 45, 68).strokeColor(BRAND.teal).lineWidth(1.5).stroke();

      let ny = 82;
      const steps = [
        '1. Review your Likely Eligible and Potentially Eligible schemes and gather the listed supporting documents.',
        '2. Complete any pending foundational registrations (such as Udyam Registration, DPIIT Startup Recognition, or GST where applicable).',
        '3. Prepare a bankable Detailed Project Report (DPR) or investor pitch deck tailored to the target scheme guidelines.',
        '4. Connect with an authorized Artho Vista funding consultant to validate document readiness, verify active application windows, and avoid common rejection pitfalls.',
      ];
      for (const s of steps) {
        doc.font('Helvetica').fontSize(9.5).fillColor(BRAND.slateDark).text(s, 45, ny, { width: pageWidth });
        ny = doc.y + 8;
      }

      // Artho Vista Contact Box
      ny += 8;
      doc.roundedRect(45, ny, pageWidth, 74, 5).fillAndStroke(BRAND.bgLight, BRAND.border);
      doc.font('Helvetica-Bold').fontSize(10.5).fillColor(BRAND.navy).text('Artho Vista Advisory Contact', 58, ny + 12);
      doc.font('Helvetica').fontSize(9.2).fillColor(BRAND.slateDark).text('Phone: +91 93190 13789  |  Email: info@arthovista.com', 58, ny + 30);
      doc.font('Helvetica').fontSize(9.2).fillColor(BRAND.slateDark).text('Website: https://www.arthovista.com  |  Check Eligibility: https://www.arthovista.com/check-eligibility', 58, ny + 46);

      ny += 94;

      // Mandatory Disclaimer Box
      doc.roundedRect(45, ny, pageWidth, 210, 6).fillAndStroke('#FEF2F2', '#FECACA');
      doc.font('Helvetica-Bold').fontSize(11).fillColor('#991B1B').text('IMPORTANT DISCLAIMER', 60, ny + 14);
      doc
        .font('Helvetica')
        .fontSize(8.8)
        .fillColor('#7F1D1D')
        .text(
          'This eligibility report is generated solely on the basis of the business and applicant information provided by the user during the online assessment. The results are preliminary and indicative in nature and do not constitute a guarantee of eligibility, funding approval, loan sanction, grant disbursement, subsidy approval or tax benefits.\n\n' +
          'Actual eligibility is subject to verification of supporting documents, compliance with the latest applicable government scheme guidelines, eligibility conditions, availability of funds and approval by the concerned government department, financial institution or competent authority.\n\n' +
          'Final eligibility and scheme applicability must be confirmed by an authorized Artho Vista consultant after reviewing and verifying the relevant documents.\n\n' +
          'Artho Vista does not guarantee approval or disbursement of any funding, grant, loan or subsidy.',
          60,
          ny + 34,
          { width: pageWidth - 30, lineGap: 2 }
        );

      // Stamp footers with page numbers
      const range = doc.bufferedPageRange();
      for (let i = 0; i < range.count; i++) {
        doc.switchToPage(i);
        drawFooter(doc, i + 1, range.count, report.reportId);
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { generateEligibilityReportPDF };
