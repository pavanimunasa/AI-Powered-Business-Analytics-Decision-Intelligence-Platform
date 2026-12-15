import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BsCpu, BsClockHistory, BsLightningCharge, BsGraphUp } from 'react-icons/bs';
import { DAILY_AI_USAGE } from '../../data/adminData';
import { PageHeader, PanelCard } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import ChartCard from '../../components/charts/ChartCard';
import '../adminPages.css';

function AIUsage() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="AI operations" title="AI usage" description="Track model requests, throughput, response times, and token consumption." actions={<select className="admin-period-select" aria-label="AI usage period"><option>Last 7 days</option><option>Last 30 days</option><option>This quarter</option></select>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Gemini requests" value="42,816" change="+18.3%" icon={BsCpu} tone="violet" />
        <StatisticCard label="Prediction requests" value="24,891" change="+14.2%" icon={BsGraphUp} tone="blue" />
        <StatisticCard label="Average response time" value="1.24 s" change="-8.6%" icon={BsClockHistory} tone="green" />
        <StatisticCard label="Tokens this month" value="18.6 M" detail="72% of monthly quota" icon={BsLightningCharge} tone="amber" />
      </div>
      <div className="admin-grid admin-grid-charts">
        <ChartCard title="Daily AI requests" description="Gemini and prediction requests over the last week">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DAILY_AI_USAGE} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <defs><linearGradient id="ai-requests-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c3aed" stopOpacity={0.2} /><stop offset="100%" stopColor="#7c3aed" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip />
              <Area type="monotone" dataKey="gemini" name="Gemini requests" stroke="#7c3aed" fill="url(#ai-requests-area)" strokeWidth={2.4} /><Area type="monotone" dataKey="predictions" name="Predictions" stroke="#0ea5e9" fill="#e0f2fe" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer></div>
        </ChartCard>
        <ChartCard title="Request volume" description="Daily requests by service">
          <div className="admin-chart-wrap admin-chart-tall"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={DAILY_AI_USAGE} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip />
              <Bar dataKey="gemini" name="Gemini" fill="#7c3aed" radius={[5, 5, 0, 0]} /><Bar dataKey="predictions" name="Predictions" fill="#0ea5e9" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </ChartCard>
      </div>
      <div className="admin-grid admin-grid-bottom">
        <PanelCard title="Model service usage" description="Requests and average service response">
          <div className="admin-usage-service-list">
            <div><span className="admin-service-icon"><BsCpu /></span><span><strong>Gemini AI API</strong><small>42,816 requests · 18.6M tokens</small></span><b>1.24 s</b></div>
            <div><span className="admin-service-icon"><BsGraphUp /></span><span><strong>Prediction service</strong><small>24,891 requests · 99.3% success</small></span><b>186 ms</b></div>
            <div><span className="admin-service-icon"><BsLightningCharge /></span><span><strong>Embedding pipeline</strong><small>8,402 requests · 98.9% success</small></span><b>342 ms</b></div>
          </div>
        </PanelCard>
        <PanelCard title="Usage limits" description="Current plan allowance">
          <div className="admin-quota"><div><span>Gemini token quota</span><strong>72%</strong></div><progress value="72" max="100">72%</progress><small>18.6M of 25M tokens used this month</small></div>
          <div className="admin-quota"><div><span>Prediction requests</span><strong>61%</strong></div><progress value="61" max="100">61%</progress><small>24,891 of 40,000 requests used</small></div>
        </PanelCard>
      </div>
    </div>
  );
}

export default AIUsage;
