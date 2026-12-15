import { BsThreeDots } from 'react-icons/bs';
import './AdminUI.css';

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="admin-page-header">
      <div>
        {eyebrow && <span className="admin-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="admin-page-actions">{actions}</div>}
    </header>
  );
}

export function PanelCard({ title, description, action, className = '', children }) {
  return (
    <section className={['admin-panel', className].filter(Boolean).join(' ')}>
      {(title || action) && (
        <div className="admin-panel-header">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {action && <div className="admin-panel-action">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

const statusToneMap = {
  active: 'success',
  operational: 'success',
  succeeded: 'success',
  processed: 'success',
  published: 'success',
  resolved: 'success',
  refunded: 'neutral',
  pending: 'warning',
  processing: 'warning',
  draft: 'neutral',
  open: 'warning',
  degraded: 'warning',
  suspended: 'danger',
  failed: 'danger',
  archived: 'neutral',
  'in progress': 'info',
  high: 'danger',
  medium: 'warning',
  low: 'neutral',
};

export function StatusBadge({ status, tone }) {
  const resolvedTone = tone || statusToneMap[String(status).toLowerCase()] || 'neutral';
  return <span className={`admin-status admin-status-${resolvedTone}`}>{status}</span>;
}

export function AdminButton({ children, variant = 'secondary', icon: Icon, type = 'button', ...props }) {
  return (
    <button className={`admin-button admin-button-${variant}`} type={type} {...props}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  );
}

export function ToggleField({ label, description, checked, onChange }) {
  return (
    <label className="admin-toggle-field">
      <span>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} />
    </label>
  );
}

export function ActionMenu({ label, actions = ['View', 'Edit'] }) {
  return (
    <details className="admin-row-action-menu">
      <summary aria-label={`Actions for ${label}`} title="Actions">
        <BsThreeDots aria-hidden="true" />
      </summary>
      <div className="admin-row-action-options">
        {actions.map((action) => (
          <button type="button" key={action} onClick={(event) => event.currentTarget.closest('details').removeAttribute('open')}>
            {action}
          </button>
        ))}
      </div>
    </details>
  );
}
