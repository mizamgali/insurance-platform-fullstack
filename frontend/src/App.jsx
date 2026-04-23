import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import MyPoliciesPage from './pages/policies/MyPoliciesPage';
import AllPoliciesPage from './pages/policies/AllPoliciesPage';
import PolicyDetailsPage from './pages/policies/PolicyDetailsPage';
import MyClaimsPage from './pages/claims/MyClaimsPage';
import AllClaimsPage from './pages/claims/AllClaimsPage';
import SubmitClaimPage from './pages/claims/SubmitClaimPage';
import MyPaymentsPage from './pages/payments/MyPaymentsPage';
import AllPaymentsPage from './pages/payments/AllPaymentsPage';
import CreatePaymentPage from './pages/payments/CreatePaymentPage';
import ClaimDocumentsPage from './pages/documents/ClaimDocumentsPage';
import NotificationsPage from './pages/dashboard/NotificationsPage';
import ProfilePage from './pages/dashboard/ProfilePage';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import CreatePolicyPage from './pages/policies/CreatePolicyPage';
import UnauthorizedPage from './pages/auth/UnauthorizedPage';
import NotFoundPage from './pages/auth/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="notifications" element={<NotificationsPage />} />

        <Route
          path="policies/my"
          element={
            <RoleRoute roles={['customer']}>
              <MyPoliciesPage />
            </RoleRoute>
          }
        />
        <Route
          path="policies"
          element={
            <RoleRoute roles={['admin', 'agent']}>
              <AllPoliciesPage />
            </RoleRoute>
          }
        />
        <Route path="policies/:id" element={<PolicyDetailsPage />} />
        <Route
          path="policies/create"
          element={
            <RoleRoute roles={['admin', 'agent']}>
              <CreatePolicyPage />
            </RoleRoute>
          }
        />

        <Route
          path="claims/my"
          element={
            <RoleRoute roles={['customer']}>
              <MyClaimsPage />
            </RoleRoute>
          }
        />
        <Route
          path="claims"
          element={
            <RoleRoute roles={['admin', 'agent']}>
              <AllClaimsPage />
            </RoleRoute>
          }
        />
        <Route
          path="claims/create"
          element={
            <RoleRoute roles={['customer']}>
              <SubmitClaimPage />
            </RoleRoute>
          }
        />

        <Route
          path="payments/my"
          element={
            <RoleRoute roles={['customer']}>
              <MyPaymentsPage />
            </RoleRoute>
          }
        />
        <Route
          path="payments"
          element={
            <RoleRoute roles={['admin', 'agent']}>
              <AllPaymentsPage />
            </RoleRoute>
          }
        />
        <Route
          path="payments/create"
          element={
            <RoleRoute roles={['customer', 'admin']}>
              <CreatePaymentPage />
            </RoleRoute>
          }
        />

        <Route path="documents/claim/:claimId" element={<ClaimDocumentsPage />} />

        <Route
          path="admin/users"
          element={
            <RoleRoute roles={['admin']}>
              <ManageUsersPage />
            </RoleRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
