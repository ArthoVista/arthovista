ArthoVista — Project Overview Report

Repository: c:\Users\Dell\OneDrive\shreya\New Folder\Programs\arthovista
Package Name: artha-ventures
Primary Purpose: Dual-purpose MERN + Vite platform combining a public MSME Financial Advisory & Lead-Generation website with an internal HR, Biometric Attendance & Content Management portal.

1. Executive Summary

ArthoVista unifies two tightly integrated subsystems within a single codebase:

Public MSME Advisory & Lead Platform: Marketing and informational pages covering business registration, certifications, loans, government schemes, blogs, and Gazette newsletters. Lead forms submit to a serverless-style endpoint (api/contact.js) that stores records in MongoDB (Website_Leads) and forwards them asynchronously to a Google Sheets webhook.
Internal HR & Biometric Attendance Portal: Role-based portal (Admin, Manager, Employee) supporting live webcam face recognition (@vladmandic/face-api + anti-spoofing liveness detection), Haversine GPS geofencing, shift/overtime calculation, leave approvals, holidays/events, announcements, analytics reports, and an internal CMS for publishing Blogs and Gazette Newsletters.
2. Tech Stack & Languages
Language: JavaScript (no TypeScript).
Dual Node Module Systems:
ESM ("type": "module"): Configured in root package.json for Vite/React (src/), Vercel functions (api/), server.mjs, and local-dev-server.mjs.
CommonJS ("type": "commonjs"): Configured in server/package.json for the Express + Mongoose backend (server/).
Layer	Technologies
Frontend	React 19, React Router DOM v7, Vite 8, Tailwind CSS 3, PostCSS, Axios, Lucide React, Recharts, Canvas Confetti
Biometrics & Visuals	@vladmandic/face-api (model weights in public/models/), Three.js (r134), Vanta Birds
Backend API	Node.js, Express 4, Helmet, CORS, cookie-parser, express-rate-limit, Multer, Nodemailer
Database & Auth	MongoDB (mongodb driver in api/contact.js, mongoose 8 in server/), jsonwebtoken, bcryptjs
Lint & Test	Oxlint (.oxlintrc.json), Vitest (vitest.config.js with jsdom)
Hosting Targets	Vercel (vercel.json) and Render / Node (render.yaml)
3. Repository & Folder Structure
text
arthovista/
├── index.html                  # SPA HTML shell, SEO meta tags, JSON-LD & GTM
├── package.json                # Root ESM config, dependencies & npm scripts
├── vite.config.js              # Vite config + local /api & /uploads dev proxies
├── vitest.config.js            # Vitest jsdom config (src/**/*.test.{js,jsx})
├── tailwind.config.js          # Custom navy/primary/gold/accent theme & fonts
├── postcss.config.js           # PostCSS plugins config
├── .oxlintrc.json              # Linter configuration
├── vercel.json                 # Vercel serverless & SPA rewrites
├── render.yaml                 # Render web service deployment config
├── local-dev-server.mjs        # Local HTTP shim (:3000) for api/contact.js
├── server.mjs                  # Unified Node production server (dist/ + APIs)
├── server.js                   # Wrapper entry importing ./server.mjs
│
├── api/                        # Vercel Serverless Functions (ESM)
│   ├── app.js                  # Re-exports Express app from server/server.js
│   ├── contact.js              # Lead ingestion handler (MongoDB + Google Sheets)
│   └── contact.test.js         # Contact endpoint tests
│
├── server/                     # Express + Mongoose Backend (CommonJS)
│   ├── package.json            # Declares CommonJS scope for server/
│   ├── server.js               # App setup, DB seeders, daily holiday cron, routes
│   ├── config/db.js            # Mongoose connection (public DNS + 5s retry)
│   ├── middleware/             # auth.js (JWT protect/authorize), errorHandler.js
│   ├── models/                 # 12 Mongoose schemas
│   ├── routes/                 # 11 Express route modules
│   ├── utils/                  # email.js, faceMatcher.js, haversine.js, notifications.js + tests
│   └── uploads/profiles/       # Multer-served employee profile images
│
├── src/                        # React Frontend (ESM / JSX)
│   ├── main.jsx                # React root render
│   ├── App.jsx                 # BrowserRouter, lazy pages, dual layout & RBAC routes
│   ├── index.css               # Tailwind directives + custom CSS styles
│   ├── assets/                 # Logos & partner bank images (assets/banks/)
│   ├── components/             # Public UI + components/attendance/ (Layout, ProtectedRoute)
│   ├── context/                # AuthContext.jsx, ConsultationContext.jsx
│   ├── data/                   # Static content (blogData.js, legalData.js)
│   ├── hooks/                  # useDocumentMetadata.js + test
│   ├── pages/                  # 14 public pages (incl. unrouted Employee.jsx stub)
│   │   └── attendance/         # 16 portal pages (auth, dashboards, HR, CMS)
│   ├── test/setup.js           # Vitest setup
│   └── utils/                  # antiSpoofing.js, faceEmbedding256.js, faceModelLoader.js + tests
│
├── public/                     # Static files, SEO (robots.txt, sitemap.xml), Three/Vanta
│   └── models/                 # Pre-trained face-api weights & manifests
├── scripts/                    # Utility scripts (logo_builder.mjs, update_favicon.mjs)
├── test/                       # unit/ (conflictCheck, faceMatcher, haversine) & integration/
└── uploads/profiles/           # Root-level profile uploads directory
4. System Architecture & Routing
Runtime & Deployment Topology
A. Frontend Routing (src/App.jsx)

