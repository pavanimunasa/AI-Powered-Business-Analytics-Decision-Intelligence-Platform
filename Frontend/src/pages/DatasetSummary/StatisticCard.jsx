import Card from '../../components/common/Card/Card';
import './StatisticCard.css';

function StatisticCard({ title, value, description, icon: Icon, tone = 'primary' }) {
  return (
    <Card className="summary-stat-card">
      <div className="summary-stat-top">
        <span className="summary-stat-title">{title}</span>
        {Icon && (
          <span
            className={`summary-stat-icon summary-stat-icon-${tone}`}
            aria-hidden="true"
          >
            <Icon />
          </span>
        )}
      </div>
      <strong className="summary-stat-value">{value}</strong>
      <p className="summary-stat-desc">{description}</p>
    </Card>
  );
}

export default StatisticCard;
