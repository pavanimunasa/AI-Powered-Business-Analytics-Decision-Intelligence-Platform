import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BsArrowUpRight, BsLightningCharge, BsPlusLg } from 'react-icons/bs';
import {
  ACTIVITY_FEED,
  ADMIN_STATS,
  MONTHLY_PLATFORM_DATA,
  SYSTEM_SERVICES,
  USER_ROWS,
} from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import ChartCard from '../../components/charts/ChartCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const PLAN_DISTRIBUTION = [
  { name: 'Enterprise', value: 18, color: '#2563eb' },
  { name: 'Professional', value: 35, color: '#0ea5e9' },
  { name: 'Basic', value: 28, color: '#7c3aed' },
  { name: 'Free', value: 19, color: '#d0d5dd' },
];

const recentUsersColumns = [
  {
    key: 'name',
    label: 'User',
    sortable: true,
    render: (row) => (
      <span className="admin-person-cell">
        <span className="admin-avatar">{row.initials}</span>
        <span>{row.name}<small>{row.email}</small></span>
      </span>
    ),
  },
  { key: 'company', label: 'Company', sortable: true },
  { key: 'subscription', label: 'Plan' },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.name} actions={['View profile', 'Edit user']} /> },
];

function AdminDashboard() {
  return (
    <div className="admin-page admin-dashboard-page">
      <PageHeader
        eyebrow="Monday, December 14, 2026"
        title="Platform overview"
        description="Monitor your users, usage, and platform health from one place."
        actions={<AdminButton variant="primary" icon={BsPlusLg}>Add user</AdminButton>}
      />

      <section className="admin-stats-grid" aria-label="Platform summary metrics">
        {ADMIN_STATS.map((stat) => <StatisticCard key={stat.label} {...stat} />)}
      </section>

      <div className="admin-grid admin-grid-charts">
        <ChartCard title="Platform growth" description="User and dataset growth over the last six months">
          <div className="admin-chart-wrap admin-chart-tall">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_PLATFORM_DATA} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="admin-users-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="admin-datasets-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#667085' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#667085' }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="users" name="Users" stroke="#2563eb" strokeWidth={2.5} fill="url(#admin-users-fill)" />
                <Area type="monotone" dataKey="datasets" name="Datasets (hundreds)" stroke="#0ea5e9" strokeWidth={2} fill="url(#admin-datasets-fill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Subscription mix" description="Distribution across active plans" className="admin-plan-chart-panel">
          <div className="admin-chart-wrap admin-chart-donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PLAN_DISTRIBUTION} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="82%" paddingAngle={3}>
                  {PLAN_DISTRIBUTION.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={32} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="admin-plan-total"><strong>3,486</strong><span>active subscriptions</span></div>
        </ChartCard>
      </div>

      <div className="admin-grid admin-grid-bottom">
        <PanelCard
          title="System status"
          description="Live overview of connected services"
          action={<Link className="admin-inline-link" to="/admin/settings">View settings</Link>}
        >
          <ul className="admin-service-list">
            {SYSTEM_SERVICES.map((service) => (
              <li key={service.name}>
                <span className="admin-service-icon" aria-hidden="true"><BsLightningCharge /></span>
                <span className="admin-service-copy"><strong>{service.name}</strong><small>{service.detail}</small></span>
                <span className="admin-service-latency">{service.latency}</span>
                <StatusBadge status={service.status} tone={service.tone} />
              </li>
            ))}
          </ul>
        </PanelCard>

        <PanelCard title="Recent activity" description="Latest events across your platform" action={<Link className="admin-inline-link" to="/admin/analytics">View analytics</Link>}>
          <ol className="admin-activity-list">
            {ACTIVITY_FEED.map((activity) => (
              <li key={activity.title}>
                <span className={`admin-activity-marker admin-activity-${activity.tone}`} aria-hidden="true" />
                <div><strong>{activity.title}</strong><small>{activity.detail}</small><time>{activity.time}</time></div>
              </li>
            ))}
          </ol>
        </PanelCard>
      </div>

      <PanelCard title="Recently joined users" description="Latest accounts across all workspaces" action={<Link className="admin-inline-link" to="/admin/users">View all users <BsArrowUpRight aria-hidden="true" /></Link>}>
        <DataTable
          rows={USER_ROWS.slice(0, 5)}
          columns={recentUsersColumns}
          searchPlaceholder="Search recent users..."
          pageSize={5}
        />
      </PanelCard>
    </div>
  );
}

export default AdminDashboard;
