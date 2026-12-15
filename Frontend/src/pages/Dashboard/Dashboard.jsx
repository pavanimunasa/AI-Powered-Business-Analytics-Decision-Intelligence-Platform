import DashboardHeader from '../../components/dashboard/DashboardHeader';
import WelcomeCard from '../../components/dashboard/WelcomeCard';
import StatsCards from '../../components/dashboard/StatsCards';
import MiniCharts from '../../components/dashboard/MiniCharts';
import QuickActions from '../../components/dashboard/QuickActions';
import RecentUploads from '../../components/dashboard/RecentUploads';
import ProfileCard from '../../components/dashboard/ProfileCard';
import UpcomingTasks from '../../components/dashboard/UpcomingTasks';
import RecentActivity from '../../components/dashboard/RecentActivity';
import SystemStatus from '../../components/dashboard/SystemStatus';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-page">
      <DashboardHeader />

      <div className="dashboard-workspace-grid">
        <div className="dashboard-primary-column">
          <WelcomeCard />
          <StatsCards />
          <MiniCharts />
          <QuickActions />
          <RecentUploads />
        </div>

        <aside
          className="dashboard-right-panel"
          aria-label="Workspace summary and status"
        >
          <ProfileCard />
          <UpcomingTasks />
          <RecentActivity />
          <SystemStatus />
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
