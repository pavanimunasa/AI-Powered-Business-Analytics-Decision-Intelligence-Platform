import { useState } from 'react';
import {
  BsCloudArrowUp,
  BsEnvelope,
  BsGear,
  BsHddStack,
  BsPalette,
  BsShieldLock,
  BsTools,
} from 'react-icons/bs';
import { AdminButton, PageHeader, PanelCard, ToggleField } from '../../components/common/AdminUI';
import '../adminPages.css';

function Settings() {
  const [settings, setSettings] = useState({
    maintenance: false,
    emailDigest: true,
    securityAlerts: true,
    weeklySummary: false,
    automaticBackups: true,
  });
  const [saved, setSaved] = useState(false);

  const toggleSetting = (key) => (event) => {
    setSettings((current) => ({ ...current, [key]: event.target.checked }));
    setSaved(false);
  };

  return (
    <div className="admin-page">
      <PageHeader eyebrow="Console configuration" title="Settings" description="Manage platform preferences, operational controls, and service configuration." actions={<AdminButton variant="primary" onClick={() => setSaved(true)}>Save settings</AdminButton>} />
      {saved && <p className="admin-save-feedback" role="status">Settings saved locally for this demo session.</p>}

      <div className="admin-settings-grid">
        <PanelCard title={<><BsGear aria-hidden="true" /> General settings</>} description="Basic platform configuration">
          <div className="admin-settings-fields">
            <label>Platform name<input defaultValue="InsightIQ AI" /></label>
            <label>Default language<select defaultValue="English (US)"><option>English (US)</option><option>English (UK)</option><option>French</option><option>Spanish</option></select></label>
            <label>Default time zone<select defaultValue="UTC−05:00 Eastern Time"><option>UTC−05:00 Eastern Time</option><option>UTC UTC</option><option>UTC+05:30 India Standard Time</option></select></label>
          </div>
        </PanelCard>

        <PanelCard title={<><BsShieldLock aria-hidden="true" /> Security</>} description="Security notifications for the admin console">
          <ToggleField label="Security alerts" description="Notify admins about unusual sign-in activity." checked={settings.securityAlerts} onChange={toggleSetting('securityAlerts')} />
          <ToggleField label="Maintenance mode" description="Show a maintenance notice in the client portal." checked={settings.maintenance} onChange={toggleSetting('maintenance')} />
        </PanelCard>

        <PanelCard title={<><BsEnvelope aria-hidden="true" /> Email settings</>} description="Configure platform summary messages">
          <ToggleField label="Daily admin digest" description="Receive a daily summary of key platform events." checked={settings.emailDigest} onChange={toggleSetting('emailDigest')} />
          <ToggleField label="Weekly analytics summary" description="Include user, revenue, and usage trends." checked={settings.weeklySummary} onChange={toggleSetting('weeklySummary')} />
        </PanelCard>

        <PanelCard title={<><BsCloudArrowUp aria-hidden="true" /> Backup & recovery</>} description="Protect platform configuration and metadata">
          <ToggleField label="Automatic backups" description="Schedule encrypted daily configuration backups." checked={settings.automaticBackups} onChange={toggleSetting('automaticBackups')} />
          <div className="admin-backup-status"><span>Last backup</span><strong>Today at 02:00 UTC</strong><AdminButton icon={BsCloudArrowUp}>Create backup</AdminButton></div>
        </PanelCard>

        <PanelCard title={<><BsHddStack aria-hidden="true" /> Storage</>} description="Current platform storage allocation">
          <div className="admin-storage-meter"><div><strong>6.8 TB used</strong><span>68% of 10 TB</span></div><progress value="68" max="100">68%</progress><small>3.2 TB remaining across all workspaces</small></div>
          <AdminButton>Review storage policy</AdminButton>
        </PanelCard>

        <PanelCard title={<><BsPalette aria-hidden="true" /> Branding</>} description="Branding defaults for generated reports">
          <div className="admin-settings-fields">
            <label>Organization name<input defaultValue="InsightIQ AI" /></label>
            <label>Report footer text<input defaultValue="Generated with InsightIQ AI" /></label>
          </div>
          <AdminButton>Preview branding</AdminButton>
        </PanelCard>

        <PanelCard title={<><BsTools aria-hidden="true" /> API configuration</>} description="Integration settings for future services">
          <div className="admin-coming-soon"><span>Coming soon</span><p>Spring Boot API, Python ML service, and Gemini configuration will be managed here after backend integration.</p></div>
          <div className="admin-settings-fields admin-settings-fields-disabled">
            <label>API base URL<input disabled placeholder="https://api.example.com" /></label>
            <label>Environment<select disabled><option>Not configured</option></select></label>
          </div>
        </PanelCard>
      </div>
    </div>
  );
}

export default Settings;
