import { BsShieldCheck } from 'react-icons/bs';
import { ROLE_CARDS } from '../../data/adminData';
import { PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import '../adminPages.css';

function Roles() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Access design reference" title="Roles & permissions" description="Example permission profiles for future access-control integration." />
      <div className="admin-info-banner">
        <BsShieldCheck aria-hidden="true" />
        <p><strong>Reference only.</strong> These role cards are static demo content. The application does not enforce roles or permissions.</p>
      </div>
      <section className="admin-role-grid" aria-label="Example role definitions">
        {ROLE_CARDS.map((role) => (
          <article className="admin-role-card" key={role.name}>
            <div className="admin-role-heading">
              <span className={`admin-role-icon admin-role-${role.tone}`}><BsShieldCheck aria-hidden="true" /></span>
              <StatusBadge status={`${role.users.toLocaleString()} users`} tone="neutral" />
            </div>
            <h2>{role.name}</h2>
            <p>{role.description}</p>
            <div className="admin-role-permissions">
              <strong>Example permissions</strong>
              <ul>{role.permissions.map((permission) => <li key={permission}>{permission}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
      <PanelCard title="Access model" description="Role-based access is intentionally not active in this frontend">
        <div className="admin-access-model">
          <span><strong>Sign-up</strong><small>Existing default sign-up stays unchanged.</small></span>
          <span><strong>Admin routes</strong><small>Available as a separate UI module, without authentication.</small></span>
          <span><strong>Permissions</strong><small>No role checks or access restrictions are applied.</small></span>
        </div>
      </PanelCard>
    </div>
  );
}

export default Roles;
