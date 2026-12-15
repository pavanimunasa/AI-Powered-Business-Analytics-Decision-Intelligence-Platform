import Card from '../common/Card/Card';
import { STATS_CARDS_DATA } from './dashboardData';
import './StatsCards.css';

function StatsCards() {
  return (
    <section className="stats-section" aria-label="Key metrics">
      <div className="dash-stats-grid">
        {STATS_CARDS_DATA.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="dash-stat-card">
              <div className="dash-stat-top">
                <span className="dash-stat-title">{stat.title}</span>
                <span
                  className={`dash-stat-icon dash-stat-icon-${stat.tone}`}
                  aria-hidden="true"
                >
                  <Icon />
                </span>
              </div>
              <strong className="dash-stat-value">{stat.value}</strong>
              <p className="dash-stat-desc">{stat.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default StatsCards;
