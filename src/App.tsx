import React from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import DashboardShell from './components/DashboardShell';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import OrganizerDashboardPage from './pages/OrganizerDashboardPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import { getRoleRoute, getStoredToken, getStoredUser, isRoleAllowed } from './utils/authSession';

const ProtectedRoute = ({ allowedRoles }: { allowedRoles?: string[] }) => {
  const token = getStoredToken();
  const user = getStoredUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!isRoleAllowed(user.role, allowedRoles)) {
    return <Navigate to={getRoleRoute(user.role)} replace />;
  }

  return <Outlet />;
};

const DashboardRedirect = () => {
  const token = getStoredToken();
  const user = getStoredUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={getRoleRoute(user?.role)} replace />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardRedirect />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardShell />}>
            <Route path="/student" element={<ProtectedRoute allowedRoles={['student']} />}>
              <Route index element={<StudentDashboardPage />} />
            </Route>
            <Route path="/organizer" element={<ProtectedRoute allowedRoles={['organizer']} />}>
              <Route index element={<OrganizerDashboardPage />} />
            </Route>
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route index element={<AdminDashboardPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
