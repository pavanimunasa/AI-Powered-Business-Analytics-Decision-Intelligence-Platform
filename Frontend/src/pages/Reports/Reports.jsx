import { useMemo, useRef, useState } from 'react';
import {
  BsArrowRight,
  BsArrowUpRight,
  BsBarChartLine,
  BsBook,
  BsBuilding,
  BsCalendar3,
  BsCalendarCheck,
  BsCalendarEvent,
  BsCheckCircleFill,
  BsClock,
  BsClockHistory,
  BsCodeSlash,
  BsCloudDownload,
  BsDatabase,
  BsDownload,
  BsEye,
  BsFileEarmarkBarGraph,
  BsFileEarmarkExcel,
  BsFileEarmarkPdf,
  BsFileEarmarkPpt,
  BsFileEarmarkText,
  BsFileEarmarkWord,
  BsFilter,
  BsFolder2,
  BsGraphUpArrow,
  BsGrid,
  BsInfoCircle,
  BsPeople,
  BsPinAngleFill,
  BsPrinter,
  BsSearch,
  BsShare,
  BsStars,
  BsTrash,
  BsWallet2,
  BsXCircle
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './Reports.css';

const REPORTS = [
  {
    id: 'business-performance',
    title: 'Business Performance Report',
    type: 'Business',
    date: 'Today, 10:42 AM',
    dateGroup: 'Today',
    size: '2.4 MB',
    status: 'Ready',
    icon: BsFileEarmarkBarGraph,
    tone: 'violet',
    favorite: true
  },
  {
    id: 'executive-summary',
    title: 'Executive Summary',
    type: 'Business',
    date: 'Today, 9:15 AM',
    dateGroup: 'Today',
    size: '1.1 MB',
    status: 'Ready',
    icon: BsFileEarmarkText,
    tone: 'blue',
    favorite: true
  },
  {
    id: 'eda-report',
    title: 'Exploratory Data Analysis',
    type: 'Operations',
    date: 'Yesterday, 4:32 PM',
    dateGroup: 'This week',
    size: '4.8 MB',
    status: 'Ready',
    icon: BsDatabase,
    tone: 'cyan',
    favorite: false
  },
  {
    id: 'prediction-report',
    title: 'Q4 Prediction Report',
    type: 'Predictions',
    date: 'Yesterday, 2:08 PM',
    dateGroup: 'This week',
    size: '3.2 MB',
    status: 'Ready',
    icon: BsGraphUpArrow,
    tone: 'green',
    favorite: true
  },
  {
    id: 'sales-report',
    title: 'Monthly Sales Report',
    type: 'Sales',
    date: 'Dec 11, 2026',
    dateGroup: 'This week',
    size: '1.9 MB',
    status: 'Ready',
    icon: BsBarChartLine,
    tone: 'amber',
    favorite: false
  },
  {
    id: 'customer-insights',
    title: 'Customer Insights',
    type: 'Customers',
    date: 'Dec 10, 2026',
    dateGroup: 'This month',
    size: '2.7 MB',
    status: 'Ready',
    icon: BsPeople,
    tone: 'pink',
    favorite: false
  },
  {
    id: 'marketing-analysis',
    title: 'Marketing Channel Analysis',
    type: 'Marketing',
    date: 'Dec 08, 2026',
    dateGroup: 'This month',
    size: '1.6 MB',
    status: 'Pending',
    icon: BsFileEarmarkBarGraph,
    tone: 'orange',
    favorite: false
  },
  {
    id: 'financial-report',
    title: 'Financial Overview',
    type: 'Finance',
    date: 'Dec 05, 2026',
    dateGroup: 'This month',
    size: '2.1 MB',
    status: 'Ready',
    icon: BsWallet2,
    tone: 'teal',
    favorite: false
  }
];

const REPORT_CATEGORIES = [
  { title: 'Business', count: '24 reports', icon: BsBuilding, tone: 'violet' },
  { title: 'Sales', count: '32 reports', icon: BsBarChartLine, tone: 'blue' },
  { title: 'Customers', count: '18 reports', icon: BsPeople, tone: 'pink' },
  { title: 'Finance', count: '16 reports', icon: BsWallet2, tone: 'green' },
  { title: 'Marketing', count: '21 reports', icon: BsGraphUpArrow, tone: 'orange' },
  { title: 'Operations', count: '14 reports', icon: BsDatabase, tone: 'cyan' },
  { title: 'Predictions', count: '19 reports', icon: BsStars, tone: 'amber' },
  { title: 'AI Insights', count: '12 reports', icon: BsBook, tone: 'teal' }
];

const DOWNLOAD_FORMATS = [
  { title: 'PDF', description: 'Presentation-ready document', icon: BsFileEarmarkPdf, tone: 'red' },
  { title: 'Excel', description: 'Organized workbook', icon: BsFileEarmarkExcel, tone: 'green' },
  { title: 'CSV', description: 'Raw tabular data', icon: BsFileEarmarkBarGraph, tone: 'blue' },
  { title: 'PowerPoint', description: 'Slides for your team', icon: BsFileEarmarkPpt, tone: 'orange' },
  { title: 'Word', description: 'Editable report document', icon: BsFileEarmarkWord, tone: 'violet' },
  { title: 'JSON', description: 'Structured data format', icon: BsCodeSlash, tone: 'teal' }
];

const REPORT_TIMELINE = [
  { title: 'Dataset Uploaded', time: '10:14 AM', icon: BsDatabase },
  { title: 'EDA Completed', time: '10:18 AM', icon: BsCheckCircleFill },
  { title: 'Charts Generated', time: '10:22 AM', icon: BsBarChartLine },
  { title: 'AI Analysis', time: '10:31 AM', icon: BsStars },
  { title: 'Prediction Completed', time: '10:37 AM', icon: BsGraphUpArrow },
  { title: 'Report Generated', time: '10:42 AM', icon: BsFileEarmarkText },
  { title: 'Downloaded', time: '10:48 AM', icon: BsCloudDownload }
];

const SHARED_REPORTS = [
  { title: 'Business Performance Report', person: 'Analytics Team', role: 'Team', initials: 'AT', tone: 'violet', time: 'Today' },
  { title: 'Executive Summary', person: 'Priya Sharma', role: 'Manager', initials: 'PS', tone: 'blue', time: 'Yesterday' },
  { title: 'Customer Insights', person: 'Rohan Mehta', role: 'Analyst', initials: 'RM', tone: 'green', time: 'Dec 11' },
  { title: 'Quarterly Sales Overview', person: 'Northstar Retail', role: 'Client', initials: 'NR', tone: 'amber', time: 'Dec 09' }
];

const STORAGE_ITEMS = [
  { label: 'Reports', used: '118 MB', size: '48%', width: 'reports-storage-48', tone: 'violet' },
  { label: 'Charts', used: '54 MB', size: '22%', width: 'reports-storage-22', tone: 'blue' },
  { label: 'Images', used: '42 MB', size: '17%', width: 'reports-storage-17', tone: 'pink' },
  { label: 'Data', used: '31 MB', size: '13%', width: 'reports-storage-13', tone: 'green' }
];

const SCHEDULED_REPORTS = [
  { title: 'Weekly Report', schedule: 'Every Monday · 9:00 AM', icon: BsCalendarCheck, badge: 'Scheduled' },
  { title: 'Monthly Report', schedule: '1st of each month · 9:00 AM', icon: BsCalendar3, badge: 'Scheduled' },
  { title: 'Quarterly Report', schedule: 'First week of quarter', icon: BsCalendarEvent, badge: 'Scheduled' },
  { title: 'Annual Report', schedule: 'January 5 · 9:00 AM', icon: BsClock, badge: 'Scheduled' }
];

const FILTER_DEFAULTS = {
  query: '',
  type: 'All types',
  date: 'Any time',
  status: 'All statuses',
  sort: 'Newest first',
  category: 'All'
};

function SectionHeading({ title, description, action }) {
  return (
    <div className="reports-section-heading">
      <div>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function StatisticCard({ title, value, description, icon: Icon, tone }) {
  return (
    <article className="reports-stat-card">
      <div className="reports-stat-top">
        <span className={`reports-stat-icon reports-tone-${tone}`} aria-hidden="true"><Icon /></span>
        <span className="reports-stat-description">{description}</span>
      </div>
      <strong className="reports-stat-value">{value}</strong>
      <span className="reports-stat-title">{title}</span>
    </article>
  );
}

function ReportCard({ report, onPreview }) {
  const Icon = report.icon;
  return (
    <article className="report-card">
      <div className="report-card-heading">
        <span className={`report-file-icon reports-tone-${report.tone}`} aria-hidden="true"><Icon /></span>
        <div className="report-card-title-wrap">
          <h4>{report.title}</h4>
          <span>{report.type} report</span>
        </div>
        <button type="button" className="report-more-button" aria-label={`More options for ${report.title}`}>
          <span aria-hidden="true">···</span>
        </button>
      </div>

      <div className="report-card-meta">
        <span><BsCalendar3 aria-hidden="true" /> {report.date}</span>
        <span><BsFileEarmarkText aria-hidden="true" /> {report.size}</span>
      </div>

      <div className="report-card-footer">
        <span className={`report-status report-status-${report.status.toLowerCase()}`}>
          <i /> {report.status}
        </span>
        <div className="report-card-actions">
          <button type="button" onClick={() => onPreview(report)} aria-label={`Preview ${report.title}`} title="Preview">
            <BsEye aria-hidden="true" />
          </button>
          <button type="button" aria-label={`Download ${report.title}`} title="Download">
            <BsDownload aria-hidden="true" />
          </button>
          <button type="button" aria-label={`Share ${report.title}`} title="Share">
            <BsShare aria-hidden="true" />
          </button>
          <button type="button" aria-label={`Delete ${report.title}`} title="Delete">
            <BsTrash aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ item, active, onSelect }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      className={`reports-category-card ${active ? 'reports-category-active' : ''}`}
      onClick={() => onSelect(item.title)}
      aria-pressed={active}
    >
      <span className={`reports-category-icon reports-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <span className="reports-category-copy"><strong>{item.title}</strong><small>{item.count}</small></span>
      <BsArrowRight className="reports-category-arrow" aria-hidden="true" />
    </button>
  );
}

function PreviewCard({ report }) {
  const Icon = report.icon;
  return (
    <Card className="reports-preview-card">
      <div className="reports-preview-cover">
        <div className="reports-cover-topline">
          <span className="reports-cover-logo"><BsStars aria-hidden="true" /> InsightIQ AI</span>
          <span className="reports-cover-label">BUSINESS INTELLIGENCE</span>
        </div>
        <div className="reports-cover-content">
          <span className={`reports-cover-icon reports-tone-${report.tone}`}><Icon aria-hidden="true" /></span>
          <span className="reports-cover-overline">ANALYTICS REPORT · 2026</span>
          <h4>{report.title}</h4>
          <p>Data-driven insights for confident business decisions</p>
        </div>
        <div className="reports-cover-chart" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>
        <span className="reports-cover-footer">PREPARED BY INSIGHTIQ AI <i /> {report.date.split(',')[0].toUpperCase()}</span>
      </div>
      <div className="reports-preview-details">
        <div className="reports-preview-summary">
          <span className="reports-preview-kicker">EXECUTIVE SUMMARY</span>
          <p>
            Performance is trending positively across key indicators. Revenue growth,
            customer retention and regional demand show a healthy outlook for the next period.
          </p>
        </div>
        <div className="reports-preview-chart-row">
          <div className="reports-preview-chart">
            <strong>Revenue trend</strong>
            <span className="reports-preview-mini-chart" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i />
            </span>
            <small>Consistent growth over the last 7 months</small>
          </div>
          <div className="reports-preview-insights">
            <strong>Key insights</strong>
            <span><BsArrowUpRight aria-hidden="true" /> Revenue up 18% year over year</span>
            <span><BsCheckCircleFill aria-hidden="true" /> Data quality score: 94%</span>
            <span><BsPeople aria-hidden="true" /> Customer retention is improving</span>
          </div>
        </div>
        <div className="reports-preview-recommendation">
          <span><BsStars aria-hidden="true" /> RECOMMENDATION</span>
          <p>Prioritize high-performing products and use targeted offers to strengthen repeat purchasing.</p>
        </div>
      </div>
    </Card>
  );
}

function DownloadCard({ item }) {
  const Icon = item.icon;
  return (
    <button type="button" className="reports-download-card">
      <span className={`reports-download-icon reports-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <strong>{item.title}</strong>
      <span>{item.description}</span>
      <BsDownload className="reports-download-arrow" aria-hidden="true" />
    </button>
  );
}

function Timeline() {
  return (
    <ol className="reports-timeline">
      {REPORT_TIMELINE.map((step, index) => {
        const Icon = step.icon;
        return (
          <li className="reports-timeline-item" key={step.title}>
            <span className={`reports-timeline-marker ${index === REPORT_TIMELINE.length - 1 ? 'reports-timeline-marker-last' : ''}`} aria-hidden="true"><Icon /></span>
            {index < REPORT_TIMELINE.length - 1 && <span className="reports-timeline-line" aria-hidden="true" />}
            <div className="reports-timeline-copy">
              <strong>{step.title}</strong>
              <time>{step.time}</time>
            </div>
            <BsCheckCircleFill className="reports-timeline-check" aria-label="Completed" />
          </li>
        );
      })}
    </ol>
  );
}

function StorageCard() {
  return (
    <Card className="reports-storage-card">
      <div className="reports-storage-overview">
        <span className="reports-storage-icon"><BsDatabase aria-hidden="true" /></span>
        <div><strong>245 <small>MB</small></strong><span>of 500 MB used</span></div>
        <span className="reports-storage-percent">49%</span>
      </div>
      <div
        className="reports-storage-total-track"
        role="progressbar"
        aria-label="Total storage used"
        aria-valuenow="49"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span />
      </div>
      <div className="reports-storage-breakdown">
        {STORAGE_ITEMS.map((item) => (
          <div className="reports-storage-row" key={item.label}>
            <div className="reports-storage-row-heading">
              <span><i className={`reports-storage-dot reports-storage-dot-${item.tone}`} />{item.label}</span>
              <strong>{item.used} <small>{item.size}</small></strong>
            </div>
            <div className="reports-storage-track">
              <span className={`reports-storage-fill ${item.width} reports-storage-fill-${item.tone}`} />
            </div>
          </div>
        ))}
      </div>
      <div className="reports-storage-remaining">
        <span><BsInfoCircle aria-hidden="true" /> Remaining storage</span>
        <strong>255 MB</strong>
      </div>
    </Card>
  );
}

function Reports() {
  const [filters, setFilters] = useState(FILTER_DEFAULTS);
  const [selectedReport, setSelectedReport] = useState(REPORTS[0]);
  const previewRef = useRef(null);

  const filteredReports = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    const matches = REPORTS.filter((report) => {
      const matchesQuery =
        !query ||
        report.title.toLowerCase().includes(query) ||
        report.type.toLowerCase().includes(query);
      const matchesType = filters.type === 'All types' || report.type === filters.type;
      const matchesCategory = filters.category === 'All' || report.type === filters.category;
      const matchesDate =
        filters.date === 'Any time' ||
        (filters.date === 'Today' && report.dateGroup === 'Today') ||
        (filters.date === 'Last 7 days' && ['Today', 'This week'].includes(report.dateGroup)) ||
        (filters.date === 'This month' && report.dateGroup === 'This month');
      const matchesStatus = filters.status === 'All statuses' || report.status === filters.status;
      return matchesQuery && matchesType && matchesCategory && matchesDate && matchesStatus;
    });

    return matches.sort((a, b) => {
      if (filters.sort === 'Name A–Z') return a.title.localeCompare(b.title);
      if (filters.sort === 'Oldest first') return REPORTS.indexOf(b) - REPORTS.indexOf(a);
      return REPORTS.indexOf(a) - REPORTS.indexOf(b);
    });
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const resetFilters = () => setFilters(FILTER_DEFAULTS);

  const handlePreview = (report) => {
    setSelectedReport(report);
    previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategorySelect = (category) => {
    setFilters((current) => ({
      ...current,
      category: current.category === category ? 'All' : category,
      type: 'All types'
    }));
  };

  return (
    <div className="reports-page">
      <DashboardHeader />

      <section className="reports-page-header" aria-label="Reports Center header">
        <div>
          <span className="reports-eyebrow"><BsFolder2 aria-hidden="true" /> REPORT LIBRARY</span>
          <h2>Reports Center</h2>
          <p>Access all AI-generated reports, business summaries and analytics documents.</p>
        </div>
        <div className="reports-page-actions">
          <Button variant="primary"><BsStars aria-hidden="true" /><span>Generate New Report</span></Button>
          <Button variant="outline"><BsClockHistory aria-hidden="true" /><span>Refresh</span></Button>
          <Button variant="outline"><BsCloudDownload aria-hidden="true" /><span>Export All</span></Button>
        </div>
      </section>

      <div className="reports-sections-stack">
        <section className="reports-stat-grid" aria-label="Report statistics">
          <StatisticCard title="Total Reports" value="156" description="Across your workspace" icon={BsFileEarmarkText} tone="violet" />
          <StatisticCard title="Downloaded" value="84" description="Reports shared or saved" icon={BsCloudDownload} tone="blue" />
          <StatisticCard title="Pending" value="8" description="Currently processing" icon={BsClockHistory} tone="amber" />
          <StatisticCard title="Storage Used" value="245 MB" description="49% of available space" icon={BsDatabase} tone="green" />
          <StatisticCard title="Latest Report" value="Today" description="Business Performance" icon={BsStars} tone="pink" />
        </section>

        <section className="reports-filter-panel" aria-label="Search and filter reports">
          <div className="reports-search-box">
            <BsSearch aria-hidden="true" />
            <label htmlFor="reports-search" className="sr-only">Search reports</label>
            <input
              id="reports-search"
              type="search"
              placeholder="Search reports..."
              value={filters.query}
              onChange={(event) => updateFilter('query', event.target.value)}
            />
          </div>
          <div className="reports-select-wrap">
            <BsGrid aria-hidden="true" />
            <label htmlFor="reports-type" className="sr-only">Report type</label>
            <select id="reports-type" value={filters.type} onChange={(event) => updateFilter('type', event.target.value)}>
              <option>All types</option>
              {REPORT_CATEGORIES.map((category) => <option key={category.title}>{category.title}</option>)}
            </select>
          </div>
          <div className="reports-select-wrap">
            <BsCalendar3 aria-hidden="true" />
            <label htmlFor="reports-date" className="sr-only">Date filter</label>
            <select id="reports-date" value={filters.date} onChange={(event) => updateFilter('date', event.target.value)}>
              <option>Any time</option>
              <option>Today</option>
              <option>Last 7 days</option>
              <option>This month</option>
            </select>
          </div>
          <div className="reports-select-wrap">
            <BsFilter aria-hidden="true" />
            <label htmlFor="reports-status" className="sr-only">Report status</label>
            <select id="reports-status" value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
              <option>All statuses</option>
              <option>Ready</option>
              <option>Pending</option>
            </select>
          </div>
          <div className="reports-select-wrap reports-sort-wrap">
            <label htmlFor="reports-sort">Sort:</label>
            <select id="reports-sort" value={filters.sort} onChange={(event) => updateFilter('sort', event.target.value)}>
              <option>Newest first</option>
              <option>Oldest first</option>
              <option>Name A–Z</option>
            </select>
          </div>
          <button type="button" className="reports-reset-button" onClick={resetFilters}>
            <BsXCircle aria-hidden="true" /> Reset Filters
          </button>
        </section>

        <section className="reports-section" aria-label="Recent reports">
          <SectionHeading
            title="Recent reports"
            description={`${filteredReports.length} reports in your library`}
            action={<button type="button" className="reports-view-all">View all <BsArrowRight aria-hidden="true" /></button>}
          />
          {filteredReports.length ? (
            <div className="reports-grid">
              {filteredReports.map((report) => (
                <ReportCard key={report.id} report={report} onPreview={handlePreview} />
              ))}
            </div>
          ) : (
            <div className="reports-empty-state">
              <span className="reports-empty-icon"><BsSearch aria-hidden="true" /></span>
              <h3>No Reports</h3>
              <p>Try changing your filters or generate a new report to get started.</p>
              <Button variant="primary"><BsStars aria-hidden="true" /><span>Generate Report</span></Button>
            </div>
          )}
        </section>

        <section className="reports-section" aria-label="Report categories">
          <SectionHeading title="Browse by category" description="Explore reports organized by business function" />
          <div className="reports-category-grid">
            {REPORT_CATEGORIES.map((item) => (
              <CategoryCard
                key={item.title}
                item={item}
                active={filters.category === item.title}
                onSelect={handleCategorySelect}
              />
            ))}
          </div>
        </section>

        <section className="reports-section" aria-label="Report preview">
          <SectionHeading
            title="Report preview"
            description="A quick look at the selected report"
            action={<span className="reports-preview-status"><i /> {selectedReport.status}</span>}
          />
          <div ref={previewRef}><PreviewCard report={selectedReport} /></div>
        </section>

        <section className="reports-section" aria-label="Download formats">
          <SectionHeading title="Download formats" description="Choose a format that works for your workflow" />
          <div className="reports-download-grid">
            {DOWNLOAD_FORMATS.map((item) => <DownloadCard key={item.title} item={item} />)}
          </div>
        </section>

        <div className="reports-two-column">
          <section className="reports-section" aria-label="Report activity timeline">
            <SectionHeading title="Report activity" description="Recent report generation activity" />
            <Card className="reports-timeline-card">
              <Timeline />
            </Card>
          </section>
          <section className="reports-section" aria-label="Favorite reports">
            <SectionHeading
              title="Favorite reports"
              description="Pinned for quick access"
              action={<span className="reports-pinned-tag"><BsPinAngleFill aria-hidden="true" /> Pinned</span>}
            />
            <Card className="reports-favorites-card">
              {REPORTS.filter((report) => report.favorite).map((report) => {
                const Icon = report.icon;
                return (
                  <button type="button" className="reports-favorite-item" key={report.id} onClick={() => handlePreview(report)}>
                    <span className={`reports-favorite-icon reports-tone-${report.tone}`}><Icon aria-hidden="true" /></span>
                    <span className="reports-favorite-copy"><strong>{report.title}</strong><small>{report.type} · {report.dateGroup}</small></span>
                    <BsPinAngleFill className="reports-favorite-pin" aria-label="Pinned report" />
                  </button>
                );
              })}
            </Card>
          </section>
        </div>

        <div className="reports-two-column">
          <section className="reports-section" aria-label="Shared reports">
            <SectionHeading title="Shared reports" description="Reports shared with your collaborators" />
            <Card className="reports-shared-card">
              {SHARED_REPORTS.map((item) => (
                <div className="reports-shared-item" key={`${item.title}-${item.person}`}>
                  <span className={`reports-shared-avatar reports-avatar-${item.tone}`}>{item.initials}</span>
                  <span className="reports-shared-copy"><strong>{item.title}</strong><small>Shared with {item.person}</small></span>
                  <span className="reports-shared-role">{item.role}</span>
                  <time>{item.time}</time>
                </div>
              ))}
            </Card>
          </section>
          <section className="reports-section" aria-label="Storage usage">
            <SectionHeading title="Storage usage" description="Manage your report workspace capacity" />
            <StorageCard />
          </section>
        </div>

        <section className="reports-section" aria-label="Upcoming scheduled reports">
          <SectionHeading title="Scheduled reports" description="Your upcoming automated report schedule" />
          <div className="reports-schedule-grid">
            {SCHEDULED_REPORTS.map((item) => {
              const Icon = item.icon;
              return (
                <article className="reports-schedule-card" key={item.title}>
                  <span className="reports-schedule-icon"><Icon aria-hidden="true" /></span>
                  <div className="reports-schedule-copy">
                    <strong>{item.title}</strong>
                    <span>{item.schedule}</span>
                  </div>
                  <span className="reports-scheduled-badge"><i /> {item.badge}</span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="reports-api-card" aria-label="Future API integration">
          <span className="reports-api-icon"><BsCodeSlash aria-hidden="true" /></span>
          <div>
            <span className="reports-api-kicker">BUILT FOR WHAT'S NEXT</span>
            <h3>API-ready report library</h3>
            <p>Report cards and filters are structured for future Spring Boot data integration. All current content is sample data.</p>
          </div>
          <span className="reports-api-status"><BsCheckCircleFill aria-hidden="true" /> Frontend preview</span>
        </section>
      </div>
    </div>
  );
}

export default Reports;
