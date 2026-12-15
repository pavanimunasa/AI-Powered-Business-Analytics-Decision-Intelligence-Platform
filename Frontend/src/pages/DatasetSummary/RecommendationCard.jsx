import { BsArrowRight } from 'react-icons/bs';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './RecommendationCard.css';

function RecommendationCard({
  title,
  description,
  buttonText,
  icon: Icon,
  onNavigate
}) {
  return (
    <Card className="recommendation-card">
      <div className="recommendation-top">
        {Icon && (
          <span className="recommendation-icon" aria-hidden="true">
            <Icon />
          </span>
        )}
        <h3 className="recommendation-title">{title}</h3>
      </div>

      <p className="recommendation-desc">{description}</p>

      <div className="recommendation-footer">
        <Button
          variant="outline"
          className="recommendation-btn"
          onClick={onNavigate}
        >
          <span>{buttonText}</span>
          <BsArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Card>
  );
}

export default RecommendationCard;
