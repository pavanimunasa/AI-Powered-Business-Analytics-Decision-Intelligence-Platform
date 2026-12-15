import { useState } from 'react';
import { BsBell, BsSearch } from 'react-icons/bs';
import { DUMMY_NOTIFICATIONS, USER_PROFILE_DATA } from './dashboardData';
import './DashboardHeader.css';

function DashboardHeader() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="dash-header">
      <div className="dash-header-left">
        <span className="dash-header-greeting">
          Good Morning, Welcome back to InsightIQ AI
        </span>
        <h1 className="dash-header-title">Dashboard</h1>
      </div>

      <div className="dash-header-right">
        <div className="dash-search-box">
          <BsSearch className="dash-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="dash-search-input"
            placeholder="Search datasets, reports, insights..."
            aria-label="Search dashboard"
          />
        </div>

        <div className="dash-notif-wrapper">
          <button
            type="button"
            className="dash-notif-btn"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <BsBell aria-hidden="true" />
            <span className="dash-notif-badge">
              {DUMMY_NOTIFICATIONS.length}
            </span>
          </button>

          {notificationsOpen && (
            <div className="dash-notif-dropdown" role="region" aria-label="Recent notifications">
              <div className="dash-notif-header">
                <span>Notifications</span>
                <span className="dash-notif-count">
                  {DUMMY_NOTIFICATIONS.length} new
                </span>
              </div>
              <ul className="dash-notif-list">
                {DUMMY_NOTIFICATIONS.map((item) => (
                  <li key={item.id} className="dash-notif-item">
                    <span className="dash-notif-item-title">{item.title}</span>
                    <span className="dash-notif-item-time">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="dash-header-user">
          <div className="dash-header-avatar" aria-hidden="true">
            {USER_PROFILE_DATA.initials}
          </div>
          <div className="dash-header-user-meta">
            <span className="dash-header-username">{USER_PROFILE_DATA.name}</span>
            <span className="dash-header-role">{USER_PROFILE_DATA.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
