import { useState } from 'react';
import { BsBell, BsCheckCircle, BsExclamationTriangle, BsInfoCircle, BsSend } from 'react-icons/bs';
import { AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import '../adminPages.css';

const initialNotifications = [
  { type: 'Maintenance notice', title: 'Scheduled database maintenance', detail: 'The primary database cluster will be upgraded. Analytics jobs may be delayed during the maintenance window.', audience: 'All users', sent: 'Dec 14, 2026 · 9:15 AM', status: 'Scheduled', icon: BsExclamationTriangle, tone: 'warning' },
  { type: 'System update', title: 'New report export formats available', detail: 'PDF and spreadsheet exports now support custom brand colors and workspace logos.', audience: 'All users', sent: 'Dec 13, 2026 · 2:30 PM', status: 'Sent', icon: BsInfoCircle, tone: 'info' },
  { type: 'User alert', title: 'AI request limit reached', detail: 'A workspace administrator was notified that the monthly AI request threshold was reached.', audience: 'Acme Inc. admins', sent: 'Dec 13, 2026 · 11:08 AM', status: 'Sent', icon: BsBell, tone: 'danger' },
  { type: 'Broadcast message', title: 'Welcome to the InsightIQ community', detail: 'Explore the new community hub for product tips, workflow examples, and customer events.', audience: 'New users', sent: 'Dec 12, 2026 · 8:00 AM', status: 'Sent', icon: BsCheckCircle, tone: 'success' },
];

function Notifications() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState({ title: '', audience: 'All users', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.message.trim()) {
      setFeedback('Add a title and message before previewing the broadcast.');
      return;
    }
    setFeedback('Broadcast preview is ready. This demo does not send notifications.');
  };

  return (
    <div className="admin-page">
      <PageHeader eyebrow="Platform communications" title="Notifications" description="Review system notices and prepare user-facing announcements." actions={<AdminButton variant="primary" icon={BsSend} onClick={() => { setComposerOpen((open) => !open); setFeedback(''); }}>Broadcast message</AdminButton>} />
      {composerOpen && (
        <PanelCard title="Compose broadcast" description="Create a preview for a future notification service">
          <form className="admin-broadcast-form" onSubmit={handleSubmit}>
            <label>Message title<input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} placeholder="e.g. New analytics features" /></label>
            <label>Audience<select value={form.audience} onChange={(event) => setForm((current) => ({ ...current, audience: event.target.value }))}><option>All users</option><option>Active subscribers</option><option>Workspace admins</option><option>New users</option></select></label>
            <label className="admin-broadcast-message">Message<textarea value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} rows="4" placeholder="Write a concise announcement..." /></label>
            <div className="admin-broadcast-actions"><span role="status">{feedback}</span><AdminButton type="submit" variant="primary" icon={BsSend}>Preview broadcast</AdminButton></div>
          </form>
        </PanelCard>
      )}
      <PanelCard title="Recent notifications" description="System notices and user alerts">
        <div className="admin-notification-list">
          {initialNotifications.map((item) => {
            const Icon = item.icon;
            return (
              <article className="admin-notification-card" key={item.title}>
                <span className={`admin-notification-icon admin-notification-icon-${item.tone}`}><Icon aria-hidden="true" /></span>
                <div className="admin-notification-content">
                  <div className="admin-notification-top"><span className="admin-notification-type">{item.type}</span><StatusBadge status={item.status} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <div className="admin-notification-meta"><span>Audience: {item.audience}</span><time>{item.sent}</time></div>
                </div>
              </article>
            );
          })}
        </div>
      </PanelCard>
    </div>
  );
}

export default Notifications;
