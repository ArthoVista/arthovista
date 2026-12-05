import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";

// Context Providers
import { ConsultationProvider } from "./context/ConsultationContext";

// Main Site Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import ConsultationModal from "./components/ConsultationModal";
import StarfieldBackground from "./components/StarfieldBackground";

// Main Site Pages
const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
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
  <div className="flex flex-col items-center justify-center min-h-[50vh] bg-transparent">
    <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
  </div>
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function MainLayoutWrapper() {
import { preloadFaceModelsInBackground } from "./utils/faceModelLoader";

const AttendanceDashboardLayout = () => {
  useEffect(() => {
    preloadFaceModelsInBackground();
  }, []);

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

function MainLayoutWrapper({ prerenderPage = null }) {
  const location = useLocation();
  const isAttendanceRoute =
    location.pathname === "/login" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/verify-otp" ||
    location.pathname === "/reset-password" ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/employee");

  if (isAttendanceRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f1f5f9] text-slate-700 font-sans relative overflow-x-hidden">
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
    <div className="min-h-screen flex flex-col bg-[#f1f5f9] text-slate-700 font-sans relative overflow-x-clip">
      <StarfieldBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 w-full max-w-[100vw] overflow-x-clip">
          <Suspense fallback={<PageLoader />}>
            {prerenderPage || <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/government-schemes" element={<GovernmentSchemes />} />
              <Route path="/government-schemes/cgtmse" element={<CgtmseDetails />} />
              <Route path="/government-schemes/pmegp" element={<PmegpDetails />} />
              <Route path="/government-schemes/mudra" element={<MudraDetails />} />
              <Route path="/government-schemes/stand-up" element={<StandUpDetails />} />
              <Route path="/government-schemes/startup-india" element={<StartupIndiaDetails />} />
              <Route path="/government-schemes/pm-fme" element={<PmFmeDetails />} />
              <Route path="/government-schemes/ahidf" element={<AhidfDetails />} />
              <Route path="/government-schemes/birac" element={<BiracDetails />} />
              <Route path="/government-schemes/rkvy-raftaar" element={<RkvyRaftaarDetails />} />
              <Route path="/government-schemes/naiff" element={<NaiffDetails />} />
              <Route path="/government-schemes/cgss" element={<CgssDetails />} />
              <Route path="/loans" element={<Loans />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/resources" element={<Navigate to="/blogs" replace />} />
              <Route path="/resources/blogs" element={<Navigate to="/blogs" replace />} />
              <Route path="/resources/newsletter" element={<Navigate to="/newsletter" replace />} />
              <Route path="/about" element={<About />} />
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
      <BrowserRouter>
        <ScrollToTop />
        <MainLayoutWrapper />
      </BrowserRouter>
    </ConsultationProvider>
    <AuthProvider>
      <ConsultationProvider>
        <ScrollToTop />
        <MainLayoutWrapper prerenderPage={prerenderPage} />
      </ConsultationProvider>
    </AuthProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
