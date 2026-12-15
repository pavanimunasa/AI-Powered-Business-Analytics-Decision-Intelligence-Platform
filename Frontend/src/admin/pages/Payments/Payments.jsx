import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BsDownload, BsCreditCard2Front, BsCurrencyDollar, BsArrowRepeat } from 'react-icons/bs';
import { PAYMENT_ROWS } from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import ChartCard from '../../components/charts/ChartCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const revenue = [
  { month: 'Jul', amount: 52 }, { month: 'Aug', amount: 58 }, { month: 'Sep', amount: 61 },
  { month: 'Oct', amount: 68 }, { month: 'Nov', amount: 76 }, { month: 'Dec', amount: 84 },
];

const columns = [
  { key: 'id', label: 'Payment ID', sortable: true },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'plan', label: 'Plan' },
  { key: 'amount', label: 'Amount', sortable: true },
  { key: 'date', label: 'Date', sortable: true },
  { key: 'method', label: 'Payment method' },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.id} actions={['View receipt', 'Refund']} /> },
];

function Payments() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Billing operations" title="Payments" description="Monitor revenue, transactions, invoices, and refunds." actions={<AdminButton icon={BsDownload}>Export transactions</AdminButton>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Monthly revenue" value="$84,290" change="+7.8%" icon={BsCurrencyDollar} tone="green" />
        <StatisticCard label="Annual revenue" value="$962,480" change="+11.2%" icon={BsCurrencyDollar} tone="blue" />
        <StatisticCard label="Successful payments" value="3,418" detail="98.6% success rate" icon={BsCreditCard2Front} tone="violet" />
        <StatisticCard label="Refunds this month" value="$2,840" detail="12 transactions" icon={BsArrowRepeat} tone="amber" />
      </div>
      <div className="admin-grid admin-grid-charts">
        <ChartCard title="Revenue" description="Monthly recurring revenue · USD thousands">
          <div className="admin-chart-wrap admin-chart-tall">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f6" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#667085' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#667085' }} />
                <Tooltip />
                <Bar dataKey="amount" name="Revenue ($K)" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
        <PanelCard title="Billing snapshot" description="Invoices and payment health">
          <div className="admin-billing-snapshot">
            <div><span>Open invoices</span><strong>86</strong><small>$24,680 outstanding</small></div>
            <div><span>Past due</span><strong>14</strong><small>$4,920 requires follow-up</small></div>
            <div><span>Refunds requested</span><strong>3</strong><small>Average review: 1.2 days</small></div>
          </div>
          <AdminButton variant="secondary">Review invoices</AdminButton>
        </PanelCard>
      </div>
      <PanelCard title="Recent transactions" description="Latest payments across all plans">
        <DataTable rows={PAYMENT_ROWS} columns={columns} searchPlaceholder="Search ID, customer, or plan..." filterKey="status" filterLabel="All payment statuses" filterOptions={['Succeeded', 'Pending', 'Refunded'].map((value) => ({ label: value, value }))} />
      </PanelCard>
    </div>
  );
}

export default Payments;
