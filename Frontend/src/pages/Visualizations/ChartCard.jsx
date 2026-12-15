import Card from '../../components/common/Card/Card';
import './ChartCard.css';

function ChartCard({
  title,
  subtitle,
  badge,
  tall = false,
  footer,
  children,
  className = ''
}) {
  const classes = ['viz-chart-card', className].filter(Boolean).join(' ');

  return (
    <Card className={classes}>
      <div className="viz-chart-card-header">
        <div>
          <h3 className="viz-chart-card-title">{title}</h3>
          {subtitle && <p className="viz-chart-card-subtitle">{subtitle}</p>}
        </div>
        {badge && <span className="viz-chart-card-badge">{badge}</span>}
      </div>

      <div className={`viz-chart-container ${tall ? 'viz-chart-tall' : ''}`}>
        {children}
      </div>

      {footer && <div className="viz-chart-card-footer">{footer}</div>}
    </Card>
  );
}

export default ChartCard;