MainLayoutWrapper inspects location.pathname and switches between two layout shells:

Public Website Shell (renders Navbar, Footer, CookieConsent, ConsultationModal):

Core Pages: /, /services, /government-schemes, /loans, /about, /contact
Content: /blogs, /blog/:slug, /newsletter
Legacy Redirects: /resources & /resources/blogs → /blogs; /resources/newsletter → /newsletter
Legal: /privacy-policy, /terms-of-service

Attendance & Admin Portal Shell (triggered when path is /login, /forgot-password, /verify-otp, /reset-password, /admin*, or /employee*; triggers background preloading of face-api models):

Public Auth: /login, /forgot-password, /verify-otp, /reset-password
Admin / Manager Routes (ProtectedRoute with allowedRoles={['Admin', 'Manager']} inside Layout):
/admin (AdminDashboard)
/admin/employees (EmployeeManagement), /admin/employees/enroll/:id (FaceEnrollment)
/admin/leaves (LeaveRequests), /admin/holidays (HolidaysEvents), /admin/announcements (Announcements)
/admin/blogs (AdminBlogs), /admin/newsletters (AdminNewsletters)
/admin/reports (Reports), /admin/profile (Profile)
Employee Routes (ProtectedRoute with allowedRoles={['Employee', 'Admin', 'Manager']} inside Layout):
/employee (EmployeeDashboard), /employee/attendance (AttendancePortal)
/employee/leaves, /employee/holidays, /employee/announcements, /employee/profile
Fallback: Unmatched portal paths redirect to /login.
B. Backend API Routing
Mount Point	Source File	Access / Purpose
/api/contact	api/contact.js	Public GET health / POST lead capture (Website_Leads + Google Sheets)
/api/auth	server/routes/auth.js	Login, token refresh, /me, logout, OTP forgot/verify/reset password (rate-limited)
/api/employees	server/routes/employees.js	Employee CRUD, photo upload (multer), face-embedding registration
/api/departments	server/routes/departments.js	Department listing and Admin/Manager CRUD
/api/attendance	server/routes/attendance.js	/today, /history, /calendar, /check-in, /check-out
/api/dashboard	server/routes/dashboard.js	Admin/Employee dashboard metrics, attendance reports, warning emails
/api/leaves	server/routes/leaves.js	Leave list, application (with multer attachment), status approval
/api/holidays	server/routes/holidays.js	Holiday CRUD + /check-daily
/api/events	server/routes/events.js	Event list, creation (with multer banner), deletion
/api/announcements	server/routes/announcements.js	Broadcast announcements list, create, delete
/api/blogs	server/routes/blogs.js	Public blog reads + Admin/Manager CRUD
/api/newsletters	server/routes/newsletters.js	Public Gazette reads & /subscribe + Admin/Manager subscriber list & CRUD
/uploads	server/server.js	Static file serving from server/uploads
5. Core Workflows & Data Architecture
Authentication & Session Lifecycle
Frontend (AuthContext.jsx): Configures an axios client (baseURL: '/api', withCredentials: true), persists accessToken in localStorage, decodes JWT exp client-side to schedule automatic logout (plus visibility/focus checks), and intercepts 401 responses—explicitly ignoring /attendance, /auth/login, /face-embeddings, BIOMETRIC_MISMATCH, and GEOFENCE_FAILED so failed check-ins do not terminate sessions.
Backend (auth.js): protect validates Bearer tokens or token cookies, rejects inactive users (403), and attaches biometric enrollment metadata (hasBiometrics, faceEmbeddingsCount) to req.user. authorize(...roles) enforces RBAC.
Biometric Verification & Geofenced Attendance
Model Loading (faceModelLoader.js): Lazily preloads tinyFaceDetector, faceLandmark68Net, and faceRecognitionNet (plus ssdMobilenetv1 fallback) from /models, falling back to jsDelivr CDN if local assets fail.
Anti-Spoofing (antiSpoofing.js): AntiSpoofDetector calibrates a baseline over initial frames and requires a sustained 3-frame dynamic biological delta (smile expansion or 3D head yaw) while rejecting static photos/2D planar shaking.
Embeddings & Matching: The client utility faceEmbedding256.js builds an L2-normalized 256-D vector (128-D ResNet-34 + 128-D 68-landmark geometric morphology). On the server, faceMatcher.js slices the leading 128-D deep neural descriptor, normalizes it, and verifies Euclidean distance (threshold = 0.35 default) and cosine similarity against stored User.faceEmbeddings.
Geofencing (haversine.js): Computes great-circle distance in meters against configured office coordinates and radius.
MongoDB Schemas (server/models/)
Identity & Org: User (Admin | Manager | Employee, employeeId, faceEmbeddings, OTP reset fields), Department.
Attendance & HR: Attendance (stored in Employee_Attendance, unique index on { employee, date }, storing checkIn/checkOut timestamps, GPS, device/browser/IP, faceVerified, livenessVerified, workHours, overtime), LeaveRequest, Holiday, Event, Announcement, Notification, AuditLog.
CMS & Marketing: Blog, Newsletter, Subscriber (plus Website_Leads collection written directly by api/contact.js).
Startup Automation (server/server.js)

