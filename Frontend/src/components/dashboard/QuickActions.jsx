import { useNavigate } from 'react-router-dom';
import { BsArrowRight } from 'react-icons/bs';
import Button from '../common/Button/Button';
import Card from '../common/Card/Card';
import { QUICK_ACTIONS_DATA } from './dashboardData';
import './QuickActions.css';

function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="quick-actions-section" aria-label="Quick actions">
      <div className="dash-section-heading">
        <h2 className="dash-section-title">Quick Actions</h2>
        <span className="dash-section-subtitle">
          Jump straight into your core analytics workflows
        </span>
      </div>

      <div className="quick-actions-grid">
        {QUICK_ACTIONS_DATA.map((action) => {
          const Icon = action.icon;
          return (
            <Card key={action.title} className="quick-action-card">
              <div className="quick-action-header">
                <span className="quick-action-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="quick-action-title">{action.title}</h3>
              </div>
              <p className="quick-action-desc">{action.description}</p>
              <div className="quick-action-footer">
                <Button
                  variant="outline"
                  className="quick-action-btn"
                  onClick={() => navigate(action.to)}
                >
                  <span>{action.buttonText}</span>
                  <BsArrowRight aria-hidden="true" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;
