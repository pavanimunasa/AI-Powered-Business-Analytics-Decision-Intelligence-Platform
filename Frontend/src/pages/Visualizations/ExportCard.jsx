import './ExportCard.css';

function ExportCard({ title, description, icon: Icon }) {
  return (
    <button type="button" className="viz-export-card">
      <span className="viz-export-icon" aria-hidden="true">
        {Icon && <Icon />}
      </span>
      <span className="viz-export-title">{title}</span>
      <span className="viz-export-desc">{description}</span>
    </button>
  );
}

export default ExportCard;
