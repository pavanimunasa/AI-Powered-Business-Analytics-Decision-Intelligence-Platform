import { BsCheckCircleFill } from 'react-icons/bs';
import './SummaryCard.css';

function SummaryCard() {
  return (
    <section className="viz-summary-card" aria-label="Visualization executive summary">
      <div className="viz-summary-badge">
        <BsCheckCircleFill aria-hidden="true" />
        <span>Executive Visualization Summary</span>
      </div>
      <h3 className="viz-summary-title">
        Strong Revenue Trajectory Across Core Business Segments
      </h3>
      <p className="viz-summary-text">
        The dashboard indicates positive business growth with increasing
        monthly revenue and customer engagement.
      </p>
      <div className="viz-summary-highlights">
        <div className="viz-summary-pill">
          <span className="viz-summary-pill-label">Top Category</span>
          <strong>Electronics (₹4.2M)</strong>
        </div>
        <div className="viz-summary-pill">
          <span className="viz-summary-pill-label">Leading Region</span>
          <strong>North (₹3.45M)</strong>
        </div>
        <div className="viz-summary-pill">
          <span className="viz-summary-pill-label">Peak Growth Month</span>
          <strong>December (+27%)</strong>
        </div>
      </div>
    </section>
  );
}

export default SummaryCard;
