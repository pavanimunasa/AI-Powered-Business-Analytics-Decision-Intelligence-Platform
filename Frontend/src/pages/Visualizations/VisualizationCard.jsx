import './VisualizationCard.css';

function VisualizationCard({ name, description, icon: Icon, active = false, onSelect }) {
  return (
    <button
      type="button"
      className={`viz-gallery-card ${active ? 'viz-gallery-card-active' : ''}`}
      onClick={onSelect}
      aria-pressed={active}
    >
      <span className="viz-gallery-icon" aria-hidden="true">
        {Icon && <Icon />}
      </span>
      <strong className="viz-gallery-name">{name}</strong>
      <span className="viz-gallery-desc">{description}</span>
    </button>
  );
}

export default VisualizationCard;
