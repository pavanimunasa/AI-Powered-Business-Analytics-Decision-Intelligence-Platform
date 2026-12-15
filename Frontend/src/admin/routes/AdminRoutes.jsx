import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from '../components/layout/AdminLayout';

const AdminDashboard = lazy(() => import('../pages/Dashboard/AdminDashboard'));
const Users = lazy(() => import('../pages/Users/Users'));
const Datasets = lazy(() => import('../pages/Datasets/Datasets'));
const Reports = lazy(() => import('../pages/Reports/Reports'));
const Subscriptions = lazy(() => import('../pages/Subscriptions/Subscriptions'));
const Payments = lazy(() => import('../pages/Payments/Payments'));
const Analytics = lazy(() => import('../pages/Analytics/Analytics'));
const AIUsage = lazy(() => import('../pages/AIUsage/AIUsage'));
const Support = lazy(() => import('../pages/Support/Support'));
const Notifications = lazy(() => import('../pages/Notifications/Notifications'));
const Roles = lazy(() => import('../pages/Roles/Roles'));
const Settings = lazy(() => import('../pages/Settings/Settings'));

function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="datasets" element={<Datasets />} />
        <Route path="reports" element={<Reports />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="payments" element={<Payments />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="ai-usage" element={<AIUsage />} />
        <Route path="support" element={<Support />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="roles" element={<Roles />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default AdminRoutes;
