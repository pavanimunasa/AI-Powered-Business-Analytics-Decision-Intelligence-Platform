import { BsShieldCheck } from 'react-icons/bs';
import Card from '../../components/common/Card/Card';
import './DataQualityCard.css';

function DataQualityCard({
  score = 94,
  rating = 'Excellent',
  description = 'Dataset is clean and ready for analysis.'
}) {
  return (
    <Card
      title="Overall Data Quality"
      subtitle="Automated readiness assessment"
      className="quality-score-card"
    >
      <div className="quality-score-body">
        <div
          className="quality-ring-wrap"
          role="img"
          aria-label={`Overall Data Quality ${score}% - ${rating}`}
        >
          <svg viewBox="0 0 120 120" className="quality-ring-svg">
            <circle cx="60" cy="60" r="50" className="quality-ring-track" />
            <circle cx="60" cy="60" r="50" className="quality-ring-fill" />
          </svg>
          <div className="quality-ring-center">
            <strong className="quality-score-value">{score}%</strong>
          </div>
        </div>

        <span className="quality-rating-badge">
          <BsShieldCheck aria-hidden="true" />
          <span>{rating}</span>
        </span>

        <p className="quality-score-desc">{description}</p>
      </div>
    </Card>
  );
}

export default DataQualityCard;
