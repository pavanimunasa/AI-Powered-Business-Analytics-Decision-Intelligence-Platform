import { BsArrowRepeat, BsCheck2Circle, BsCreditCard2Front, BsPeople } from 'react-icons/bs';
import { AdminButton, PageHeader, PanelCard } from '../../components/common/AdminUI';
import StatisticCard from '../../components/cards/StatisticCard';
import '../adminPages.css';

const plans = [
  { name: 'Free', price: '$0', interval: 'forever', subscribers: '1,284', description: 'For individuals exploring data analytics.', features: ['3 datasets', '5 AI requests / day', 'Basic reports'], tone: 'gray' },
  { name: 'Basic', price: '$79', interval: 'per month', subscribers: '984', description: 'For small teams getting started.', features: ['25 datasets', '500 AI requests / month', 'Scheduled reports'], tone: 'blue' },
  { name: 'Professional', price: '$249', interval: 'per month', subscribers: '876', description: 'For growing teams that need more insight.', features: ['Unlimited datasets', '5,000 AI requests / month', 'Advanced analytics'], tone: 'violet', popular: true },
  { name: 'Enterprise', price: 'Custom', interval: 'annual contract', subscribers: '342', description: 'For organizations with advanced requirements.', features: ['Dedicated workspaces', 'Custom AI limits', 'Priority support'], tone: 'navy' },
];

function Subscriptions() {
  return (
    <div className="admin-page">
      <PageHeader eyebrow="Revenue management" title="Subscriptions" description="Review plan performance, renewals, and subscriber health." actions={<AdminButton variant="primary">Manage plans</AdminButton>} />
      <div className="admin-stats-grid admin-stats-compact">
        <StatisticCard label="Total subscribers" value="3,486" change="+4.6%" icon={BsPeople} tone="blue" />
        <StatisticCard label="Monthly recurring revenue" value="$84,290" change="+7.8%" icon={BsCreditCard2Front} tone="green" />
        <StatisticCard label="Renewals this month" value="412" detail="96.2% renewal rate" icon={BsArrowRepeat} tone="violet" />
        <StatisticCard label="Expired plans" value="28" change="-8.1%" icon={BsCheck2Circle} tone="amber" />
      </div>
      <section className="admin-plan-grid" aria-label="Subscription plans">
        {plans.map((plan) => (
          <article className={`admin-plan-card admin-plan-${plan.tone}${plan.popular ? ' admin-plan-popular' : ''}`} key={plan.name}>
            {plan.popular && <span className="admin-plan-popular-label">Most popular</span>}
            <div className="admin-plan-heading"><h2>{plan.name}</h2><span>{plan.subscribers} subscribers</span></div>
            <p>{plan.description}</p>
            <div className="admin-plan-price"><strong>{plan.price}</strong><span>{plan.interval}</span></div>
            <ul>{plan.features.map((feature) => <li key={feature}><BsCheck2Circle aria-hidden="true" />{feature}</li>)}</ul>
            <AdminButton>View plan details</AdminButton>
          </article>
        ))}
      </section>
      <PanelCard title="Subscription overview" description="Plan distribution and renewal performance">
        <div className="admin-subscription-overview">
          <div><span className="admin-overview-label">Annual recurring revenue</span><strong>$962,480</strong><small>+11.2% compared to last year</small></div>
          <div><span className="admin-overview-label">Average revenue per account</span><strong>$24.18</strong><small>Across paid workspaces</small></div>
          <div><span className="admin-overview-label">Churn rate</span><strong>2.4%</strong><small>Down 0.6% this quarter</small></div>
        </div>
      </PanelCard>
    </div>
  );
}

export default Subscriptions;
