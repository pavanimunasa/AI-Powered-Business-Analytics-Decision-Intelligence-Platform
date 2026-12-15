import '../common/AdminUI.css';

function StatisticCard({ label, value, change, icon: Icon, tone = 'blue', detail }) {
  return (
    <article className="admin-stat-card">
      <div className={`admin-stat-icon admin-tone-${tone}`} aria-hidden="true"><Icon /></div>
      <div className="admin-stat-copy">
        <span className="admin-stat-label">{label}</span>
        <strong className="admin-stat-value">{value}</strong>
        {(change || detail) && (
          <span className="admin-stat-meta">
            {change && <span className={change.startsWith('-') ? 'admin-negative' : 'admin-positive'}>{change}</span>}
            {detail && <span>{detail}</span>}
          </span>
        )}
      </div>
    </article>
  );
}

export default StatisticCard;
