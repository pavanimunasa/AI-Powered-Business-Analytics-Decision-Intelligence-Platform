import { useNavigate } from 'react-router-dom';
import { BsCloudUpload, BsFileEarmarkBarGraph } from 'react-icons/bs';
import Button from '../common/Button/Button';
import './WelcomeCard.css';

function WelcomeCard() {
  const navigate = useNavigate();

  return (
    <section className="welcome-card" aria-label="Welcome banner">
      <div className="welcome-card-content">
        <span className="welcome-card-badge">AI Analytics Overview</span>
        <h2 className="welcome-card-title">Welcome Back 👋</h2>
        <p className="welcome-card-desc">
          Continue exploring your datasets and uncover meaningful insights with
          AI-powered analytics.
        </p>
      </div>

      <div className="welcome-card-actions">
        <Button
          variant="outline"
          className="welcome-btn-primary"
          onClick={() => navigate('/upload')}
        >
          <BsCloudUpload aria-hidden="true" />
          <span>Upload Dataset</span>
        </Button>
        <Button
          variant="ghost"
          className="welcome-btn-secondary"
          onClick={() => navigate('/reports')}
        >
          <BsFileEarmarkBarGraph aria-hidden="true" />
          <span>View Reports</span>
        </Button>
      </div>
    </section>
  );
}

export default WelcomeCard;
