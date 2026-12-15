import { useEffect, useState } from 'react';
import {
  BsArrowUp,
  BsCheckCircleFill,
  BsExclamationTriangleFill,
  BsInfoCircleFill,
  BsStars,
  BsX,
  BsXCircleFill,
} from 'react-icons/bs';
import Button from '../Button/Button';
import './Feedback.css';

const toastVariants = {
  success: { icon: BsCheckCircleFill, label: 'Success' },
  error: { icon: BsXCircleFill, label: 'Error' },
  warning: { icon: BsExclamationTriangleFill, label: 'Warning' },
  info: { icon: BsInfoCircleFill, label: 'Information' },
};

const statusVariants = new Set([
  'success', 'warning', 'error', 'danger', 'info', 'pending', 'ready', 'neutral',
]);

export function EmptyState({
  title,
  description,
  icon: Icon = BsStars,
  actionLabel,
  onAction,
  action,
  className = '',
}) {
  return (
    <section className={['ui-empty-state', className].filter(Boolean).join(' ')} aria-label={title}>
      <span className="ui-empty-state-icon" aria-hidden="true"><Icon /></span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {action || (actionLabel && (
        <Button variant="primary" onClick={onAction}>{actionLabel}</Button>
      ))}
    </section>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this content. Please try again.',
  actionLabel = 'Try again',
  onAction,
  className = '',
}) {
  return (
    <section className={['ui-feedback-state', 'ui-error-state', className].filter(Boolean).join(' ')} role="alert">
      <span className="ui-feedback-state-icon" aria-hidden="true"><BsExclamationTriangleFill /></span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {onAction && <Button variant="outline" onClick={onAction}>{actionLabel}</Button>}
    </section>
  );
}

export function SuccessState({ title, description, className = '' }) {
  return (
    <section className={['ui-feedback-state', 'ui-success-state', className].filter(Boolean).join(' ')} role="status">
      <span className="ui-feedback-state-icon" aria-hidden="true"><BsCheckCircleFill /></span>
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}

function SkeletonItem({ variant }) {
  if (variant === 'table') {
    return (
      <div className="ui-skeleton-table-row" aria-hidden="true">
        <span className="ui-skeleton-block" />
        <span className="ui-skeleton-block" />
        <span className="ui-skeleton-block" />
        <span className="ui-skeleton-block" />
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div className="ui-skeleton-chart" aria-hidden="true">
        <span className="ui-skeleton-block ui-skeleton-chart-title" />
        <span className="ui-skeleton-chart-area">
          <i /><i /><i /><i /><i /><i /><i />
        </span>
        <span className="ui-skeleton-block ui-skeleton-chart-legend" />
      </div>
    );
  }

  if (variant === 'profile') {
    return (
      <div className="ui-skeleton-profile" aria-hidden="true">
        <span className="ui-skeleton-block ui-skeleton-avatar" />
        <span className="ui-skeleton-profile-lines">
          <i className="ui-skeleton-block" /><i className="ui-skeleton-block" />
          <i className="ui-skeleton-block" />
        </span>
      </div>
    );
  }

  const isUpload = variant === 'upload';
  return (
    <div className={`ui-skeleton-card${isUpload ? ' ui-skeleton-upload' : ''}`} aria-hidden="true">
      <span className="ui-skeleton-block ui-skeleton-card-icon" />
      <span className="ui-skeleton-card-lines">
        <i className="ui-skeleton-block ui-skeleton-card-heading" />
        <i className="ui-skeleton-block" />
        <i className="ui-skeleton-block ui-skeleton-card-short" />
      </span>
    </div>
  );
}

export function SkeletonLoader({ variant = 'card', count = 1, rows = 5, className = '' }) {
  const safeVariant = ['card', 'table', 'chart', 'profile', 'upload', 'report', 'prediction']
    .includes(variant) ? variant : 'card';
  const itemCount = safeVariant === 'table' ? rows : count;

  return (
    <div
      className={['ui-skeleton-list', `ui-skeleton-list-${safeVariant}`, className].filter(Boolean).join(' ')}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading content"
    >
      <span className="ui-visually-hidden">Loading content</span>
      {safeVariant === 'table' && (
        <div className="ui-skeleton-table-head" aria-hidden="true">
          <span className="ui-skeleton-block" />
          <span className="ui-skeleton-block" />
          <span className="ui-skeleton-block" />
          <span className="ui-skeleton-block" />
        </div>
      )}
      {Array.from({ length: Math.max(1, itemCount) }, (_, index) => (
        <SkeletonItem variant={safeVariant} key={`${safeVariant}-${index}`} />
      ))}
    </div>
  );
}

export function Toast({ type = 'info', title, description, onClose, className = '' }) {
  const variant = toastVariants[type] || toastVariants.info;
  const Icon = variant.icon;
  const role = type === 'error' || type === 'warning' ? 'alert' : 'status';

  return (
    <div
      className={['ui-toast', `ui-toast-${type}`, className].filter(Boolean).join(' ')}
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
    >
      <Icon className="ui-toast-icon" aria-hidden="true" />
      <div className="ui-toast-copy">
        <strong>{title || variant.label}</strong>
        {description && <p>{description}</p>}
      </div>
      {onClose && (
        <button type="button" className="ui-toast-close" onClick={onClose} aria-label="Dismiss notification">
          <BsX aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function StatusBadge({ status, tone, className = '' }) {
  const statusText = String(status || 'Status');
  const statusTone = String(tone || statusText).toLowerCase();
  const variant = statusVariants.has(statusTone) ? statusTone : 'neutral';

  return (
    <span className={['ui-status-badge', `ui-status-${variant}`, className].filter(Boolean).join(' ')}>
      {statusText}
    </span>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="ui-back-to-top"
      onClick={() => {
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        window.scrollTo({ top: 0, behavior });
      }}
      aria-label="Back to top"
      title="Back to top"
    >
      <BsArrowUp aria-hidden="true" />
    </button>
  );
}
