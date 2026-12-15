import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  BsActivity,
  BsArrowDownRight,
  BsArrowUpRight,
  BsBarChartLine,
  BsCalendar3,
  BsCart,
  BsCheckCircleFill,
  BsClockHistory,
  BsCloudDownload,
  BsCodeSlash,
  BsCpu,
  BsDatabase,
  BsDownload,
  BsExclamationTriangle,
  BsFileEarmarkBarGraph,
  BsFileEarmarkExcel,
  BsFileEarmarkPdf,
  BsGraphUpArrow,
  BsInfoCircle,
  BsLayers,
  BsPeople,
  BsPrinter,
  BsShieldCheck,
  BsShare,
  BsSpeedometer2,
  BsStars,
  BsWallet2
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './Predictions.css';

const CURRENT_DATE = new Date().toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

const PREDICTION_RESULTS = [
  {
    label: 'Forecast Revenue',
    value: '₹18.5M',
    detail: 'Projected next quarter',
    trend: '+21%',
    icon: BsWallet2,
    tone: 'violet'
  },
  {
    label: 'Expected Growth',
    value: '21%',
    detail: 'Compared to this quarter',
    trend: '+3.4%',
    icon: BsGraphUpArrow,
    tone: 'green'
  },
  {
    label: 'Customer Churn',
    value: '5%',
    detail: 'Predicted churn rate',
    trend: '-1.2%',
    icon: BsPeople,
    tone: 'blue',
    positive: true
  },
  {
    label: 'Profit Forecast',
    value: '₹4.2M',
    detail: 'Expected net profit',
    trend: '+16%',
    icon: BsBarChartLine,
    tone: 'amber'
  },
  {
    label: 'Inventory Demand',
    value: 'High',
    detail: 'Across top-selling products',
    trend: '↑ 12%',
    icon: BsCart,
    tone: 'pink'
  },
  {
    label: 'Business Health',
    value: 'Excellent',
    detail: 'Overall outlook',
    trend: 'On track',
    icon: BsShieldCheck,
    tone: 'cyan'
  }
];

const REVENUE_FORECAST = [
  { month: 'Jan', historical: 10.1 },
  { month: 'Feb', historical: 10.5 },
  { month: 'Mar', historical: 10.2 },
  { month: 'Apr', historical: 11.0 },
  { month: 'May', historical: 11.4 },
  { month: 'Jun', historical: 11.2 },
  { month: 'Jul', historical: 12.0 },
  { month: 'Aug', historical: 12.8, predicted: 12.8, lowerBound: 12.1, confidenceRange: 1.4 },
  { month: 'Sep', predicted: 13.4, lowerBound: 12.6, confidenceRange: 1.6 },
  { month: 'Oct', predicted: 14.1, lowerBound: 13.1, confidenceRange: 1.9 },
  { month: 'Nov', predicted: 15.0, lowerBound: 13.8, confidenceRange: 2.2 },
  { month: 'Dec', predicted: 15.8, lowerBound: 14.5, confidenceRange: 2.4 },
  { month: 'Jan*', predicted: 16.7, lowerBound: 15.2, confidenceRange: 2.7 },
  { month: 'Feb*', predicted: 17.4, lowerBound: 15.7, confidenceRange: 3.0 },
  { month: 'Mar*', predicted: 18.5, lowerBound: 16.5, confidenceRange: 3.4 }
];

const TIMELINE_STEPS = [
  {
    title: 'Dataset Uploaded',
    time: 'Today, 10:42 AM',
    description: 'Retail Sales 2024.csv added to the workspace.',
    icon: BsDatabase
  },
  {
    title: 'Data Cleaned',
    time: 'Today, 10:43 AM',
    description: 'Records validated and prepared for analysis.',
    icon: BsCheckCircleFill
  },
  {
    title: 'Model Executed',
    time: 'Today, 10:43 AM',
    description: 'Random Forest Regression completed in 2.3 seconds.',
    icon: BsCpu
  },
  {
    title: 'Prediction Generated',
    time: 'Today, 10:43 AM',
    description: 'Forecast and confidence intervals are ready.',
    icon: BsStars
  },
  {
    title: 'Report Created',
    time: 'Today, 10:44 AM',
    description: 'Prediction report prepared for review.',
    icon: BsFileEarmarkBarGraph
  }
];

