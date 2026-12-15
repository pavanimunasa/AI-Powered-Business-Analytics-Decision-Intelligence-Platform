import Card from '../common/Card/Card';
import { RECENT_ACTIVITY_DATA } from './dashboardData';
import './RecentActivity.css';

function RecentActivity() {
  return (
    <Card
      title="Recent Activity"
      subtitle="Timeline of recent workspace events"
      className="recent-activity-card"
    >
      <ul className="activity-timeline">
        {RECENT_ACTIVITY_DATA.map((activity) => {
          const Icon = activity.icon;
          return (
            <li key={activity.id} className="activity-item">
              <span className="activity-icon" aria-hidden="true">
                <Icon />
              </span>
              <div className="activity-content">
                <p className="activity-desc">{activity.description}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export default RecentActivity;
