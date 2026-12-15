import { BsArrowDown, BsArrowUp } from 'react-icons/bs';
import Card from '../../components/common/Card/Card';
import './KpiCard.css';

function KpiCard({
  title,
  value,
  description,
  trend,
  isPositive = true,
  icon: Icon,
  tone = 'primary'
}) {
  return (
    <Card className="viz-kpi-card">
      <div className="viz-kpi-top">
        <span
          className={`viz-kpi-icon viz-kpi-icon-${tone}`}
          aria-hidden="true"
        >
          {Icon && <Icon />}
        </span>
        <span
          className={`viz-kpi-trend ${
            isPositive ? 'viz-kpi-trend-up' : 'viz-kpi-trend-down'
          }`}
        >
          {isPositive ? (
            <BsArrowUp aria-hidden="true" />
          ) : (
            <BsArrowDown aria-hidden="true" />
          )}
          <span>{trend}</span>
        </span>
      </div>

      <span className="viz-kpi-title">{title}</span>
      <strong className="viz-kpi-value">{value}</strong>
      <p className="viz-kpi-desc">{description}</p>
    </Card>
  );
}

export default KpiCard;
