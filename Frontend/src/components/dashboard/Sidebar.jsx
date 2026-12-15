import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BsBarChartFill,
  BsBoxArrowRight,
  BsQuestionCircle,
  BsX
} from 'react-icons/bs';
import { SIDEBAR_MENU_ITEMS } from './dashboardData';
import './Sidebar.css';

function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onClose) onClose();
    navigate('/login');
  };

  return (
    <>
      {isOpen && (
        <div
          className="dash-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="dashboard-sidebar"
        className={`dash-sidebar ${isOpen ? 'dash-sidebar-open' : ''}`}
        aria-label="Dashboard navigation"
      >
        <div className="dash-sidebar-top">
          <Link to="/" className="dash-sidebar-logo" onClick={onClose}>
            <span className="dash-sidebar-logo-icon" aria-hidden="true">
              <BsBarChartFill />
            </span>
            <span className="dash-sidebar-logo-text">InsightIQ AI</span>
          </Link>

          {onClose && (
            <button
              type="button"
              className="dash-sidebar-close"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <BsX />
            </button>
          )}
        </div>

        <nav className="dash-sidebar-nav">
          <span className="dash-sidebar-group-label">Analytics Workspace</span>
          <ul className="dash-sidebar-list">
            {SIDEBAR_MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `dash-sidebar-link ${
                        isActive ? 'dash-sidebar-link-active' : ''
                      }`
                    }
                  >
                    <Icon className="dash-sidebar-link-icon" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="dash-sidebar-bottom">
          <Link
            to="/#contact"
            className="dash-sidebar-link"
            onClick={onClose}
          >
            <BsQuestionCircle
              className="dash-sidebar-link-icon"
              aria-hidden="true"
            />
            <span>Help Center</span>
          </Link>

          <button
            type="button"
            className="dash-sidebar-link dash-sidebar-logout"
            onClick={handleLogout}
          >
            <BsBoxArrowRight
              className="dash-sidebar-link-icon"
              aria-hidden="true"
            />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