Upon MongoDB connected, the Express server automatically executes:

seedAdmin() — ensures ADMIN001 (shivamthakur12012@gmail.com) is the sole Admin and demotes other Admin accounts to Manager.
scheduleHolidayCheck() — checks today's date against Holiday on startup and daily at 9:00 AM to broadcast holiday notifications without duplicates.
recalculateExistingAttendanceWorkHours() — backfills/corrects workHours, overtime, and Half Day/Present status on completed check-in/out records.
seedBlogsAndNewsletters() — populates initial sample Blog and Gazette editions if collections are empty.
6. Scripts, Linting & Testing
npm Scripts (package.json):
npm run dev — Vite frontend (:5173)
npm run dev:api — Contact serverless shim (:3000)
npm run dev:attendance — Express attendance server (:5000)
npm run dev:all — Runs all three concurrently via concurrently
npm run build / npm run preview — Vite production bundle (dist/)
npm run start — Production node server.mjs
npm run lint — oxlint
Test Suites Present:
Frontend / Vitest (src/): Home.test.jsx, Contact.test.jsx, MarketingConversation.test.jsx, AuthContext.test.jsx, useDocumentMetadata.test.js, antiSpoofing.test.js, securityAudit.test.js.
API & Backend (api/, server/utils/, test/): api/contact.test.js, server/utils/faceMatcher.test.js, server/utils/haversine.test.js, test/unit/conflictCheck.test.js, test/unit/faceMatcher.test.js, test/unit/haversine.test.js, test/integration/server.test.js.
7. Key Architectural Observations
Flexible Database Splitting: api/contact.js checks LEADS_MONGODB_URI || MONGODB_URI, while server/config/db.js checks ATTENDANCE_MONGODB_URI || MONGODB_URI, supporting either isolated databases or a unified cluster.
Hardcoded Defaults / Secrets:
server/middleware/auth.js falls back to a literal string if JWT_SECRET is missing.
server/server.js contains hardcoded credentials and email for seedAdmin().
api/contact.js includes a fallback Google Apps Script webhook URL. Moving all three strictly to environment variables before production hardening is recommended.
Duplicate uploads/ Directories: Both root uploads/profiles/ and server/uploads/profiles/ exist in the workspace, while server/server.js mounts /uploads from server/uploads.
Unused / Legacy Files:
src/pages/Employee.jsx returns null and is unreferenced in src/App.jsx (/employee routes to EmployeeDashboard).
SERVICE_COLLECTION_MAP and getCollectionName() in api/contact.js are defined but unused because the handler currently writes all leads to "Website_Leads".
package.json does not define a "test" script despite vitest.config.js and multiple test suites existing.