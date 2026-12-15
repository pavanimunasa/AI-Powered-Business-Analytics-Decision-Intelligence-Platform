import { BsHeadset, BsClockHistory, BsExclamationCircle } from 'react-icons/bs';
import { SUPPORT_ROWS } from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const columns = [
  { key: 'id', label: 'Ticket ID', sortable: true, render: (row) => <strong className="admin-ticket-id">{row.id}</strong> },
  { key: 'user', label: 'User', sortable: true },
  { key: 'subject', label: 'Subject', sortable: true },
  { key: 'priority', label: 'Priority', render: (row) => <StatusBadge status={row.priority} /> },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'assignee', label: 'Assigned to', sortable: true },
  { key: 'created', label: 'Created date', sortable: true },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.id} actions={['View ticket', 'Assign', 'Resolve']} /> },
];

function Support() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Customer experience" title="Support tickets" description="Prioritize customer requests and review support team workload." actions={<AdminButton variant="primary">Open support inbox</AdminButton>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Open tickets" value="48" change="-6.2%" icon={BsHeadset} tone="blue" />
        <StatisticCard label="High priority" value="7" detail="Needs attention" icon={BsExclamationCircle} tone="amber" />
        <StatisticCard label="Avg. first response" value="1.8 hrs" change="-12.4%" icon={BsClockHistory} tone="green" />
        <StatisticCard label="Resolved this week" value="216" change="+8.9%" icon={BsHeadset} tone="violet" />
      </div>
      <PanelCard title="All tickets" description="Customer requests across all workspaces">
        <DataTable rows={SUPPORT_ROWS} columns={columns} searchPlaceholder="Search ticket, user, or subject..." filterKey="status" filterLabel="All ticket statuses" filterOptions={['Open', 'In progress', 'Resolved'].map((value) => ({ label: value, value }))} />
      </PanelCard>
    </div>
  );
}

export default Support;
