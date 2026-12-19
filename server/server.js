const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const connectDB = require('./config/db');
const { validateJwtConfig, createCorsOptions } = require('./config/security');
const errorHandler = require('./middleware/errorHandler');
const User = require('./models/User');
const mongoose = require('mongoose');

validateJwtConfig();

const app = express();
app.set('trust proxy', 1);

async function seedAdmin() {
  try {
    const adminEmail = (process.env.ADMIN_EMAIL || 'shivamthakur12012@gmail.com').trim().toLowerCase();

    // 0. Free up ADMIN001 if held by another user
    const existingAdmin001 = await User.findOne({ employeeId: 'ADMIN001', email: { $ne: adminEmail } });
    if (existingAdmin001) {
      console.log('Renaming old ADMIN001 user to MGR001 to prevent duplicate key constraint...');
      existingAdmin001.employeeId = 'MGR001';
      existingAdmin001.role = 'Manager';
      await existingAdmin001.save();
    }

    // 1. Find if the designated Admin user exists
    let adminUser = await User.findOne({ email: adminEmail }).select('+password');
    if (!adminUser) {
      const initialAdminPassword = (process.env.INITIAL_ADMIN_PASSWORD || '').trim();
      if (!initialAdminPassword || initialAdminPassword.length < 8) {
        console.warn('⚠️  Admin account not found and INITIAL_ADMIN_PASSWORD (min 8 chars) is not set; skipping automatic admin creation.');
      } else {
        console.log('Seeding designated Admin user from INITIAL_ADMIN_PASSWORD...');
        adminUser = await User.create({
          fullName: 'Shivam Kumar',
          employeeId: 'ADMIN001',
          email: adminEmail,
          password: initialAdminPassword,
          role: 'Admin',
          status: 'Active',
          phone: '1234567890',
          designation: 'Managing Director'
        });
        console.log('Designated Admin seeded successfully.');
      }
    } else {
      let modified = false;
      if (adminUser.role !== 'Admin') {
        adminUser.role = 'Admin';
        modified = true;
      }
      if (adminUser.employeeId !== 'ADMIN001') {
        adminUser.employeeId = 'ADMIN001';
        modified = true;
      }
      if (adminUser.status !== 'Active') {
        adminUser.status = 'Active';
        modified = true;
      }
      if (modified) {
        await adminUser.save();
        console.log('Updated designated Admin role/employeeId.');
      }
    }

    // 2. Demote all other Admin users in the database to 'Manager'
    const demoted = await User.updateMany(
      { email: { $ne: adminEmail }, role: 'Admin' },
      { $set: { role: 'Manager' } }
    );
    if (demoted.modifiedCount > 0) {
      console.log(`Demoted ${demoted.modifiedCount} unauthorized admin user(s) to Manager.`);
    }
  } catch (err) {
    console.error('Error enforcing single Admin user:', err.message);
  }
}


