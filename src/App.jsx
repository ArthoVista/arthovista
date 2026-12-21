import { BrowserRouter, Routes, Route, useLocation, Navigate, useParams } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";

// Context Providers
import { ConsultationProvider } from "./context/ConsultationContext";

// Main Site Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import ConsultationModal from "./components/ConsultationModal";
import StarfieldBackground from "./components/StarfieldBackground";
import AnalyticsTracker from "./components/AnalyticsTracker";

// Main Site Pages (Home eager-loaded to eliminate landing-route Suspense CLS & LCP waterfall)
import Home from "./pages/Home";
const CheckEligibility = lazy(() => import("./pages/CheckEligibility"));
const EmiCalculator = lazy(() => import("./pages/EmiCalculator"));
const Services = lazy(() => import("./pages/Services"));
const BusinessRegistrationLanding = lazy(() => import("./pages/services/BusinessRegistrationLanding"));
const CertificationsLanding = lazy(() => import("./pages/services/CertificationsLanding"));
const BusinessFinanceLanding = lazy(() => import("./pages/services/BusinessFinanceLanding"));
const DigitalServicesLanding = lazy(() => import("./pages/services/DigitalServicesLanding"));
const ComplianceLanding = lazy(() => import("./pages/services/ComplianceLanding"));
const LegalProtectionLanding = lazy(() => import("./pages/services/LegalProtectionLanding"));
const GovernmentSchemes = lazy(() => import("./pages/GovernmentSchemes"));
const CgtmseDetails = lazy(() => import("./pages/CgtmseDetails"));
const PmegpDetails = lazy(() => import("./pages/PmegpDetails"));
const MudraDetails = lazy(() => import("./pages/MudraDetails"));
const StandUpDetails = lazy(() => import("./pages/StandUpDetails"));
const StartupIndiaDetails = lazy(() => import("./pages/StartupIndiaDetails"));
const PmFmeDetails = lazy(() => import("./pages/PmFmeDetails"));
const AhidfDetails = lazy(() => import("./pages/AhidfDetails"));
const BiracDetails = lazy(() => import("./pages/BiracDetails"));
const RkvyRaftaarDetails = lazy(() => import("./pages/RkvyRaftaarDetails"));
const NaiffDetails = lazy(() => import("./pages/NaiffDetails"));
const CgssDetails = lazy(() => import("./pages/CgssDetails"));
const Loans = lazy(() => import("./pages/Loans"));
const About = lazy(() => import("./pages/About"));
const Community = lazy(() => import("./pages/Community"));
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const Blogs = lazy(() => import("./pages/Blogs"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Newsletter = lazy(() => import("./pages/Newsletter"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy-loaded Attendance & Auth Portal (isolates AuthProvider, axios, Layout, face-api)
const AttendanceRoutes = lazy(() => import("./components/attendance/AttendanceRoutes"));

const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-transparent">
    <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
  </div>
);

function LegacySchemeRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/scheme/${slug}`} replace />;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function MainLayoutWrapper({ prerenderPage = null }) {
  const location = useLocation();
  const isAttendanceRoute =
    location.pathname === "/login" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/reset-password" ||
    location.pathname.startsWith("/admin");

  if (isAttendanceRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F5F3EB] text-slate-700 font-sans relative overflow-x-hidden">
        <StarfieldBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Suspense fallback={<PageLoader />}>
            <AttendanceRoutes />
          </Suspense>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EB] text-slate-700 font-sans relative overflow-x-clip">
      <StarfieldBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 w-full max-w-[100vw] overflow-x-clip">
          <Suspense fallback={<PageLoader />}>
            {prerenderPage || <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/check-eligibility" element={<CheckEligibility />} />
              <Route path="/emi-calculator" element={<EmiCalculator />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/business-registration" element={<BusinessRegistrationLanding />} />
              <Route path="/services/certifications" element={<CertificationsLanding />} />
              <Route path="/services/business-finance" element={<BusinessFinanceLanding />} />
              <Route path="/services/digital-services" element={<DigitalServicesLanding />} />
              <Route path="/services/compliance" element={<ComplianceLanding />} />
              <Route path="/services/legal-protection" element={<LegalProtectionLanding />} />
              <Route path="/scheme" element={<GovernmentSchemes />} />
              <Route path="/scheme/cgtmse" element={<CgtmseDetails />} />
              <Route path="/scheme/pmegp" element={<PmegpDetails />} />
              <Route path="/scheme/mudra" element={<MudraDetails />} />
              <Route path="/scheme/stand-up" element={<StandUpDetails />} />
              <Route path="/scheme/startup-india" element={<StartupIndiaDetails />} />
              <Route path="/scheme/pm-fme" element={<PmFmeDetails />} />
              <Route path="/scheme/ahidf" element={<AhidfDetails />} />
              <Route path="/scheme/birac" element={<BiracDetails />} />
              <Route path="/scheme/rkvy-raftaar" element={<RkvyRaftaarDetails />} />
              <Route path="/scheme/naiff" element={<NaiffDetails />} />
              <Route path="/scheme/cgss" element={<CgssDetails />} />
              <Route path="/government-schemes" element={<Navigate to="/scheme" replace />} />
              <Route path="/government-schemes/:slug" element={<LegacySchemeRedirect />} />
              <Route path="/loans" element={<Loans />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/resources" element={<Navigate to="/blogs" replace />} />
              <Route path="/resources/blogs" element={<Navigate to="/blogs" replace />} />
              <Route path="/resources/newsletter" element={<Navigate to="/newsletter" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/community" element={<Community />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Routes>}
          </Suspense>
        </main>
        <Footer />
        <CookieConsent />
        <ConsultationModal />
      </div>
    </div>
  );
}

export function AppContent({ prerenderPage = null }) {
  return (
    <ConsultationProvider>
      <ScrollToTop />
      <AnalyticsTracker />
      <MainLayoutWrapper prerenderPage={prerenderPage} />
    </ConsultationProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
