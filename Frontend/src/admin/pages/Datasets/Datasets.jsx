import { BsDatabase, BsDownload } from 'react-icons/bs';
import { DATASET_ROWS } from '../../data/adminData';
import { ActionMenu, AdminButton, PageHeader, PanelCard, StatusBadge } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import DataTable from '../../components/tables/AdminDataTable';
import '../adminPages.css';

const columns = [
  { key: 'name', label: 'Dataset', sortable: true, render: (row) => <span className="admin-record-name"><BsDatabase aria-hidden="true" /><strong>{row.name}</strong></span> },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'rows', label: 'Rows', sortable: true },
  { key: 'columns', label: 'Columns', sortable: true },
  { key: 'size', label: 'Size', sortable: true },
  { key: 'uploaded', label: 'Upload date', sortable: true },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (row) => <ActionMenu label={row.name} actions={['View details', 'Download', 'Delete']} /> },
];

function Datasets() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Data governance" title="Datasets" description="Monitor data assets, ingestion status, and storage usage." actions={<AdminButton icon={BsDownload}>Export inventory</AdminButton>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Total datasets" value="38,942" change="+6.1%" icon={BsDatabase} tone="blue" />
        <StatisticCard label="Processed" value="37,806" detail="97.1% success rate" icon={BsDatabase} tone="green" />
        <StatisticCard label="Processing" value="84" detail="Across 28 workspaces" icon={BsDatabase} tone="amber" />
        <StatisticCard label="Storage used" value="6.8 TB" detail="68% of 10 TB" icon={BsDatabase} tone="violet" />
      </div>
      <PanelCard title="Dataset inventory" description="Recent datasets uploaded to customer workspaces">
        <DataTable rows={DATASET_ROWS} columns={columns} searchPlaceholder="Search datasets or owners..." filterKey="status" filterLabel="All processing states" filterOptions={['Processed', 'Processing', 'Failed'].map((value) => ({ label: value, value }))} />
      </PanelCard>
    </div>
  );
}

export default Datasets;
