import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider } from "../../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "./Layout";

const Login = lazy(() => import("../../pages/attendance/Login"));
const ForgotPassword = lazy(() => import("../../pages/attendance/ForgotPassword"));
const VerifyOtp = lazy(() => import("../../pages/attendance/VerifyOtp"));
const ResetPassword = lazy(() => import("../../pages/attendance/ResetPassword"));
const AdminBlogs = lazy(() => import("../../pages/attendance/AdminBlogs"));
const AdminNewsletters = lazy(() => import("../../pages/attendance/AdminNewsletters"));
const AdminNewsletter = lazy(() => import("../../pages/attendance/AdminNewsletter"));
const AdminEligibility = lazy(() => import("../../pages/attendance/AdminEligibility"));
const Profile = lazy(() => import("../../pages/attendance/Profile"));

const PortalLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] bg-transparent">
    <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
  </div>
);

const AttendanceDashboardLayout = () => (
  <Layout>
    <Outlet />
  </Layout>
);

export default function AttendanceRoutes() {
  return (
    <AuthProvider>
      <Suspense fallback={<PortalLoader />}>
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Admin Protected Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                <AttendanceDashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<Navigate to="/admin/blogs" replace />} />
            <Route path="/admin/blogs" element={<AdminBlogs />} />
            <Route path="/admin/newsletters" element={<AdminNewsletters />} />
            <Route path="/admin/newsletter" element={<AdminNewsletter />} />
            <Route path="/admin/eligibility" element={<AdminEligibility />} />
            <Route path="/admin/profile" element={<Profile />} />
          </Route>

          {/* Fallback for unmatched paths */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