async function seedBlogsAndNewsletters() {
  try {
    const Blog = require('./models/Blog');
    const Newsletter = require('./models/Newsletter');

    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      console.log('Seeding initial MSME Blogs into database...');
      // Sample seed post
      await Blog.create([
        {
          slug: 'iso-certification-india',
          title: 'ISO Certification in India: Types, Process, Documents, Cost & Benefits',
          category: 'Certifications & Compliance',
          readTime: '8 min read',
          date: 'Aug 21, 2026',
          author: 'ArthoVista Advisory Team',
          featured: true,
          excerpt: 'A structured guide to choosing the right ISO standard, understanding the certification journey, avoiding common mistakes, and knowing the true cost factors in India.',
          metaDescription: 'Complete guide to ISO Certification in India. Explore ISO 9001, 14001, 27001, 45001, 22000, 50001, 21001, 8-step audit process, document checklist, cost breakdown, and FAQs.',
          keywords: ['ISO certification in India', 'ISO 9001 quality management', 'ISO 27001 information security'],
          tableOfContents: [
            { id: 'what-is-iso', label: 'What Is ISO Certification?' },
            { id: 'which-iso', label: 'Which ISO Certification Is Right for You?' },
            { id: 'process', label: 'Step-by-Step Certification Process' }
          ],
          sections: [
            {
              id: 'what-is-iso',
              title: 'What Is ISO Certification?',
              content: 'International Organization for Standardization (ISO) certification is an internationally recognized seal of approval that an enterprise conforms to verified quality management, environmental, information security, or safety frameworks.',
              bullets: [
                'Enhanced tender eligibility for central and state procurement',
                'Global buyer confidence for export markets',
                'Reduced operational waste and streamlined process workflows'
              ]
            }
          ],
          status: 'Published'
        }
      ]);
      console.log('Initial blogs seeded.');
    }

    const newsletterCount = await Newsletter.countDocuments();
    if (newsletterCount === 0) {
      console.log('Seeding initial Gazette Editions into database...');
      await Newsletter.create([
        {
          edition: 'Issue #52',
          title: 'PMEGP 2026 Expansion: Revised Subsidy Caps & Priority Lending',
          date: 'February 2026',
          desc: 'A detailed breakdown of the latest KVIC circular updating project cost ceilings up to ₹50 Lakhs for manufacturing with 35% rural subsidies.',
          highlights: [
            'Manufacturing ceiling raised to ₹50 Lakhs',
            'Special 35% capital subsidy for rural women & SC/ST founders',
            'Fast-track nodal bank sanctions roadmap'
          ],
          readTime: '4 min read',
          tag: 'Govt. Subsidies',
          status: 'Published'
        },
        {
          edition: 'Issue #51',
          title: 'CGTMSE Guarantee Overhaul: Collateral-Free Loans Up to ₹5 Crore',
          date: 'January 2026',
          desc: "Ministry of MSME's expanded credit guarantee mechanism, reducing annual guarantee fee for micro enterprises and women-led ventures.",
          highlights: [
            'Guarantee coverage expanded to ₹500 Lakhs',
            'Annual fee reduced to 0.37% for micro units',
            'Simplified hybrid collateral guidelines'
          ],
          readTime: '3 min read',
          tag: 'MSME Loans',
          status: 'Published'
        }
      ]);
      console.log('Initial Gazette editions seeded.');
    }
  } catch (err) {
    console.error('Error seeding blogs/newsletters:', err.message);
  }
}

mongoose.connection.on('connected', () => {
  seedAdmin();
  seedBlogsAndNewsletters();
  require('./utils/seedEligibility').seedEligibilityData();
});

// Connect to Database (with auto-retry on failure)
connectDB();

// Ensure MongoDB connection is ready before API handlers run (critical for serverless cold starts)
app.use('/api', async (req, res, next) => {
  if (process.env.NODE_ENV !== 'test' && mongoose.connection.readyState !== 1) {
    await connectDB();
  }
  next();
});

// Middleware
app.use(helmet());

// CORS configuration (explicit allowlist; rejects unknown origins)
app.use(cors(createCorsOptions()));

// Resend newsletter webhook requires raw JSON body for Svix signature verification
const newsletterRouter = require('./routes/newsletter');
app.post('/api/newsletter/webhook', express.raw({ type: 'application/json' }), newsletterRouter.handleNewsletterWebhook);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Define Static Folder for uploaded documents/photos
const fs = require('fs');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/newsletters', require('./routes/newsletters'));
app.use('/api/newsletter', newsletterRouter);
app.use('/api/admin/newsletter', require('./routes/adminNewsletter'));
app.use('/api/careers', require('./routes/careers'));
app.use('/api/eligibility', require('./routes/eligibility'));
app.use('/api/admin/eligibility', require('./routes/adminEligibility'));
app.use('/api/emi-calculator', require('./routes/emiCalculator'));

// Base Route
app.get('/', (req, res) => {
  res.json({ message: 'Attendance Management System API is running...' });
});

// Centralized Error Handler
app.use(errorHandler);

app.seedAdmin = seedAdmin;

if (require.main === module) {
  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`Attendance Server running on port ${PORT}`);
  });
}

module.exports = app;
