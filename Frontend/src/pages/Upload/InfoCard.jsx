import Card from '../../components/common/Card/Card';
import './InfoCard.css';

function InfoCard({ title, subtitle, icon: Icon, children, className = '' }) {
  const classes = ['upload-info-card', className].filter(Boolean).join(' ');

  return (
    <Card className={classes}>
      <div className="upload-info-header">
        {Icon && (
          <span className="upload-info-icon" aria-hidden="true">
            <Icon />
          </span>
        )}
        <div className="upload-info-heading-group">
          <h3 className="upload-info-title">{title}</h3>
          {subtitle && <p className="upload-info-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="upload-info-body">{children}</div>
    </Card>
  );
}

export default InfoCard;
