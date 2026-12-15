import { lazy, Suspense, useRef, useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import Navbar from '../components/layout/Navbar/Navbar';
import Sidebar from '../components/layout/Sidebar/Sidebar';
import Footer from '../components/layout/Footer/Footer';
import Loader from '../components/common/Loader/Loader';

const Landing = lazy(() => import('../pages/Landing/Landing'));
const Login = lazy(() => import('../pages/Login/Login'));
const Register = lazy(() => import('../pages/Register/Register'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword/ForgotPassword'));
const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard'));
const Upload = lazy(() => import('../pages/Upload/Upload'));
const DatasetSummary = lazy(() => import('../pages/DatasetSummary/DatasetSummary'));
const Visualizations = lazy(() => import('../pages/Visualizations/Visualizations'));
const AIInsights = lazy(() => import('../pages/AIInsights/AIInsights'));
const Predictions = lazy(() => import('../pages/Predictions/Predictions'));
const Reports = lazy(() => import('../pages/Reports/Reports'));
const Settings = lazy(() => import('../pages/Settings/Settings'));
const AdminRoutes = lazy(() => import('../admin/routes/AdminRoutes'));

function PageLoadingFallback() {
  return (
    <div className="route-loading">
      <Loader size="lg" label="Loading page..." />
    </div>
  );
}

function PublicLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="public-main">
        <Suspense fallback={<PageLoadingFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarToggleRef = useRef(null);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    sidebarToggleRef.current?.focus();
  };

  const handleDashboardKeyDown = (event) => {
    if (event.key === 'Escape' && sidebarOpen) {
      handleCloseSidebar();
    }
  };

  return (
    <div className="app-shell" onKeyDown={handleDashboardKeyDown}>
      <Navbar
        showSidebarToggle
        onToggleSidebar={handleToggleSidebar}
        sidebarExpanded={sidebarOpen}
        sidebarToggleRef={sidebarToggleRef}
      />
      <div className="dashboard-body">
        <Sidebar isOpen={sidebarOpen} onClose={handleCloseSidebar} />
        <div className="dashboard-main">
          <main className="dashboard-content">
            <Suspense fallback={<PageLoadingFallback />}>
              <Outlet />
            </Suspense>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/summary" element={<DatasetSummary />} />
        <Route path="/visualizations" element={<Visualizations />} />
        <Route path="/ai-insights" element={<AIInsights />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route
        path="/admin/*"
        element={(
          <Suspense fallback={<PageLoadingFallback />}>
            <AdminRoutes />
          </Suspense>
        )}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
