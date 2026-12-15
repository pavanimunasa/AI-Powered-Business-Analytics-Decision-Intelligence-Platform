import { BsDownload, BsPersonPlus, BsPeople, BsPersonCheck, BsPersonX } from 'react-icons/bs';
import { USER_ROWS } from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const columns = [
  {
    key: 'name',
    label: 'User',
    sortable: true,
    render: (row) => <span className="admin-person-cell"><span className="admin-avatar">{row.initials}</span><span>{row.name}<small>{row.email}</small></span></span>,
  },
  { key: 'company', label: 'Company', sortable: true },
  { key: 'subscription', label: 'Subscription', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'lastLogin', label: 'Last login', sortable: true },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.name} actions={['View', 'Edit', 'Suspend', 'Delete']} /> },
];

function Users() {
  return (
    <div className="admin-page">
      <PageHeader
        eyebrow="Workspace directory"
        title="Users"
        description="Review accounts, subscriptions, and activity across the platform."
        actions={<><AdminButton icon={BsDownload}>Export</AdminButton><AdminButton variant="primary" icon={BsPersonPlus}>Invite user</AdminButton></>}
      />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Total users" value="12,480" change="+8.4%" tone="blue" icon={BsPeople} />
        <StatisticCard label="Active this month" value="9,216" change="+5.2%" tone="green" icon={BsPersonCheck} />
        <StatisticCard label="Pending invitations" value="184" detail="Across 76 workspaces" tone="amber" icon={BsPersonPlus} />
        <StatisticCard label="Suspended" value="32" change="-4.1%" tone="violet" icon={BsPersonX} />
      </div>
      <PanelCard title="All users" description="Manage user records and account status">
        <DataTable
          rows={USER_ROWS}
          columns={columns}
          searchPlaceholder="Search name, email, or company..."
          filterKey="status"
          filterLabel="All statuses"
          filterOptions={['Active', 'Pending', 'Suspended'].map((value) => ({ label: value, value }))}
        />
      </PanelCard>
    </div>
  );
}

export default Users;
