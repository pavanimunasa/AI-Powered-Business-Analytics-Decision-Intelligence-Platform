import {
  BsCloudUpload,
  BsEye,
  BsFileEarmarkSpreadsheet,
  BsFolder2Open,
  BsTrash
} from 'react-icons/bs';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './FileCard.css';

function FileCard({
  file,
  statusLabel,
  isUploading = false,
  onBrowse,
  onRemove,
  onPreview,
  onUpload
}) {
  if (!file) {
    return (
      <Card className="file-empty-card">
        <div className="file-empty-state">
          <div className="file-empty-illustration" aria-hidden="true">
            <span className="file-empty-icon-primary">
              <BsFolder2Open />
            </span>
            <span className="file-empty-icon-badge">
              <BsFileEarmarkSpreadsheet />
            </span>
          </div>
          <h3 className="file-empty-title">No Dataset Selected</h3>
          <p className="file-empty-desc">
            Choose a CSV or Excel file to begin your analytics journey.
          </p>
          <Button
            text="Browse Files"
            variant="primary"
            onClick={onBrowse}
          />
        </div>
      </Card>
    );
  }

  const resolvedStatus = statusLabel || file.status;

  return (
    <Card className="file-selected-card">
      <div className="file-selected-row">
        <div className="file-selected-info">
          <span className="file-selected-icon" aria-hidden="true">
            <BsFileEarmarkSpreadsheet />
          </span>
          <div className="file-selected-meta">
            <h3 className="file-selected-name">{file.name}</h3>
            <div className="file-selected-tags">
              <span className="file-tag">Size: {file.size}</span>
              <span className="file-tag">File Type: {file.fileType}</span>
              <span
                className={`file-status-pill ${
                  resolvedStatus === 'Completed'
                    ? 'file-status-pill-success'
                    : 'file-status-pill-primary'
                }`}
              >
                {resolvedStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="file-selected-actions">
          <Button
            variant="outline"
            className="file-action-btn"
            onClick={onRemove}
            disabled={isUploading}
          >
            <BsTrash aria-hidden="true" />
            <span>Remove</span>
          </Button>
          <Button
            variant="outline"
            className="file-action-btn"
            onClick={onPreview}
          >
            <BsEye aria-hidden="true" />
            <span>Preview</span>
          </Button>
          <Button
            variant="primary"
            className="file-action-btn"
            onClick={onUpload}
            disabled={isUploading}
          >
            <BsCloudUpload aria-hidden="true" />
            <span>Upload</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default FileCard;
