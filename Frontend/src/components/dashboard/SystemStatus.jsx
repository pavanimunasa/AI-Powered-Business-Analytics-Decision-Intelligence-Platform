import Card from '../common/Card/Card';
import { SYSTEM_STATUS_DATA } from './dashboardData';
import './SystemStatus.css';

function SystemStatus() {
  return (
    <Card
      title="System Status"
      subtitle="Platform services and compute health"
      className="system-status-card"
    >
      <div className="system-status-grid">
        {SYSTEM_STATUS_DATA.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="system-status-item">
              <div className="system-status-item-top">
                <span className="system-status-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span
                  className={`system-status-dot system-status-dot-${item.tone}`}
                  aria-hidden="true"
                />
              </div>
              <span className="system-status-label">{item.label}</span>
              <strong className="system-status-value">{item.value}</strong>
              {item.label === 'Storage' && (
                <div className="system-storage-bar" aria-hidden="true">
                  <div className="system-storage-fill" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default SystemStatus;
