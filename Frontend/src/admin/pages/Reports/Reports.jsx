import { BsDownload, BsFileEarmarkText } from 'react-icons/bs';
import { REPORT_ROWS } from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const columns = [
  { key: 'name', label: 'Report', sortable: true, render: (row) => <span className="admin-record-name"><BsFileEarmarkText aria-hidden="true" /><strong>{row.name}</strong></span> },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'created', label: 'Created date', sortable: true },
  { key: 'downloads', label: 'Downloads', sortable: true },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.name} actions={['Preview', 'Download', 'Archive']} /> },
];

function Reports() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Content management" title="Reports" description="Review generated reports, distribution, and download activity." actions={<AdminButton icon={BsDownload}>Export reports</AdminButton>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Reports generated" value="86,204" change="+9.7%" icon={BsFileEarmarkText} tone="blue" />
        <StatisticCard label="Published" value="79,620" detail="92.4% of total" icon={BsFileEarmarkText} tone="green" />
        <StatisticCard label="Downloads this month" value="24,816" change="+14.3%" icon={BsDownload} tone="violet" />
        <StatisticCard label="Draft reports" value="184" detail="Awaiting review" icon={BsFileEarmarkText} tone="amber" />
      </div>
      <PanelCard title="All reports" description="Recently created reports across customer workspaces">
        <DataTable rows={REPORT_ROWS} columns={columns} searchPlaceholder="Search report or owner..." filterKey="status" filterLabel="All report statuses" filterOptions={['Published', 'Draft', 'Archived'].map((value) => ({ label: value, value }))} />
      </PanelCard>
    </div>
  );
}

export default Reports;
