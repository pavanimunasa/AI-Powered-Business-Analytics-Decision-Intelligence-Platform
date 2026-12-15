import { useNavigate } from 'react-router-dom';
import { BsArrowRight, BsClock } from 'react-icons/bs';
import Card from '../common/Card/Card';
import { UPCOMING_TASKS_DATA } from './dashboardData';
import './UpcomingTasks.css';

function UpcomingTasks() {
  const navigate = useNavigate();

  return (
    <Card
      title="Upcoming Tasks"
      subtitle="Scheduled reminders for your analytics pipeline"
      className="upcoming-tasks-card"
    >
      <div className="upcoming-tasks-list">
        {UPCOMING_TASKS_DATA.map((task) => (
          <button
            key={task.id}
            type="button"
            className="upcoming-task-item"
            onClick={() => navigate(task.to)}
          >
            <div className="upcoming-task-main">
              <span className="upcoming-task-title">{task.title}</span>
              <span className="upcoming-task-due">
                <BsClock aria-hidden="true" />
                <span>{task.due}</span>
              </span>
            </div>
            <div className="upcoming-task-right">
              <span
                className={`upcoming-task-priority upcoming-task-priority-${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </span>
              <BsArrowRight className="upcoming-task-arrow" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

export default UpcomingTasks;
