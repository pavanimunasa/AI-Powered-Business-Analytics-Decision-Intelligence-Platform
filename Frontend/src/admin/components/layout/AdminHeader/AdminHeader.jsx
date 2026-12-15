import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BsBell,
  BsChatDots,
  BsChevronDown,
  BsLightningCharge,
  BsList,
  BsSearch,
} from 'react-icons/bs';
import './AdminHeader.css';

const HEADER_NOTIFICATIONS = [
  { title: 'Gemini AI latency is above normal', time: '12 minutes ago', tone: 'warning' },
  { title: 'New enterprise subscription started', time: '38 minutes ago', tone: 'success' },
  { title: '4 support tickets need attention', time: '1 hour ago', tone: 'info' },
];

function AdminHeader({ onToggleSidebar, sidebarExpanded, sidebarToggleRef }) {
  const [openMenu, setOpenMenu] = useState('');
  const navigate = useNavigate();
  const today = new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());

  const toggleMenu = (menu) => setOpenMenu((current) => current === menu ? '' : menu);

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          ref={sidebarToggleRef}
          type="button"
          className="admin-mobile-menu"
          onClick={onToggleSidebar}
          aria-label="Toggle admin navigation"
          aria-controls="admin-sidebar"
          aria-expanded={sidebarExpanded}
        >
          <BsList aria-hidden="true" />
        </button>
        <label className="admin-header-search">
          <BsSearch aria-hidden="true" />
          <input type="search" aria-label="Search admin console" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      <div className="admin-header-right">
        <span className="admin-header-date">{today}</span>
        <div className="admin-header-menu-wrap">
          <button type="button" className="admin-header-icon" aria-label="Quick actions" aria-expanded={openMenu === 'quick'} onClick={() => toggleMenu('quick')}>
            <BsLightningCharge aria-hidden="true" />
          </button>
          {openMenu === 'quick' && (
            <div className="admin-header-popover admin-quick-menu">
              <strong>Quick actions</strong>
              <Link to="/admin/users" onClick={() => setOpenMenu('')}>Invite a user <span>→</span></Link>
              <Link to="/admin/notifications" onClick={() => setOpenMenu('')}>Create notification <span>→</span></Link>
              <Link to="/admin/settings" onClick={() => setOpenMenu('')}>Review settings <span>→</span></Link>
            </div>
          )}
        </div>
        <div className="admin-header-menu-wrap">
          <button type="button" className="admin-header-icon" aria-label="Messages" aria-expanded={openMenu === 'messages'} onClick={() => toggleMenu('messages')}>
            <BsChatDots aria-hidden="true" />
            <span className="admin-header-dot" />
          </button>
          {openMenu === 'messages' && (
            <div className="admin-header-popover">
              <strong>Messages</strong>
              <p>Workspace messages and support replies will appear here.</p>
            </div>
          )}
        </div>
        <div className="admin-header-menu-wrap">
          <button type="button" className="admin-header-icon" aria-label="Notifications" aria-expanded={openMenu === 'notifications'} onClick={() => toggleMenu('notifications')}>
            <BsBell aria-hidden="true" />
            <span className="admin-header-badge">3</span>
          </button>
          {openMenu === 'notifications' && (
            <div className="admin-header-popover admin-notifications-menu">
              <div className="admin-popover-heading"><strong>Notifications</strong><span>3 new</span></div>
              {HEADER_NOTIFICATIONS.map((notification) => (
                <div className="admin-popover-notification" key={notification.title}>
                  <span className={`admin-notification-dot admin-notification-${notification.tone}`} />
                  <div><strong>{notification.title}</strong><small>{notification.time}</small></div>
                </div>
              ))}
              <Link to="/admin/notifications" onClick={() => setOpenMenu('')}>View all notifications</Link>
            </div>
          )}
        </div>
        <div className="admin-header-menu-wrap">
          <button type="button" className="admin-profile-trigger" aria-expanded={openMenu === 'profile'} onClick={() => toggleMenu('profile')}>
            <span className="admin-profile-avatar" aria-hidden="true">JD</span>
            <span className="admin-profile-meta"><strong>Jordan Davis</strong><small>Platform admin</small></span>
            <BsChevronDown aria-hidden="true" />
          </button>
          {openMenu === 'profile' && (
            <div className="admin-header-popover admin-profile-menu">
              <strong>Jordan Davis</strong>
              <small>jordan.davis@insightiq.ai</small>
              <Link to="/admin/settings" onClick={() => setOpenMenu('')}>Admin settings</Link>
              <button type="button" onClick={() => navigate('/login')}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
