import Card from '../../components/common/Card/Card';
import './InsightCard.css';

function InsightCard({ title, text, icon: Icon, tone = 'primary' }) {
  return (
    <Card className="summary-insight-card">
      <div className="summary-insight-row">
        {Icon && (
          <span
            className={`summary-insight-icon summary-insight-icon-${tone}`}
            aria-hidden="true"
          >
            <Icon />
          </span>
        )}
        <div className="summary-insight-body">
          <h3 className="summary-insight-title">{title}</h3>
          <p className="summary-insight-text">{text}</p>
        </div>
      </div>
    </Card>
  );
}

export default InsightCard;
