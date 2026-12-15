import Card from '../../components/common/Card/Card';
import './SummaryCard.css';

function SummaryCard({ items }) {
  return (
    <Card
      title="Dataset Information"
      subtitle="Metadata and structural profile of the active dataset"
      className="summary-info-card"
    >
      <div className="summary-meta-grid">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="summary-meta-item">
              <div className="summary-meta-top">
                <span className="summary-meta-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="summary-meta-label">{item.label}</span>
              </div>
              {item.isBadge ? (
                <span className="summary-meta-badge">{item.value}</span>
              ) : (
                <strong className="summary-meta-value">{item.value}</strong>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default SummaryCard;
