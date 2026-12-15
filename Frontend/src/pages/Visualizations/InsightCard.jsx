import Card from '../../components/common/Card/Card';
import './InsightCard.css';

function InsightCard({ title, text, icon: Icon, tone = 'primary' }) {
  return (
    <Card className="viz-insight-card">
      <div className="viz-insight-row">
        {Icon && (
          <span
            className={`viz-insight-icon viz-insight-icon-${tone}`}
            aria-hidden="true"
          >
            <Icon />
          </span>
        )}
        <div className="viz-insight-content">
          <h4 className="viz-insight-title">{title}</h4>
          <p className="viz-insight-text">{text}</p>
        </div>
      </div>
    </Card>
  );
}

export default InsightCard;
