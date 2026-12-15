import { PanelCard } from '../common/AdminUI';

function ChartCard({ title, description, action, className = '', children }) {
  return (
    <PanelCard
      title={title}
      description={description}
      action={action}
      className={['admin-chart-card', className].filter(Boolean).join(' ')}
    >
      {children}
    </PanelCard>
  );
}

export default ChartCard;
