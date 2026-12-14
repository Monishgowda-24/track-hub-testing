import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './routes/ProtectedRoute';

import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';

import HomePage from './pages/public/HomePage';
import ExploreWorkshopsPage from './pages/public/ExploreWorkshopsPage';
import WorkshopDetailPage from './pages/public/WorkshopDetailPage';
import VerifyCertificatePage from './pages/public/VerifyCertificatePage';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

import ParticipantDashboard from './pages/participant/ParticipantDashboard';
import MyRegistrationsPage from './pages/participant/MyRegistrationsPage';
import LearningProgressPage from './pages/participant/LearningProgressPage';
import AttendanceHistoryPage from './pages/participant/AttendanceHistoryPage';
import CertificatesPage from './pages/participant/CertificatesPage';
import FeedbackPage from './pages/participant/FeedbackPage';

import InstructorDashboard from './pages/instructor/InstructorDashboard';
import InstructorWorkshopsPage from './pages/instructor/InstructorWorkshopsPage';
import InstructorAttendancePage from './pages/instructor/InstructorAttendancePage';
import InstructorProgressPage from './pages/instructor/InstructorProgressPage';
import InstructorFeedbackPage from './pages/instructor/InstructorFeedbackPage';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminWorkshopsPage from './pages/admin/AdminWorkshopsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminRecordsPage from './pages/admin/AdminRecordsPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AdminFeedbackPage from './pages/admin/AdminFeedbackPage';

import ProfilePage from './pages/shared/ProfilePage';
import NotFoundPage from './pages/shared/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  borderRadius: '12px',
                  fontSize: '13px',
                },
              }}
            />
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/workshops" element={<ExploreWorkshopsPage />} />
                <Route path="/workshops/:id" element={<WorkshopDetailPage />} />
                <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
                <Route path="/verify-certificate/:certificateId" element={<VerifyCertificatePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
              </Route>

              {/* Participant Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['participant', 'instructor', 'admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<ParticipantDashboard />} />
                <Route path="registrations" element={<MyRegistrationsPage />} />
                <Route path="progress" element={<LearningProgressPage />} />
                <Route path="attendance" element={<AttendanceHistoryPage />} />
                <Route path="certificates" element={<CertificatesPage />} />
                <Route path="feedback" element={<FeedbackPage />} />
                <Route path="profile" element={<ProfilePage />} />
              </Route>

              {/* Instructor Dashboard */}
              <Route
                path="/instructor"
                element={
                  <ProtectedRoute allowedRoles={['instructor', 'admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<InstructorDashboard />} />
                <Route path="workshops" element={<InstructorWorkshopsPage />} />
                <Route path="attendance" element={<InstructorAttendancePage />} />
                <Route path="progress" element={<InstructorProgressPage />} />
                <Route path="feedback" element={<InstructorFeedbackPage />} />
                <Route path="profile" element={<ProfilePage />} />
              </Route>

              {/* Admin Dashboard */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="workshops" element={<AdminWorkshopsPage />} />
                <Route path="users" element={<AdminUsersPage />} />
                <Route path="records" element={<AdminRecordsPage />} />
                <Route path="reports" element={<AdminReportsPage />} />
                <Route path="feedback" element={<AdminFeedbackPage />} />
                <Route path="profile" element={<ProfilePage />} />
              </Route>

              <Route element={<PublicLayout />}>
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
