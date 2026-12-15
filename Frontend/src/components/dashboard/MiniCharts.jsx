import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import Card from '../common/Card/Card';
import {
  DATASET_TYPES_CHART,
  MONTHLY_REPORTS_CHART,
  WEEKLY_UPLOADS_CHART
} from './dashboardData';
import './MiniCharts.css';

function MiniCharts() {
  return (
    <section className="mini-charts-section" aria-label="Mini analytics">
      <div className="dash-section-heading">
        <h2 className="dash-section-title">Mini Analytics</h2>
        <span className="dash-section-subtitle">
          Snapshot of upload trends, reporting output, and file distribution
        </span>
      </div>

      <div className="mini-charts-grid">
        <Card
          title="Weekly Dataset Uploads"
          subtitle="Last 7 days activity"
          className="mini-chart-card"
        >
          <div className="mini-chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WEEKLY_UPLOADS_CHART}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} width={28} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="uploads"
                  stroke="#6366F1"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: '#6366F1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Monthly Reports"
          subtitle="Generated over 6 months"
          className="mini-chart-card"
        >
          <div className="mini-chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_REPORTS_CHART}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} width={28} />
                <Tooltip />
                <Bar dataKey="reports" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Dataset Types"
          subtitle="Share by file format"
          className="mini-chart-card"
        >
          <div className="mini-chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DATASET_TYPES_CHART}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={70}
                  paddingAngle={4}
                >
                  {DATASET_TYPES_CHART.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mini-chart-legend">
            {DATASET_TYPES_CHART.map((entry) => (
              <span key={entry.name} className="mini-chart-legend-item">
                <span
                  className={`mini-chart-dot mini-chart-dot-${entry.name.toLowerCase()}`}
                  aria-hidden="true"
                />
                <span>
                  {entry.name} ({entry.value}%)
                </span>
              </span>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

export default MiniCharts;
