import { useNavigate } from 'react-router-dom';
import { BsDownload, BsEye, BsFileEarmarkSpreadsheet } from 'react-icons/bs';
import Card from '../common/Card/Card';
import Button from '../common/Button/Button';
import { RECENT_UPLOADS_DATA } from './dashboardData';
import './RecentUploads.css';

function RecentUploads() {
  const navigate = useNavigate();

  return (
    <Card
      title="Recent Uploads"
      subtitle="Latest datasets imported into your analytics workspace"
      className="recent-uploads-card"
    >
      <div className="recent-uploads-table-wrap">
        <table className="recent-uploads-table">
          <thead>
            <tr>
              <th>Dataset Name</th>
              <th>Upload Date</th>
              <th>Rows</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_UPLOADS_DATA.map((dataset) => (
              <tr key={dataset.name}>
                <td>
                  <div className="recent-upload-name">
                    <span className="recent-upload-icon" aria-hidden="true">
                      <BsFileEarmarkSpreadsheet />
                    </span>
                    <span>{dataset.name}</span>
                  </div>
                </td>
                <td className="recent-upload-muted">{dataset.date}</td>
                <td className="recent-upload-muted">{dataset.rows}</td>
                <td>
                  <span
                    className={`recent-upload-status recent-upload-status-${dataset.status.toLowerCase()}`}
                  >
                    {dataset.status}
                  </span>
                </td>
                <td>
                  <div className="recent-upload-actions">
                    <Button
                      variant="outline"
                      className="recent-upload-btn"
                      onClick={() => navigate('/summary')}
                    >
                      <BsEye aria-hidden="true" />
                      <span>View</span>
                    </Button>
                    <Button
                      variant="ghost"
                      className="recent-upload-btn"
                      onClick={() => navigate('/reports')}
                    >
                      <BsDownload aria-hidden="true" />
                      <span>Download</span>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default RecentUploads;
