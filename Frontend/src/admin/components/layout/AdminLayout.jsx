import { useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar/AdminSidebar';
import AdminHeader from './AdminHeader/AdminHeader';
import AdminFooter from './AdminFooter/AdminFooter';
import AdminPageOutlet from './AdminPageOutlet';
import './AdminLayout.css';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarToggleRef = useRef(null);

  const closeSidebar = () => {
    setSidebarOpen(false);
    sidebarToggleRef.current?.focus();
  };

  return (
    <div
      className="admin-shell"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && sidebarOpen) closeSidebar();
      }}
    >
      <AdminSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <div className="admin-main">
        <AdminHeader
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          sidebarExpanded={sidebarOpen}
          sidebarToggleRef={sidebarToggleRef}
        />
        <main className="admin-content"><AdminPageOutlet><Outlet /></AdminPageOutlet></main>
        <AdminFooter />
      </div>
    </div>
  );
}

export default AdminLayout;
