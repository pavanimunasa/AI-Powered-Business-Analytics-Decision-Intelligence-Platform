import { useState } from 'react';
import {
  BsArrowRight,
  BsBell,
  BsBook,
  BsBuilding,
  BsCalendar3,
  BsCalendarCheck,
  BsCheckCircleFill,
  BsClockHistory,
  BsCloud,
  BsCodeSlash,
  BsDatabase,
  BsDisplay,
  BsDownload,
  BsEnvelope,
  BsEye,
  BsFileEarmarkText,
  BsGear,
  BsGlobe,
  BsLaptop,
  BsLightbulb,
  BsLock,
  BsMoonStars,
  BsPerson,
  BsPersonBadge,
  BsPhone,
  BsQuestionCircle,
  BsRobot,
  BsShieldCheck,
  BsShieldLock,
  BsStars,
  BsSun,
  BsTelephone,
  BsTrash,
  BsWallet2,
  BsPeople,
  BsChatDots,
  BsPalette,
  BsInfoCircle,
  BsGraphUpArrow,
  BsArrowClockwise
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './Settings.css';

const INITIAL_PROFILE = {
  name: 'Alex Morgan',
  email: 'alex.morgan@northstar.io',
  role: 'Business Analyst',
  company: 'Northstar Analytics',
  country: 'United States',
  phone: '+1 (415) 555-0184',
  memberSince: 'March 2023'
};

const INITIAL_NOTIFICATIONS = {
  email: true,
  push: true,
  sms: false,
  weeklyReports: true,
  predictionAlerts: true,
  aiInsights: true,
  marketing: false
};

const INITIAL_PREFERENCES = {
  language: 'English (US)',
  timeZone: 'Pacific Time (UTC−08:00)',
  currency: 'USD — US Dollar',
  dateFormat: 'MM/DD/YYYY',
  numberFormat: '1,234.56',
  autoSave: true
};

const INITIAL_SECURITY = {
  twoFactor: true,
  loginAlerts: true,
  passwordVisibility: false,
  sessionTimeout: '30 minutes'
};

const THEMES = [
  { label: 'Light Theme', detail: 'Clean and bright', icon: BsSun, value: 'light' },
  { label: 'Dark Theme', detail: 'Easy on the eyes', icon: BsMoonStars, value: 'dark' },
  { label: 'System Theme', detail: 'Match your device', icon: BsDisplay, value: 'system' }
];

const ACCENT_COLORS = [
  { name: 'Indigo', value: 'indigo' },
  { name: 'Violet', value: 'violet' },
  { name: 'Blue', value: 'blue' },
  { name: 'Teal', value: 'teal' },
  { name: 'Rose', value: 'rose' },
  { name: 'Amber', value: 'amber' }
];

const NOTIFICATION_OPTIONS = [
  { id: 'email', title: 'Email Notifications', description: 'Product updates and important account notices', icon: BsEnvelope },
  { id: 'push', title: 'Push Notifications', description: 'Real-time alerts in your browser', icon: BsBell },
  { id: 'sms', title: 'SMS Notifications', description: 'Critical account updates by text message', icon: BsTelephone },
  { id: 'weeklyReports', title: 'Weekly Reports', description: 'A weekly summary of your analytics activity', icon: BsCalendarCheck },
  { id: 'predictionAlerts', title: 'Prediction Alerts', description: 'Updates when forecasts are ready to review', icon: BsGraphUpArrow },
  { id: 'aiInsights', title: 'AI Insight Notifications', description: 'New trends and insights from your datasets', icon: BsStars },
  { id: 'marketing', title: 'Marketing Emails', description: 'Tips, product news and occasional offers', icon: BsPeople }
];

const PREFERENCE_FIELDS = [
  {
    id: 'language',
    label: 'Language',
    description: 'Display language for the application',
    icon: BsGlobe,
    options: ['English (US)', 'English (UK)', 'French', 'Spanish', 'German']
  },
  {
    id: 'timeZone',
    label: 'Time Zone',
    description: 'Used for dates and scheduled reports',
    icon: BsClockHistory,
    options: ['Pacific Time (UTC−08:00)', 'Eastern Time (UTC−05:00)', 'UTC', 'Central European Time (UTC+01:00)', 'India Standard Time (UTC+05:30)']
  },
  {
    id: 'currency',
    label: 'Currency',
    description: 'Default currency for analytics displays',
    icon: BsWallet2,
    options: ['USD — US Dollar', 'INR — Indian Rupee', 'EUR — Euro', 'GBP — British Pound', 'CAD — Canadian Dollar']
  },
  {
    id: 'dateFormat',
    label: 'Date Format',
    description: 'How dates appear across reports',
    icon: BsCalendar3,
    options: ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']
  },
  {
    id: 'numberFormat',
    label: 'Number Format',
    description: 'Decimal and thousands separators',
    icon: BsGraphUpArrow,
    options: ['1,234.56', '1.234,56', '1 234,56']
  }
];

const INTEGRATIONS = [
  { title: 'Spring Boot API', description: 'Business services and application data', icon: BsCodeSlash, tone: 'violet' },
  { title: 'Python ML API', description: 'Forecasting and model inference services', icon: BsRobot, tone: 'blue' },
  { title: 'Gemini AI API', description: 'Generative insights and AI assistance', icon: BsStars, tone: 'amber' },
  { title: 'Database Connection', description: 'Secure application data storage', icon: BsDatabase, tone: 'green' }
];

const STORAGE_ITEMS = [
  { label: 'Datasets', amount: '24', width: 'settings-storage-datasets', tone: 'violet' },
  { label: 'Reports', amount: '156', width: 'settings-storage-reports', tone: 'blue' },
  { label: 'Charts', amount: '78', width: 'settings-storage-charts', tone: 'green' }
];

const DEVICES = [
  { device: 'MacBook Pro 16″', type: 'Desktop', os: 'macOS 15.1', browser: 'Chrome 131', location: 'San Francisco, US', status: 'Current device', active: 'Now', icon: BsDisplay, current: true },
  { device: 'ThinkPad X1 Carbon', type: 'Laptop', os: 'Windows 11', browser: 'Edge 130', location: 'New York, US', status: 'Active', active: '2 hours ago', icon: BsLaptop },
  { device: 'iPad Air', type: 'Tablet', os: 'iPadOS 18', browser: 'Safari', location: 'San Francisco, US', status: 'Active', active: 'Yesterday', icon: BsDisplay },
  { device: 'iPhone 16', type: 'Mobile', os: 'iOS 18.1', browser: 'Safari', location: 'San Francisco, US', status: 'Signed out', active: 'Dec 10, 2026', icon: BsPhone }
];

const RECENT_ACTIVITY = [
  { title: 'Logged In', detail: 'New session from San Francisco, US', time: 'Today · 9:42 AM', icon: BsPerson, tone: 'violet' },
  { title: 'Dataset Uploaded', detail: 'Retail Sales 2024.csv · 10,452 records', time: 'Today · 9:18 AM', icon: BsDatabase, tone: 'blue' },
  { title: 'Report Generated', detail: 'Business Performance Report', time: 'Yesterday · 4:32 PM', icon: BsFileEarmarkText, tone: 'green' },
  { title: 'Prediction Completed', detail: 'Q4 Revenue Forecast · 96% confidence', time: 'Yesterday · 2:08 PM', icon: BsGraphUpArrow, tone: 'amber' },
  { title: 'Settings Updated', detail: 'Notification preferences changed', time: 'Dec 11, 2026 · 11:24 AM', icon: BsGear, tone: 'pink' }
];

const HELP_OPTIONS = [
  { title: 'Documentation', description: 'Guides to help you get started', icon: BsBook, tone: 'violet' },
  { title: 'FAQs', description: 'Quick answers to common questions', icon: BsQuestionCircle, tone: 'blue' },
  { title: 'Contact Support', description: 'Get help from our support team', icon: BsChatDots, tone: 'green' },
  { title: 'Community', description: 'Connect with other data teams', icon: BsPeople, tone: 'pink' },
  { title: 'Feedback', description: 'Help us improve InsightIQ AI', icon: BsLightbulb, tone: 'amber' },
  { title: 'About InsightIQ AI', description: 'Learn more about the platform', icon: BsInfoCircle, tone: 'cyan' }
];

const APPLICATION_INFO = [
  { label: 'Application Version', value: '1.0.0', icon: BsStars },
  { label: 'Frontend', value: 'React', icon: BsCodeSlash },
  { label: 'Backend', value: 'Spring Boot · Coming Soon', icon: BsCloud, upcoming: true },
  { label: 'Machine Learning', value: 'Python FastAPI · Coming Soon', icon: BsRobot, upcoming: true },
  { label: 'Database', value: 'MySQL · Coming Soon', icon: BsDatabase, upcoming: true },
  { label: 'AI', value: 'Google Gemini · Coming Soon', icon: BsStars, upcoming: true }
];

function SectionHeading({ title, description, action }) {
  return (
    <div className="settings-section-heading">
      <div>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function SwitchControl({ label, checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      className={`settings-switch ${checked ? 'settings-switch-on' : ''}`}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function ToggleCard({ item, checked, onChange }) {
  const Icon = item.icon;
  return (
    <article className="settings-toggle-card">
      <span className={`settings-option-icon settings-tone-${item.tone || 'violet'}`} aria-hidden="true"><Icon /></span>
      <div className="settings-toggle-copy">
        <strong>{item.title}</strong>
        <p>{item.description}</p>
      </div>
      <SwitchControl label={item.title} checked={checked} onChange={onChange} />
    </article>
  );
}

function SettingCard({ title, description, icon: Icon, children, className = '' }) {
  return (
    <article className={`settings-setting-card ${className}`}>
      {Icon && <span className="settings-option-icon settings-tone-violet" aria-hidden="true"><Icon /></span>}
      <div className="settings-setting-copy">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <div className="settings-setting-action">{children}</div>
    </article>
  );
}

function ProfileCard({ profile, editing, onEdit, onChange }) {
  const fields = [
    { key: 'name', label: 'Full Name', icon: BsPerson },
    { key: 'email', label: 'Email Address', icon: BsEnvelope },
    { key: 'role', label: 'Role', icon: BsPersonBadge },
    { key: 'company', label: 'Company', icon: BsBuilding },
    { key: 'country', label: 'Country', icon: BsGlobe },
    { key: 'phone', label: 'Phone Number', icon: BsTelephone }
  ];

  return (
    <Card className="settings-profile-card">
      <div className="settings-profile-top">
        <div className="settings-profile-avatar" role="img" aria-label="Profile photo placeholder">
          <span>AM</span>
          <i><BsPerson aria-hidden="true" /></i>
        </div>
        <div className="settings-profile-identity">
          <span className="settings-profile-label">PROFILE PICTURE</span>
          <h3>{profile.name}</h3>
          <p>{profile.role} <i /> {profile.company}</p>
        </div>
        <Button variant="outline" onClick={onEdit}>
          <BsPersonBadge aria-hidden="true" /><span>{editing ? 'Done Editing' : 'Edit Profile'}</span>
        </Button>
      </div>
      <div className="settings-profile-fields">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <label className="settings-profile-field" htmlFor={`profile-${field.key}`} key={field.key}>
              <span>{field.label}</span>
              <div className={editing ? 'settings-profile-input-wrap settings-profile-input-editing' : 'settings-profile-input-wrap'}>
                <Icon aria-hidden="true" />
                <input
                  id={`profile-${field.key}`}
                  value={profile[field.key]}
                  readOnly={!editing}
                  onChange={(event) => onChange(field.key, event.target.value)}
                />
              </div>
            </label>
          );
        })}
        <div className="settings-profile-field">
          <span>Member Since</span>
          <div className="settings-profile-readonly"><BsCalendar3 aria-hidden="true" />{profile.memberSince}</div>
        </div>
      </div>
    </Card>
  );
}

function AppearanceCard({ selectedTheme, onThemeChange, accent, onAccentChange }) {
  return (
    <Card className="settings-appearance-card">
      <div className="settings-setting-block">
        <div className="settings-setting-block-heading">
          <span className="settings-setting-block-icon"><BsPalette aria-hidden="true" /></span>
          <div><strong>Theme</strong><p>Choose how InsightIQ AI appears on this device.</p></div>
        </div>
        <div className="settings-theme-grid">
          {THEMES.map((theme) => {
            const Icon = theme.icon;
            const selected = selectedTheme === theme.value;
            return (
              <button
                type="button"
                className={`settings-theme-option settings-theme-${theme.value} ${selected ? 'settings-theme-selected' : ''}`}
                key={theme.value}
                onClick={() => onThemeChange(theme.value)}
                aria-pressed={selected}
              >
                <span className="settings-theme-preview" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
                <span className="settings-theme-option-copy">
                  <Icon aria-hidden="true" />
                  <span><strong>{theme.label}</strong><small>{theme.detail}</small></span>
                </span>
                <span className="settings-theme-radio" aria-hidden="true">{selected && <i />}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="settings-accent-block">
        <div>
          <strong>Accent Color</strong>
          <p>Personalize buttons and highlights.</p>
        </div>
        <div className="settings-accent-options" role="group" aria-label="Accent color">
          {ACCENT_COLORS.map((color) => (
            <button
              type="button"
              key={color.value}
              className={`settings-accent-swatch settings-accent-${color.value} ${accent === color.value ? 'settings-accent-selected' : ''}`}
              onClick={() => onAccentChange(color.value)}
              aria-label={`${color.name} accent color`}
              aria-pressed={accent === color.value}
            />
          ))}
        </div>
      </div>
      <div className="settings-primary-preview">
        <span><i className={`settings-primary-dot settings-accent-${accent}`} /> Primary color preview</span>
        <div><span className={`settings-preview-button settings-preview-button-${accent}`}>Primary button</span><span className={`settings-preview-badge settings-preview-badge-${accent}`}>Accent</span></div>
      </div>
      <div className="settings-theme-system-row">
        <div><strong>Match system appearance</strong><p>Keep this preference in sync with your device.</p></div>
        <SwitchControl label="Match system appearance" checked={selectedTheme === 'system'} onChange={(checked) => onThemeChange(checked ? 'system' : 'light')} />
      </div>
    </Card>
  );
}

function PreferenceField({ item, value, onChange }) {
  const Icon = item.icon;
  return (
    <label className="settings-preference-field" htmlFor={`preference-${item.id}`}>
      <span className="settings-preference-icon"><Icon aria-hidden="true" /></span>
      <span className="settings-preference-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
      <select id={`preference-${item.id}`} value={value} onChange={(event) => onChange(item.id, event.target.value)}>
        {item.options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function IntegrationCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="settings-integration-card" aria-disabled="true">
      <span className={`settings-integration-icon settings-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <div className="settings-integration-copy">
        <strong>{item.title}</strong>
        <p>{item.description}</p>
      </div>
      <span className="settings-coming-soon">Coming Soon</span>
    </article>
  );
}

function StorageCard() {
  return (
    <Card className="settings-storage-card">
      <div className="settings-storage-heading">
        <span className="settings-storage-icon"><BsDatabase aria-hidden="true" /></span>
        <div><strong>250 <small>MB</small></strong><span>Storage used</span></div>
        <span className="settings-storage-percent">25%</span>
      </div>
      <div
        className="settings-storage-total"
        role="progressbar"
        aria-label="Storage used"
        aria-valuenow="25"
        aria-valuemin="0"
        aria-valuemax="100"
      ><span /></div>
      <div className="settings-storage-stats">
        <div><strong>750 MB</strong><span>Remaining storage</span></div>
        <div><strong>1 GB</strong><span>Total capacity</span></div>
      </div>
      <div className="settings-storage-breakdown">
        {STORAGE_ITEMS.map((item) => (
          <div className="settings-storage-row" key={item.label}>
            <div className="settings-storage-row-top">
              <span><i className={`settings-storage-dot settings-storage-dot-${item.tone}`} />{item.label}</span>
              <strong>{item.amount}</strong>
            </div>
            <div className="settings-storage-row-track"><i className={`settings-storage-fill settings-storage-fill-${item.tone} ${item.width}`} /></div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DeviceTable() {
  return (
    <Card className="settings-device-card">
      <div className="settings-device-table-wrap">
        <table className="settings-device-table">
          <thead>
            <tr>
              <th scope="col">Device</th>
              <th scope="col">Operating System</th>
              <th scope="col">Browser</th>
              <th scope="col">Location</th>
              <th scope="col">Status</th>
              <th scope="col">Last Active</th>
            </tr>
          </thead>
          <tbody>
            {DEVICES.map((device) => {
              const Icon = device.icon;
              return (
                <tr key={device.device}>
                  <td>
                    <span className="settings-device-name">
                      <i><Icon aria-hidden="true" /></i>
                      <span><strong>{device.device}</strong><small>{device.type}</small></span>
                    </span>
                  </td>
                  <td>{device.os}</td>
                  <td>{device.browser}</td>
                  <td>{device.location}</td>
                  <td><span className={`settings-device-status ${device.current ? 'settings-device-status-current' : device.status === 'Active' ? 'settings-device-status-active' : 'settings-device-status-signedout'}`}><i />{device.status}</span></td>
                  <td>{device.active}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function ActivityTimeline() {
  return (
    <Card className="settings-activity-card">
      <ol className="settings-activity-list">
        {RECENT_ACTIVITY.map((activity, index) => {
          const Icon = activity.icon;
          return (
            <li className="settings-activity-item" key={activity.title}>
              <span className={`settings-activity-marker settings-tone-${activity.tone}`}><Icon aria-hidden="true" /></span>
              {index < RECENT_ACTIVITY.length - 1 && <i className="settings-activity-line" aria-hidden="true" />}
              <div className="settings-activity-copy">
                <strong>{activity.title}</strong>
                <p>{activity.detail}</p>
                <time>{activity.time}</time>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

function HelpCard({ item }) {
  const Icon = item.icon;
  return (
    <button type="button" className="settings-help-card">
      <span className={`settings-help-icon settings-tone-${item.tone}`}><Icon aria-hidden="true" /></span>
      <span className="settings-help-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
      <BsArrowRight aria-hidden="true" />
    </button>
  );
}

function DangerCard() {
  return (
    <section className="settings-danger-card" aria-labelledby="settings-danger-title">
      <div className="settings-danger-heading">
        <span className="settings-danger-icon"><BsShieldLock aria-hidden="true" /></span>
        <div><h3 id="settings-danger-title">Danger Zone</h3><p>Irreversible actions that affect your account and workspace.</p></div>
      </div>
      <div className="settings-danger-actions">
        <div><strong>Log out of InsightIQ AI</strong><span>End your current session on this device.</span><Button variant="outline"><BsPerson aria-hidden="true" /><span>Logout</span></Button></div>
        <div><strong>Delete your account</strong><span>Permanently remove your account and profile.</span><Button variant="danger"><BsTrash aria-hidden="true" /><span>Delete Account</span></Button></div>
        <div><strong>Clear all workspace data</strong><span>Remove uploaded datasets, reports and saved charts.</span><Button variant="danger"><BsTrash aria-hidden="true" /><span>Clear All Data</span></Button></div>
      </div>
      <p className="settings-danger-disclaimer"><BsInfoCircle aria-hidden="true" /> These controls are previews only. No account or workspace data is changed.</p>
    </section>
  );
}

function InfoCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="settings-info-card">
      <span className="settings-info-icon"><Icon aria-hidden="true" /></span>
      <span className="settings-info-label">{item.label}</span>
      <strong>{item.value}</strong>
      {item.upcoming && <span className="settings-info-upcoming">Coming Soon</span>}
    </article>
  );
}

function Settings() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [editingProfile, setEditingProfile] = useState(false);
  const [theme, setTheme] = useState('light');
  const [accent, setAccent] = useState('indigo');
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [preferences, setPreferences] = useState(INITIAL_PREFERENCES);
  const [security, setSecurity] = useState(INITIAL_SECURITY);
  const [saved, setSaved] = useState(false);

  const updateNotification = (key, value) => {
    setNotifications((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const updatePreference = (key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const updateSecurity = (key, value) => {
    setSecurity((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const updateProfile = (key, value) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const resetSettings = () => {
    setProfile(INITIAL_PROFILE);
    setEditingProfile(false);
    setTheme('light');
    setAccent('indigo');
    setNotifications(INITIAL_NOTIFICATIONS);
    setPreferences(INITIAL_PREFERENCES);
    setSecurity(INITIAL_SECURITY);
    setSaved(false);
  };

  const saveSettings = () => setSaved(true);

  return (
    <div className="settings-page">
      <DashboardHeader />

      <section className="settings-page-header" aria-label="Settings page header">
        <div>
          <span className="settings-eyebrow"><BsGear aria-hidden="true" /> WORKSPACE PREFERENCES</span>
          <h2>Settings</h2>
          <p>Manage your profile, preferences and application settings.</p>
        </div>
        <div className="settings-page-actions">
          {saved && <span className="settings-saved-message"><BsCheckCircleFill aria-hidden="true" /> Changes saved locally</span>}
          <Button variant="outline" onClick={resetSettings}><BsArrowClockwise aria-hidden="true" /><span>Reset Settings</span></Button>
          <Button variant="primary" onClick={saveSettings}><BsCheckCircleFill aria-hidden="true" /><span>Save Changes</span></Button>
        </div>
      </section>

      <div className="settings-sections-stack">
        <section className="settings-section" aria-label="Profile information">
          <SectionHeading title="Profile Information" description="Your personal details and workspace identity" />
          <ProfileCard
            profile={profile}
            editing={editingProfile}
            onEdit={() => setEditingProfile((current) => !current)}
            onChange={updateProfile}
          />
        </section>

        <section className="settings-section" aria-label="Appearance settings">
          <SectionHeading title="Appearance" description="Personalize how your workspace looks and feels" />
          <AppearanceCard
            selectedTheme={theme}
            onThemeChange={(value) => { setTheme(value); setSaved(false); }}
            accent={accent}
            onAccentChange={(value) => { setAccent(value); setSaved(false); }}
          />
        </section>

        <section className="settings-section" aria-label="Notification settings">
          <SectionHeading title="Notifications" description="Choose which updates you’d like to receive" />
          <div className="settings-notification-grid">
            {NOTIFICATION_OPTIONS.map((item) => (
              <ToggleCard
                key={item.id}
                item={item}
                checked={notifications[item.id]}
                onChange={(value) => updateNotification(item.id, value)}
              />
            ))}
          </div>
        </section>

        <section className="settings-section" aria-label="Account preferences">
          <SectionHeading title="Account Preferences" description="Set defaults for your reports and analytics" />
          <Card className="settings-preferences-card">
            <div className="settings-preferences-grid">
              {PREFERENCE_FIELDS.map((item) => (
                <PreferenceField
                  key={item.id}
                  item={item}
                  value={preferences[item.id]}
                  onChange={updatePreference}
                />
              ))}
            </div>
            <div className="settings-preference-autosave">
              <span className="settings-option-icon settings-tone-green"><BsCheckCircleFill aria-hidden="true" /></span>
              <div><strong>Auto Save</strong><p>Automatically save changes as you work.</p></div>
              <SwitchControl
                label="Auto Save"
                checked={preferences.autoSave}
                onChange={(value) => updatePreference('autoSave', value)}
              />
            </div>
          </Card>
        </section>

        <section className="settings-section" aria-label="Privacy and security">
          <SectionHeading title="Privacy &amp; Security" description="Keep your account and data protected" />
          <div className="settings-security-grid">
            <ToggleCard
              item={{ title: 'Two Factor Authentication', description: 'Add an extra layer of account security.', icon: BsShieldCheck }}
              checked={security.twoFactor}
              onChange={(value) => updateSecurity('twoFactor', value)}
            />
            <ToggleCard
              item={{ title: 'Login Alerts', description: 'Get notified about new device sign-ins.', icon: BsBell }}
              checked={security.loginAlerts}
              onChange={(value) => updateSecurity('loginAlerts', value)}
            />
            <ToggleCard
              item={{ title: 'Password Visibility', description: 'Show password text when entering it.', icon: BsEye }}
              checked={security.passwordVisibility}
              onChange={(value) => updateSecurity('passwordVisibility', value)}
            />
            <SettingCard title="Session Timeout" description="Automatically sign out after inactivity." icon={BsClockHistory}>
              <label htmlFor="settings-session-timeout" className="sr-only">Session timeout</label>
              <select id="settings-session-timeout" value={security.sessionTimeout} onChange={(event) => updateSecurity('sessionTimeout', event.target.value)}>
                <option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>4 hours</option>
              </select>
            </SettingCard>
            <SettingCard title="Data Encryption" description="Your data is encrypted in transit and at rest." icon={BsLock}>
              <span className="settings-encryption-status"><BsCheckCircleFill aria-hidden="true" /> Enabled</span>
            </SettingCard>
            <SettingCard title="Download Personal Data" description="Request a copy of your profile data." icon={BsDownload}>
              <Button variant="outline"><span>Request</span></Button>
            </SettingCard>
            <SettingCard title="Delete Account" description="Permanently remove your profile and account." icon={BsTrash} className="settings-delete-setting">
              <Button variant="danger"><span>Delete</span></Button>
            </SettingCard>
          </div>
        </section>

        <section className="settings-section" aria-label="API integrations">
          <SectionHeading
            title="API Integration"
            description="Connect InsightIQ AI with your data and services"
            action={<span className="settings-coming-soon-heading"><BsClockHistory aria-hidden="true" /> Coming Soon</span>}
          />
          <div className="settings-integrations-grid">
            {INTEGRATIONS.map((item) => <IntegrationCard key={item.title} item={item} />)}
          </div>
        </section>

        <section className="settings-section" aria-label="Storage information">
          <SectionHeading title="Storage Information" description="An overview of your workspace resources" />
          <div className="settings-storage-layout">
            <StorageCard />
            <div className="settings-storage-count-grid">
              <InfoCard item={{ label: 'Datasets', value: '24', icon: BsDatabase }} />
              <InfoCard item={{ label: 'Reports', value: '156', icon: BsFileEarmarkText }} />
              <InfoCard item={{ label: 'Charts', value: '78', icon: BsGraphUpArrow }} />
              <InfoCard item={{ label: 'Remaining Storage', value: '750 MB', icon: BsCloud }} />
            </div>
          </div>
        </section>

        <section className="settings-section" aria-label="Connected devices">
          <SectionHeading
            title="Connected Devices"
            description="Devices that have recently accessed your account"
            action={<span className="settings-device-count"><BsDisplay aria-hidden="true" /> 4 devices</span>}
          />
          <DeviceTable />
        </section>

        <div className="settings-two-column">
          <section className="settings-section" aria-label="Recent activity">
            <SectionHeading title="Recent Activity" description="A log of recent account activity" />
            <ActivityTimeline />
          </section>
          <section className="settings-section" aria-label="Help and support">
            <SectionHeading title="Help &amp; Support" description="Resources to help you get the most out of InsightIQ AI" />
            <div className="settings-help-grid">
              {HELP_OPTIONS.map((item) => <HelpCard key={item.title} item={item} />)}
            </div>
          </section>
        </div>

        <DangerCard />

        <section className="settings-section" aria-label="Application information">
          <SectionHeading title="Application Information" description="Technology powering your InsightIQ AI workspace" />
          <div className="settings-info-grid">
            {APPLICATION_INFO.map((item) => <InfoCard key={item.label} item={item} />)}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Settings;
