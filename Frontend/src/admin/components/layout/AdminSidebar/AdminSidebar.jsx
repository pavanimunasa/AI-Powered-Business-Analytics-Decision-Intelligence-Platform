import { Link, NavLink } from 'react-router-dom';
import { BsBarChartFill, BsBoxArrowRight, BsX } from 'react-icons/bs';
import { ADMIN_NAVIGATION } from '../../../data/adminData';
import './AdminSidebar.css';

function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-label="Close admin navigation"
        />
      )}
      <aside
        id="admin-sidebar"
        className={`admin-sidebar${isOpen ? ' admin-sidebar-open' : ''}`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar-brand">
          <Link to="/admin/dashboard" onClick={onClose} className="admin-brand-link">
            <span className="admin-brand-mark" aria-hidden="true"><BsBarChartFill /></span>
            <span>
              <strong>InsightIQ</strong>
              <small>ADMIN CONSOLE</small>
            </span>
          </Link>
          <button type="button" className="admin-sidebar-close" onClick={onClose} aria-label="Close sidebar">
            <BsX aria-hidden="true" />
          </button>
        </div>

        <nav className="admin-sidebar-nav">
          <span className="admin-nav-caption">Workspace</span>
          <ul>
            {ADMIN_NAVIGATION.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/admin/dashboard'}
                  onClick={onClose}
                  className={({ isActive }) => `admin-nav-link${isActive ? ' admin-nav-link-active' : ''}`}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {label === 'Support Tickets' && <span className="admin-nav-count">4</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-plan">
            <span className="admin-plan-indicator" />
            <div><strong>Platform status</strong><small>All systems operational</small></div>
          </div>
          <Link to="/login" className="admin-nav-link admin-logout-link" onClick={onClose}>
            <BsBoxArrowRight aria-hidden="true" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
