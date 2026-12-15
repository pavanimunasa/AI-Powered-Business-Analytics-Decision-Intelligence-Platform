import './TimelineItem.css';

function TimelineItem({ icon: Icon, description, timestamp }) {
  return (
    <li className="upload-timeline-item">
      <span className="upload-timeline-icon" aria-hidden="true">
        {Icon && <Icon />}
      </span>
      <div className="upload-timeline-content">
        <p className="upload-timeline-desc">{description}</p>
        <span className="upload-timeline-time">{timestamp}</span>
      </div>
    </li>
  );
}

export default TimelineItem;
