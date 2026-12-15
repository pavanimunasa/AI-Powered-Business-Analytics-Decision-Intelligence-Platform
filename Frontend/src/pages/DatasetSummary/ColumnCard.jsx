import Card from '../../components/common/Card/Card';
import './ColumnCard.css';

function ColumnCard({ name, type, metrics }) {
  return (
    <Card className="column-profile-card">
      <div className="column-profile-header">
        <h3 className="column-profile-name">{name}</h3>
        <span
          className={`column-type-badge column-type-${type.toLowerCase()}`}
        >
          {type}
        </span>
      </div>

      <dl className="column-metrics-list">
        {metrics.map((metric) => (
          <div key={metric.label} className="column-metric-row">
            <dt className="column-metric-label">{metric.label}</dt>
            <dd className="column-metric-value">{metric.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export default ColumnCard;