const MODEL_DETAILS = [
  { label: 'Model Name', value: 'Random Forest', icon: BsCpu },
  { label: 'Version', value: '1.0', icon: BsLayers },
  { label: 'Accuracy', value: '96%', icon: BsSpeedometer2 },
  { label: 'Prediction Type', value: 'Regression', icon: BsBarChartLine },
  { label: 'Status', value: 'Ready', icon: BsCheckCircleFill, tone: 'success' },
  { label: 'Execution Time', value: '2.3 sec', icon: BsActivity }
];

const FEATURE_IMPORTANCE = [
  { feature: 'Sales', value: 92 },
  { feature: 'Marketing Spend', value: 78 },
  { feature: 'Region', value: 64 },
  { feature: 'Customer Age', value: 48 },
  { feature: 'Discount', value: 42 },
  { feature: 'Season', value: 35 },
  { feature: 'Quantity', value: 28 }
];

const RECOMMENDATIONS = [
  {
    title: 'Increase inventory',
    priority: 'High priority',
    detail: 'Prepare additional stock for high-demand Electronics products.',
    icon: BsCart,
    tone: 'violet'
  },
  {
    title: 'Expand premium customer offers',
    priority: 'Opportunity',
    detail: 'Reward high-value customers to grow repeat purchases.',
    icon: BsPeople,
    tone: 'blue'
  },
  {
    title: 'Improve customer retention',
    priority: 'Medium priority',
    detail: 'Reach customers showing early signs of churn.',
    icon: BsShieldCheck,
    tone: 'green'
  },
  {
    title: 'Increase marketing budget',
    priority: 'Growth lever',
    detail: 'Marketing spend has the strongest positive link to growth.',
    icon: BsGraphUpArrow,
    tone: 'pink'
  },
  {
    title: 'Focus on top-selling regions',
    priority: 'High priority',
    detail: 'Prioritize campaigns in regions with strong profit contribution.',
    icon: BsBarChartLine,
    tone: 'amber'
  },
  {
    title: 'Monitor seasonal demand',
    priority: 'Keep watching',
    detail: 'Plan for seasonal order patterns to avoid stock pressure.',
    icon: BsCalendar3,
    tone: 'cyan'
  }
];

const CONFIDENCE_SCORES = [
  { label: 'Overall Confidence', value: 96, color: 'violet' },
  { label: 'Revenue Prediction', value: 95, color: 'blue' },
  { label: 'Sales Forecast', value: 94, color: 'green' },
  { label: 'Customer Churn', value: 97, color: 'pink' },
  { label: 'Inventory Forecast', value: 93, color: 'amber' }
];

const BUSINESS_RISKS = [
  { title: 'Revenue', level: 'Low Risk', description: 'Forecast shows stable, positive momentum.', tone: 'low', icon: BsWallet2 },
  { title: 'Inventory', level: 'Medium Risk', description: 'Demand may outpace current stock levels.', tone: 'medium', icon: BsCart },
  { title: 'Customer Satisfaction', level: 'Low Risk', description: 'Retention signals remain healthy.', tone: 'low', icon: BsPeople },
  { title: 'Seasonal Demand', level: 'High Risk', description: 'Seasonal variation may affect availability.', tone: 'high', icon: BsExclamationTriangle }
];

const PREDICTION_HISTORY = [
  { prediction: 'Q4 Revenue Forecast', date: 'Dec 14, 2026', model: 'Random Forest', confidence: '96%', status: 'Completed' },
  { prediction: 'Customer Churn Estimate', date: 'Dec 12, 2026', model: 'Gradient Boost', confidence: '94%', status: 'Completed' },
  { prediction: 'Inventory Demand Plan', date: 'Dec 10, 2026', model: 'Random Forest', confidence: '93%', status: 'Completed' },
  { prediction: 'Regional Sales Outlook', date: 'Dec 08, 2026', model: 'Linear Regression', confidence: '91%', status: 'Completed' },
  { prediction: 'Customer Lifetime Value', date: 'Dec 05, 2026', model: 'Random Forest', confidence: '95%', status: 'Completed' }
];

