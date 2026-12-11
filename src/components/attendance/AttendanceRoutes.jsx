import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider } from "../../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "./Layout";

const Login = lazy(() => import("../../pages/attendance/Login"));
const ForgotPassword = lazy(() => import("../../pages/attendance/ForgotPassword"));
const VerifyOtp = lazy(() => import("../../pages/attendance/VerifyOtp"));
const ResetPassword = lazy(() => import("../../pages/attendance/ResetPassword"));
// HRMS Attendance / Employee Portal migrated to Task Tracker & Sales CRM:
// const AdminDashboard = lazy(() => import("../../pages/attendance/AdminDashboard"));
// const EmployeeDashboard = lazy(() => import("../../pages/attendance/EmployeeDashboard"));
// const EmployeeManagement = lazy(() => import("../../pages/attendance/EmployeeManagement"));
// const FaceEnrollment = lazy(() => import("../../pages/attendance/FaceEnrollment"));
// const AttendancePortal = lazy(() => import("../../pages/attendance/AttendancePortal"));
// const LeaveRequests = lazy(() => import("../../pages/attendance/LeaveRequests"));
// const HolidaysEvents = lazy(() => import("../../pages/attendance/HolidaysEvents"));
// const Announcements = lazy(() => import("../../pages/attendance/Announcements"));
const AdminBlogs = lazy(() => import("../../pages/attendance/AdminBlogs"));
const AdminNewsletters = lazy(() => import("../../pages/attendance/AdminNewsletters"));
const AdminEligibility = lazy(() => import("../../pages/attendance/AdminEligibility"));
// const Reports = lazy(() => import("../../pages/attendance/Reports"));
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
  // const location = useLocation();
  // const requiresFaceRecognition =
  //   location.pathname === "/employee/attendance" ||
  //   location.pathname.startsWith("/admin/employees/enroll");
  //
  // useEffect(() => {
  //   if (!requiresFaceRecognition) return;
  //   import("../../utils/faceModelLoader")
  //     .then(({ preloadFaceModelsInBackground }) => preloadFaceModelsInBackground())
  //     .catch(() => {});
  // }, [requiresFaceRecognition]);

  return (
    <AuthProvider>
      <Suspense fallback={<PortalLoader />}>
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Admin Protected Routes (CMS / Eligibility preserved; HRMS routes commented out) */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["Admin", "Manager"]}>
                <AttendanceDashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin" element={<Navigate to="/admin/blogs" replace />} />
            {/* HRMS Admin Attendance Routes (Migrated to Task Tracker):
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/employees" element={<EmployeeManagement />} />
            <Route path="/admin/employees/enroll/:id" element={<FaceEnrollment />} />
            <Route path="/admin/leaves" element={<LeaveRequests />} />
            <Route path="/admin/holidays" element={<HolidaysEvents />} />
            <Route path="/admin/announcements" element={<Announcements />} />
            <Route path="/admin/reports" element={<Reports />} />
            */}
            <Route path="/admin/blogs" element={<AdminBlogs />} />
            <Route path="/admin/newsletters" element={<AdminNewsletters />} />
            <Route path="/admin/eligibility" element={<AdminEligibility />} />
            <Route path="/admin/profile" element={<Profile />} />
          </Route>

          {/* Employee Protected Routes (Migrated to Task Tracker & Sales CRM)
          <Route
            element={
              <ProtectedRoute allowedRoles={["Employee", "Admin", "Manager"]}>
                <AttendanceDashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/employee" element={<EmployeeDashboard />} />
            <Route path="/employee/attendance" element={<AttendancePortal />} />
            <Route path="/employee/leaves" element={<LeaveRequests />} />
            <Route path="/employee/holidays" element={<HolidaysEvents />} />
            <Route path="/employee/announcements" element={<Announcements />} />
            <Route path="/employee/profile" element={<Profile />} />
          </Route>
          */}

          {/* Fallback for unmatched paths */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
