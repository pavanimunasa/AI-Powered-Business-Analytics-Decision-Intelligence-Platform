import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BsDatabase, BsFileEarmarkText, BsGraphUp, BsPeople } from 'react-icons/bs';
import { MONTHLY_PLATFORM_DATA } from '../../data/adminData';
import { PageHeader, PanelCard } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import ChartCard from '../../components/charts/ChartCard';
import '../adminPages.css';

const activityData = [
  { month: 'Jul', reports: 4100, predictions: 2100 },
  { month: 'Aug', reports: 4600, predictions: 2350 },
  { month: 'Sep', reports: 5200, predictions: 2800 },
  { month: 'Oct', reports: 6100, predictions: 3400 },
  { month: 'Nov', reports: 6900, predictions: 3900 },
  { month: 'Dec', reports: 7800, predictions: 4600 },
];

function Analytics() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Platform intelligence" title="Analytics" description="Understand adoption, engagement, and product growth over time." actions={<select className="admin-period-select" aria-label="Analytics date range"><option>Last 6 months</option><option>Last 30 days</option><option>This year</option></select>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="New users" value="1,284" change="+18.6%" icon={BsPeople} tone="blue" />
        <StatisticCard label="Monthly growth" value="12.4%" change="+2.1%" icon={BsGraphUp} tone="green" />
        <StatisticCard label="Datasets uploaded" value="4,892" change="+9.3%" icon={BsDatabase} tone="violet" />
        <StatisticCard label="Predictions run" value="24,891" change="+14.2%" icon={BsGraphUp} tone="amber" />
      </div>
      <div className="admin-grid admin-analytics-grid">
        <ChartCard title="User growth" description="Monthly registered users">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_PLATFORM_DATA} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <defs><linearGradient id="analytics-user-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.22} /><stop offset="100%" stopColor="#2563eb" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip />
              <Area type="monotone" dataKey="users" name="Users" stroke="#2563eb" fill="url(#analytics-user-area)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer></div>
        </ChartCard>
        <ChartCard title="Revenue growth" description="Monthly revenue · USD thousands">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <LineChart data={MONTHLY_PLATFORM_DATA} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip />
              <Line type="monotone" dataKey="revenue" name="Revenue ($K)" stroke="#12b76a" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer></div>
        </ChartCard>
        <ChartCard title="Reports and predictions" description="Monthly completed requests">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Legend />
              <Bar dataKey="reports" name="Reports" fill="#2563eb" radius={[5, 5, 0, 0]} /><Bar dataKey="predictions" name="Predictions" fill="#7c3aed" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </ChartCard>
        <ChartCard title="Dataset activity" description="New datasets ingested by month">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_PLATFORM_DATA} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip />
              <Area type="monotone" dataKey="datasets" name="Datasets (hundreds)" stroke="#0e9f9a" fill="#ccfbf1" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer></div>
        </ChartCard>
      </div>
      <PanelCard title="Metric definitions" description="All values shown are representative platform demo data">
        <div className="admin-note-grid">
          <span><BsPeople aria-hidden="true" /><strong>New users</strong><small>Accounts created during the selected period.</small></span>
          <span><BsFileEarmarkText aria-hidden="true" /><strong>Reports generated</strong><small>Completed report export jobs across workspaces.</small></span>
          <span><BsDatabase aria-hidden="true" /><strong>Datasets uploaded</strong><small>Successful ingestion events, excluding retries.</small></span>
          <span><BsGraphUp aria-hidden="true" /><strong>Predictions</strong><small>Completed inference requests across active models.</small></span>
        </div>
      </PanelCard>
    </div>
  );
}

export default Analytics;
