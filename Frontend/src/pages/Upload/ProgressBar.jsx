import { BsCheckCircleFill, BsClock } from 'react-icons/bs';
import Card from '../../components/common/Card/Card';
import './ProgressBar.css';

function ProgressBar({
  progress = 80,
  status = 'Processing...',
  fileName = 'sales_data_2026.csv'
}) {
  const clampedStep =
    progress >= 100
      ? 100
      : progress >= 80
        ? 80
        : progress >= 45
          ? 45
          : progress > 0
            ? 25
            : 0;

  const isCompleted = clampedStep === 100 || status === 'Completed';

  return (
    <Card className="upload-progress-card">
      <div className="upload-progress-header">
        <div className="upload-progress-title-group">
          <span
            className={`upload-progress-icon ${
              isCompleted ? 'upload-progress-icon-done' : ''
            }`}
            aria-hidden="true"
          >
            {isCompleted ? <BsCheckCircleFill /> : <BsClock />}
          </span>
          <div>
            <p className="upload-progress-heading">
              {isCompleted ? 'Completed' : 'Uploading...'}
            </p>
            <span className="upload-progress-file">{fileName}</span>
          </div>
        </div>

        <div className="upload-progress-meta">
          <span
            className={`upload-progress-status ${
              isCompleted ? 'upload-progress-status-done' : ''
            }`}
          >
            {status}
          </span>
          <strong className="upload-progress-percent">{clampedStep}%</strong>
        </div>
      </div>

      <div
        className="upload-progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clampedStep}
        aria-label="Dataset upload progress"
      >
        <div
          className={`upload-progress-fill upload-progress-fill-${clampedStep} ${
            !isCompleted && clampedStep > 0 ? 'upload-progress-fill-active' : ''
          }`}
        />
      </div>
    </Card>
  );
}

export default ProgressBar;