const EXPORT_OPTIONS = [
  { title: 'Download PDF', description: 'A formatted prediction report', icon: BsFileEarmarkPdf },
  { title: 'Download CSV', description: 'Forecast values in a data file', icon: BsFileEarmarkBarGraph },
  { title: 'Download Excel', description: 'An editable spreadsheet', icon: BsFileEarmarkExcel },
  { title: 'Share Results', description: 'Share the forecast summary', icon: BsShare },
  { title: 'Print Report', description: 'Print this prediction report', icon: BsPrinter }
];

const API_ENDPOINTS = [
  { label: 'Prediction API', method: 'GET', path: '/api/predictions/latest' },
  { label: 'History API', method: 'GET', path: '/api/predictions/history' },
  { label: 'Generate Prediction', method: 'POST', path: '/api/predictions/run' }
];

function SectionHeading({ title, description, action }) {
  return (
    <div className="prediction-section-heading">
      <div>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function PredictionResultCard({ item }) {
  const Icon = item.icon;
  const TrendIcon = item.positive ? BsArrowDownRight : BsArrowUpRight;
  return (
    <article className="prediction-result-card">
      <div className="prediction-result-top">
        <span className={`prediction-icon prediction-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
        <span className="prediction-result-trend"><TrendIcon aria-hidden="true" /> {item.trend}</span>
      </div>
      <span className="prediction-result-label">{item.label}</span>
      <strong className="prediction-result-value">{item.value}</strong>
      <span className="prediction-result-detail">{item.detail}</span>
    </article>
  );
}

function ModelDetailCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="prediction-model-item">
      <span className={`prediction-model-icon ${item.tone === 'success' ? 'prediction-model-icon-success' : ''}`} aria-hidden="true"><Icon /></span>
      <span className="prediction-model-label">{item.label}</span>
      <strong>{item.value}</strong>
    </article>
  );
}

function Timeline() {
  return (
    <ol className="prediction-timeline">
      {TIMELINE_STEPS.map((step, index) => {
        const Icon = step.icon;
        return (
          <li className="prediction-timeline-item" key={step.title}>
            <span className="prediction-timeline-marker" aria-hidden="true"><Icon /></span>
            {index < TIMELINE_STEPS.length - 1 && <span className="prediction-timeline-line" aria-hidden="true" />}
            <div className="prediction-timeline-copy">
              <div className="prediction-timeline-title">
                <h4>{step.title}</h4>
                <span><BsCheckCircleFill aria-hidden="true" /> Completed</span>
              </div>
              <time>{step.time}</time>
              <p>{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function RecommendationCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="prediction-recommendation-card">
      <span className={`prediction-icon prediction-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <div className="prediction-recommendation-copy">
        <span className={`prediction-priority prediction-priority-${item.tone}`}>{item.priority}</span>
        <h4>{item.title}</h4>
        <p>{item.detail}</p>
      </div>
      <span className="prediction-recommendation-arrow" aria-hidden="true">→</span>
    </article>
  );
}

function ConfidenceCard({ item }) {
  return (
    <div className="prediction-confidence-item">
      <div className="prediction-confidence-meta">
        <span>{item.label}</span>
        <strong>{item.value}%</strong>
      </div>
      <div
        className="prediction-progress-track"
        role="progressbar"
        aria-label={item.label}
        aria-valuenow={item.value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className={`prediction-progress-fill prediction-progress-${item.color}`} style={{ width: `${item.value}%` }} />
      </div>
    </div>
  );
}

function RiskCard({ item }) {
  const Icon = item.icon;
  return (
    <article className={`prediction-risk-card prediction-risk-${item.tone}`}>
      <span className="prediction-risk-icon" aria-hidden="true"><Icon /></span>
      <div className="prediction-risk-copy">
        <span className="prediction-risk-level">{item.level}</span>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

function ExportCard({ item }) {
  const Icon = item.icon;
  return (
    <button type="button" className="prediction-export-card">
      <span className="prediction-export-icon" aria-hidden="true"><Icon /></span>
      <strong>{item.title}</strong>
      <span>{item.description}</span>
    </button>
  );
}

function Predictions() {
  return (
    <div className="predictions-page">
      <DashboardHeader />

      <section className="prediction-page-header" aria-label="Prediction results header">
        <div>
          <span className="prediction-eyebrow"><BsStars aria-hidden="true" /> BUSINESS FORECASTING</span>
          <h2>Prediction Results</h2>
          <p>View AI-generated predictions and business forecasts.</p>
        </div>
        <div className="prediction-page-actions">
          <Button variant="outline"><BsActivity aria-hidden="true" /><span>Refresh Results</span></Button>
          <Button variant="primary"><BsDownload aria-hidden="true" /><span>Download Prediction Report</span></Button>
          <Button variant="outline"><BsShare aria-hidden="true" /><span>Share Results</span></Button>
        </div>
      </section>

      <div className="prediction-sections-stack">
        <section className="prediction-hero" aria-label="Prediction summary">
          <div className="prediction-hero-copy">
            <span className="prediction-complete-badge"><BsCheckCircleFill aria-hidden="true" /> PREDICTION COMPLETED SUCCESSFULLY</span>
            <h2>Your next quarter is looking bright.</h2>
            <p>Forecast results are ready to review. Here’s the outlook based on the latest dataset.</p>
            <div className="prediction-hero-meta">
              <span><BsCpu aria-hidden="true" /><span>Model Used<strong>Random Forest Regression</strong></span></span>
              <span><BsClockHistory aria-hidden="true" /><span>Prediction Time<strong>2.3 Seconds</strong></span></span>
              <span><BsCalendar3 aria-hidden="true" /><span>Prediction Date<strong>{CURRENT_DATE}</strong></span></span>
            </div>
          </div>
          <div className="prediction-hero-score">
            <div className="prediction-score-ring">
              <div><strong>96<span>%</span></strong><small>confidence</small></div>
            </div>
            <span className="prediction-status"><i /> Completed</span>
          </div>
          <div className="prediction-hero-decoration prediction-hero-decoration-one" aria-hidden="true" />
          <div className="prediction-hero-decoration prediction-hero-decoration-two" aria-hidden="true" />
        </section>

        <section className="prediction-results-grid" aria-label="Prediction results">
          {PREDICTION_RESULTS.map((item) => <PredictionResultCard key={item.label} item={item} />)}
        </section>

        <section className="prediction-section" aria-label="Revenue forecast">
          <SectionHeading
            title="Revenue forecast"
            description="Historical performance and projected revenue · ₹ Millions"
            action={<span className="prediction-chart-legend-note"><i /> Forecast confidence range</span>}
          />
          <Card className="prediction-chart-card">
            <div className="prediction-chart-topline">
              <div><strong>₹18.5M</strong><span>Projected revenue by March</span></div>
              <span className="prediction-chart-growth"><BsArrowUpRight aria-hidden="true" /> 21% expected growth</span>
            </div>
            <div className="prediction-revenue-chart" role="img" aria-label="Historical and predicted revenue chart with forecast confidence range">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={REVENUE_FORECAST} margin={{ top: 16, right: 12, left: 0, bottom: 4 }}>
                  <CartesianGrid stroke="#e9edf5" strokeDasharray="4 5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7b8496' }} axisLine={false} tickLine={false} />
                  <YAxis
                    domain={[8, 21]}
                    tickFormatter={(value) => `₹${value}M`}
                    tick={{ fontSize: 11, fill: '#7b8496' }}
                    axisLine={false}
                    tickLine={false}
                    width={54}
                  />
                  <Tooltip
                    formatter={(value, name) => [`₹${Number(value).toFixed(1)}M`, name === 'historical' ? 'Historical Revenue' : 'Predicted Revenue']}
                    contentStyle={{ borderRadius: 10, borderColor: '#e5e7eb', boxShadow: '0 6px 20px rgba(17, 24, 39, 0.1)' }}
                    labelStyle={{ color: '#111827', fontWeight: 700 }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    height={36}
                    formatter={(value) => value === 'historical' ? 'Historical revenue' : 'Predicted revenue'}
                  />
                  <Area
                    type="monotone"
                    dataKey="lowerBound"
                    stackId="forecast-band"
                    stroke="none"
                    fill="transparent"
                    legendType="none"
                    tooltipType="none"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="confidenceRange"
                    stackId="forecast-band"
                    stroke="none"
                    fill="rgba(139, 92, 246, 0.16)"
                    legendType="none"
                    tooltipType="none"
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="historical"
                    name="historical"
                    stroke="#6366f1"
                    strokeWidth={2.75}
                    dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    name="predicted"
                    stroke="#8b5cf6"
                    strokeWidth={2.75}
                    strokeDasharray="6 5"
                    dot={{ r: 3, fill: '#8b5cf6', strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    connectNulls
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="prediction-chart-footnote">
              <span><i className="prediction-chart-dot historical" /> Historical revenue</span>
              <span><i className="prediction-chart-dot forecast" /> Predicted revenue</span>
              <span><i className="prediction-chart-area" /> Forecast area</span>
              <span className="prediction-chart-footnote-end">* Forecast periods</span>
            </div>
          </Card>
        </section>

        <div className="prediction-two-column">
          <section className="prediction-section" aria-label="Prediction timeline">
            <SectionHeading title="Prediction timeline" description="Every step completed successfully" />
            <Card className="prediction-timeline-card">
              <Timeline />
            </Card>
          </section>
          <section className="prediction-section" aria-label="Model information">
            <SectionHeading title="Model information" description="Details about the model used for this forecast" />
            <div className="prediction-model-grid">
              {MODEL_DETAILS.map((item) => <ModelDetailCard key={item.label} item={item} />)}
            </div>
          </section>
        </div>

        <div className="prediction-two-column prediction-feature-row">
          <section className="prediction-section" aria-label="Feature importance">
            <SectionHeading
              title="Feature importance"
              description="Factors influencing the revenue prediction"
              action={<span className="prediction-section-tag">Contribution</span>}
            />
            <Card className="prediction-feature-card">
              <div className="prediction-feature-chart" role="img" aria-label="Feature importance horizontal bar chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={FEATURE_IMPORTANCE} layout="vertical" margin={{ top: 4, right: 22, left: 8, bottom: 4 }}>
                    <CartesianGrid stroke="#e9edf5" strokeDasharray="4 5" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 10, fill: '#7b8496' }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="feature" width={112} tick={{ fontSize: 11, fill: '#4b5563' }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Contribution']} cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }} />
                    <Bar dataKey="value" name="Contribution" fill="#7068ed" radius={[0, 6, 6, 0]} barSize={15} animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="prediction-feature-note"><BsInfoCircle aria-hidden="true" /> Percentages represent relative contribution to this forecast.</p>
            </Card>
          </section>
          <section className="prediction-section" aria-label="Prediction explanation">
            <SectionHeading title="Prediction explanation" description="A plain-language summary of the forecast" />
            <Card className="prediction-explanation-card">
              <div className="prediction-explanation-heading">
                <span><BsStars aria-hidden="true" /></span>
                <div><strong>What the forecast is telling us</strong><small>AI-generated explanation</small></div>
              </div>
              <p>Based on previous business trends, revenue is expected to increase by approximately <strong>21%</strong> in the upcoming quarter.</p>
              <ul>
                <li><BsArrowUpRight aria-hidden="true" /><span>The Electronics category continues to dominate sales.</span></li>
                <li><BsGraphUpArrow aria-hidden="true" /><span>Marketing expenditure has the strongest positive influence on revenue growth.</span></li>
                <li><BsPeople aria-hidden="true" /><span>Customer churn is expected to remain low at around 5%.</span></li>
              </ul>
              <div className="prediction-explanation-foot"><BsInfoCircle aria-hidden="true" /> This explanation is illustrative and based on sample data.</div>
            </Card>
          </section>
        </div>

        <section className="prediction-section" aria-label="Business recommendations">
          <SectionHeading title="Business recommendations" description="Suggested actions based on the prediction results" />
          <div className="prediction-recommendations-grid">
            {RECOMMENDATIONS.map((item) => <RecommendationCard key={item.title} item={item} />)}
          </div>
        </section>

        <div className="prediction-two-column">
          <section className="prediction-section" aria-label="Prediction confidence">
            <SectionHeading title="Prediction confidence" description="Confidence levels across key forecasts" />
            <Card className="prediction-confidence-card">
              <div className="prediction-confidence-summary">
                <span className="prediction-confidence-summary-icon"><BsSpeedometer2 aria-hidden="true" /></span>
                <div><strong>96%</strong><span>Overall confidence</span></div>
                <span className="prediction-confidence-good"><BsCheckCircleFill aria-hidden="true" /> High confidence</span>
              </div>
              <div className="prediction-confidence-list">
                {CONFIDENCE_SCORES.map((item) => <ConfidenceCard key={item.label} item={item} />)}
              </div>
            </Card>
          </section>
          <section className="prediction-section" aria-label="Business risks">
            <SectionHeading title="Business risks" description="Areas to keep on your radar" />
            <div className="prediction-risks-grid">
              {BUSINESS_RISKS.map((item) => <RiskCard key={item.title} item={item} />)}
            </div>
          </section>
        </div>

        <section className="prediction-section" aria-label="Prediction history">
          <SectionHeading
            title="Prediction history"
            description="Recent forecasts generated in this workspace"
            action={<button type="button" className="prediction-text-action">View history <span aria-hidden="true">→</span></button>}
          />
          <Card className="prediction-history-card">
            <div className="prediction-table-wrap">
              <table className="prediction-history-table">
                <thead>
                  <tr>
                    <th scope="col">Prediction</th>
                    <th scope="col">Date</th>
                    <th scope="col">Model</th>
                    <th scope="col">Confidence</th>
                    <th scope="col">Status</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PREDICTION_HISTORY.map((row) => (
                    <tr key={row.prediction}>
                      <td className="prediction-history-title">{row.prediction}</td>
                      <td>{row.date}</td>
                      <td>{row.model}</td>
                      <td><span className="prediction-confidence-pill">{row.confidence}</span></td>
                      <td><span className="prediction-completed-pill"><i /> {row.status}</span></td>
                      <td><button type="button" className="prediction-row-action" aria-label={`View ${row.prediction}`}><BsArrowUpRight aria-hidden="true" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        <section className="prediction-section" aria-label="Export prediction results">
          <SectionHeading title="Export results" description="Download or share your forecast with your team" />
          <div className="prediction-export-grid">
            {EXPORT_OPTIONS.map((item) => <ExportCard key={item.title} item={item} />)}
          </div>
        </section>

        <section className="prediction-api-card" aria-label="Future backend integration">
          <div className="prediction-api-heading">
            <span className="prediction-api-icon"><BsCodeSlash aria-hidden="true" /></span>
            <div>
              <span className="prediction-api-kicker">DEVELOPER PREVIEW</span>
              <h3>Future Backend Integration</h3>
              <p>These endpoints are placeholders for a future Spring Boot API connection.</p>
            </div>
            <span className="prediction-api-status"><i /> Waiting for Backend</span>
          </div>
          <div className="prediction-api-endpoints">
            {API_ENDPOINTS.map((endpoint) => (
              <div className="prediction-api-endpoint" key={endpoint.label}>
                <span>{endpoint.label}</span>
                <code><strong className={`prediction-method prediction-method-${endpoint.method.toLowerCase()}`}>{endpoint.method}</strong>{endpoint.path}</code>
              </div>
            ))}
          </div>
        </section>

        <div className="prediction-page-footnote">
          <BsCloudDownload aria-hidden="true" />
          <span>Prediction results are sample data for demonstration.</span>
          <span>Last generated {CURRENT_DATE}</span>
        </div>
      </div>
    </div>
  );
}

export default Predictions;
