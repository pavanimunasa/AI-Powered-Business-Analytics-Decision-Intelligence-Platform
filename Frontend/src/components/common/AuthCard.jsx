import { BsShieldLock } from 'react-icons/bs';
import './AuthCard.css';

function AuthCard({ title, subtitle, badgeText, children, footer }) {
  return (
    <section className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-icon-badge" aria-hidden="true">
              <BsShieldLock />
            </div>
            {badgeText && <span className="auth-eyebrow">{badgeText}</span>}
            <h1 className="auth-title">{title}</h1>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          </div>

          <div className="auth-card-body">{children}</div>

          {footer && <div className="auth-card-footer">{footer}</div>}
        </div>
      </div>
    </section>
  );
}

export default AuthCard;
