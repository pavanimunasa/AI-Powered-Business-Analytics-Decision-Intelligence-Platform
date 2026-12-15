import { useEffect, useRef, useState } from 'react';
import {
  BsCheckCircleFill,
  BsDownload,
  BsEye,
  BsFileEarmarkSpreadsheet,
  BsFolder2Open,
  BsInfoCircle,
  BsLightbulb,
  BsTrash
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import Modal from '../../components/common/Modal/Modal';
import UploadCard from './UploadCard';
import FileCard from './FileCard';
import ProgressBar from './ProgressBar';
import InfoCard from './InfoCard';
import TimelineItem from './TimelineItem';
import {
  DATASET_INFO_ITEMS,
  DUMMY_PREVIEW_ROWS,
  DUMMY_SELECTED_FILE,
  QUICK_TIPS_DATA,
  RECENTLY_UPLOADED_DATASETS,
  SUPPORTED_DATASET_EXAMPLES,
  UPLOAD_ACTIVITY_TIMELINE,
  UPLOAD_GUIDELINES_ITEMS
} from './uploadData';
import './Upload.css';

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadState, setUploadState] = useState({
    active: false,
    progress: 0,
    status: 'Ready to Upload'
  });
  const [previewOpen, setPreviewOpen] = useState(false);
  const timersRef = useRef([]);

  const clearSimulationTimers = () => {
    timersRef.current.forEach((timerId) => clearTimeout(timerId));
    timersRef.current = [];
  };

  useEffect(() => () => clearSimulationTimers(), []);

  const handleSelectDummyFile = () => {
    clearSimulationTimers();
    setSelectedFile(DUMMY_SELECTED_FILE);
    setUploadState({
      active: false,
      progress: 0,
      status: 'Ready to Upload'
    });
  };

  const handleRemoveOrCancel = () => {
    clearSimulationTimers();
    setSelectedFile(null);
    setUploadState({
      active: false,
      progress: 0,
      status: 'Ready to Upload'
    });
  };

  const handleSimulateUpload = () => {
    if (!selectedFile) return;
    clearSimulationTimers();

    setUploadState({
      active: true,
      progress: 25,
      status: 'Uploading...'
    });

    const t1 = setTimeout(() => {
      setUploadState({
        active: true,
        progress: 80,
        status: 'Processing...'
      });
    }, 600);

    const t2 = setTimeout(() => {
      setUploadState({
        active: true,
        progress: 100,
        status: 'Completed'
      });
    }, 1500);

    timersRef.current = [t1, t2];
  };

  const isUploading =
    uploadState.active && uploadState.progress < 100;

  return (
    <div className="upload-page">
      <DashboardHeader />

      {/* 1. Page Header */}
      <section className="upload-page-header" aria-label="Upload dataset header">
        <div className="upload-page-header-text">
          <h2 className="upload-page-title">Upload Dataset</h2>
          <p className="upload-page-subtitle">
            Upload your CSV or Excel files to begin AI-powered data analysis.
          </p>
        </div>
        <div className="upload-page-header-actions">
          <Button
            variant="primary"
            onClick={handleSelectDummyFile}
            disabled={isUploading}
          >
            <BsFolder2Open aria-hidden="true" />
            <span>Browse Files</span>
          </Button>
          <Button
            variant="outline"
            onClick={handleSelectDummyFile}
            disabled={isUploading}
          >
            <BsFileEarmarkSpreadsheet aria-hidden="true" />
            <span>Sample Dataset</span>
          </Button>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="upload-main-grid">
        <div className="upload-primary-column">
          {/* 2. Upload Area */}
          <UploadCard
            onChooseFile={handleSelectDummyFile}
            onCancel={handleRemoveOrCancel}
            onUpload={handleSimulateUpload}
            hasFile={Boolean(selectedFile)}
            isUploading={isUploading}
          />

          {/* 3. Simulated File Selection OR 11. Empty State */}
          <FileCard
            file={selectedFile}
            statusLabel={uploadState.status}
            isUploading={isUploading}
            onBrowse={handleSelectDummyFile}
            onRemove={handleRemoveOrCancel}
            onPreview={() => setPreviewOpen(true)}
            onUpload={handleSimulateUpload}
          />

          {/* 4. Upload Progress */}
          {uploadState.active && (
            <ProgressBar
              progress={uploadState.progress}
              status={uploadState.status}
              fileName={selectedFile ? selectedFile.name : DUMMY_SELECTED_FILE.name}
            />
          )}

          {/* 5. Dataset Information Card & 6. Upload Guidelines */}
          <div className="upload-info-grid">
            <InfoCard
              title="Dataset Information"
              subtitle="Sample file diagnostics preview"
              icon={BsInfoCircle}
            >
              <dl className="dataset-info-list">
                {DATASET_INFO_ITEMS.map((item) => (
                  <div key={item.label} className="dataset-info-row">
                    <dt className="dataset-info-label">{item.label}</dt>
                    <dd className="dataset-info-value">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </InfoCard>

            <InfoCard
              title="Upload Guidelines"
              subtitle="Best practices before uploading"
              icon={BsCheckCircleFill}
            >
              <ul className="upload-guidelines-list">
                {UPLOAD_GUIDELINES_ITEMS.map((guideline) => (
                  <li key={guideline} className="upload-guideline-item">
                    <BsCheckCircleFill
                      className="upload-guideline-icon"
                      aria-hidden="true"
                    />
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>

          {/* 7. Supported Dataset Examples */}
          <section className="upload-section" aria-label="Supported dataset examples">
            <div className="upload-section-heading">
              <h3 className="upload-section-title">Supported Dataset Examples</h3>
              <p className="upload-section-subtitle">
                Explore common business domains ready for automated analysis
              </p>
            </div>

            <div className="upload-examples-grid">
              {SUPPORTED_DATASET_EXAMPLES.map((example) => {
                const Icon = example.icon;
                return (
                  <Card key={example.title} className="upload-example-card">
                    <div className="upload-example-top">
                      <span className="upload-example-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <h4 className="upload-example-title">{example.title}</h4>
                    </div>
                    <p className="upload-example-desc">{example.description}</p>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* 8. Recently Uploaded Datasets */}
          <Card
            title="Recently Uploaded Datasets"
            subtitle="Previously processed CSV and Excel files"
            className="upload-recent-card"
          >
            <div className="upload-table-wrap">
              <table className="upload-recent-table">
                <thead>
                  <tr>
                    <th>Dataset</th>
                    <th>Uploaded Date</th>
                    <th>Rows</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {RECENTLY_UPLOADED_DATASETS.map((dataset) => (
                    <tr key={dataset.name}>
                      <td>
                        <div className="upload-table-name">
                          <span className="upload-table-icon" aria-hidden="true">
                            <BsFileEarmarkSpreadsheet />
                          </span>
                          <span>{dataset.name}</span>
                        </div>
                      </td>
                      <td className="upload-table-muted">{dataset.date}</td>
                      <td className="upload-table-muted">{dataset.rows}</td>
                      <td>
                        <span
                          className={`upload-table-status upload-table-status-${dataset.status.toLowerCase()}`}
                        >
                          {dataset.status}
                        </span>
                      </td>
                      <td>
                        <div className="upload-table-actions">
                          <button
                            type="button"
                            className="upload-icon-action-btn"
                            aria-label={`View ${dataset.name}`}
                          >
                            <BsEye aria-hidden="true" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            className="upload-icon-action-btn"
                            aria-label={`Download ${dataset.name}`}
                          >
                            <BsDownload aria-hidden="true" />
                            <span>Download</span>
                          </button>
                          <button
                            type="button"
                            className="upload-icon-action-btn upload-icon-action-danger"
                            aria-label={`Delete ${dataset.name}`}
                          >
                            <BsTrash aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* 9. Quick Tips Section */}
          <section className="upload-section" aria-label="Quick tips">
            <div className="upload-section-heading">
              <h3 className="upload-section-title">Quick Tips</h3>
              <p className="upload-section-subtitle">
                Simple ways to improve schema detection and AI accuracy
              </p>
            </div>

            <div className="upload-tips-grid">
              {QUICK_TIPS_DATA.map((tip) => (
                <Card key={tip} className="upload-tip-card">
                  <div className="upload-tip-content">
                    <span className="upload-tip-icon" aria-hidden="true">
                      <BsLightbulb />
                    </span>
                    <p className="upload-tip-text">{tip}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* 10. Upload Activity Timeline */}
        <aside className="upload-side-column" aria-label="Upload activity">
          <Card
            title="Recent Upload Activity"
            subtitle="Live pipeline milestones"
            className="upload-activity-card"
          >
            <ul className="upload-timeline">
              {UPLOAD_ACTIVITY_TIMELINE.map((item) => (
                <TimelineItem
                  key={item.id}
                  icon={item.icon}
                  description={item.description}
                  timestamp={item.timestamp}
                />
              ))}
            </ul>
          </Card>
        </aside>
      </div>

      {/* Dummy Dataset Preview Modal */}
      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={`Dataset Preview — ${selectedFile ? selectedFile.name : DUMMY_SELECTED_FILE.name}`}
        className="upload-preview-modal"
        footer={
          <Button
            text="Close Preview"
            variant="outline"
            onClick={() => setPreviewOpen(false)}
          />
        }
      >
        <div className="upload-table-wrap">
          <table className="upload-recent-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Region</th>
                <th>Category</th>
                <th>Revenue</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_PREVIEW_ROWS.map((row) => (
                <tr key={row.orderId}>
                  <td>{row.orderId}</td>
                  <td>{row.region}</td>
                  <td>{row.category}</td>
                  <td>{row.revenue}</td>
                  <td className="upload-table-muted">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
}

export default Upload;
