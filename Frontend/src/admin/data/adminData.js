import {
  BsBell,
  BsBarChart,
  BsBoxArrowRight,
  BsCpu,
  BsDatabase,
  BsFileEarmarkBarGraph,
  BsGear,
  BsGrid,
  BsHeadset,
  BsPeople,
  BsShieldLock,
  BsCreditCard2Front,
  BsGraphUp,
} from 'react-icons/bs';

export const ADMIN_NAVIGATION = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: BsGrid },
  { label: 'Users', to: '/admin/users', icon: BsPeople },
  { label: 'Datasets', to: '/admin/datasets', icon: BsDatabase },
  { label: 'Reports', to: '/admin/reports', icon: BsFileEarmarkBarGraph },
  { label: 'Subscriptions', to: '/admin/subscriptions', icon: BsCreditCard2Front },
  { label: 'Payments', to: '/admin/payments', icon: BsBarChart },
  { label: 'Analytics', to: '/admin/analytics', icon: BsGraphUp },
  { label: 'AI Usage', to: '/admin/ai-usage', icon: BsCpu },
  { label: 'Support Tickets', to: '/admin/support', icon: BsHeadset },
  { label: 'Notifications', to: '/admin/notifications', icon: BsBell },
  { label: 'Roles & Permissions', to: '/admin/roles', icon: BsShieldLock },
  { label: 'Settings', to: '/admin/settings', icon: BsGear },
];

export const ADMIN_STATS = [
  { label: 'Total users', value: '12,480', change: '+8.4%', icon: BsPeople, tone: 'blue' },
  { label: 'Active users', value: '9,216', change: '+5.2%', icon: BsGraphUp, tone: 'green' },
  { label: 'New users today', value: '128', change: '+12.6%', icon: BsPeople, tone: 'violet' },
  { label: 'Total datasets', value: '38,942', change: '+6.1%', icon: BsDatabase, tone: 'cyan' },
  { label: 'Reports generated', value: '86,204', change: '+9.7%', icon: BsFileEarmarkBarGraph, tone: 'amber' },
  { label: 'Prediction requests', value: '24,891', change: '+14.2%', icon: BsGraphUp, tone: 'blue' },
  { label: 'AI requests today', value: '6,842', change: '+18.3%', icon: BsCpu, tone: 'violet' },
  { label: 'Monthly revenue', value: '$84,290', change: '+7.8%', icon: BsBarChart, tone: 'green' },
  { label: 'Annual revenue', value: '$962,480', change: '+11.2%', icon: BsBarChart, tone: 'green' },
  { label: 'Subscriptions', value: '3,486', change: '+4.6%', icon: BsCreditCard2Front, tone: 'cyan' },
  { label: 'Storage used', value: '6.8 TB', change: '68% of 10 TB', icon: BsDatabase, tone: 'amber' },
  { label: 'Server uptime', value: '99.98%', change: 'Last 30 days', icon: BsGrid, tone: 'green' },
];

export const SYSTEM_SERVICES = [
  { name: 'Backend Server', detail: 'API cluster · us-east-1', status: 'Operational', tone: 'success', latency: '42 ms' },
  { name: 'Database', detail: 'Primary cluster · 3 replicas', status: 'Operational', tone: 'success', latency: '18 ms' },
  { name: 'Python ML Service', detail: 'Inference pool · 12 workers', status: 'Operational', tone: 'success', latency: '186 ms' },
  { name: 'Gemini AI', detail: 'External provider', status: 'Degraded', tone: 'warning', latency: '1.4 s' },
  { name: 'Storage', detail: '6.8 TB of 10 TB allocated', status: 'Operational', tone: 'success', latency: '68%' },
  { name: 'REST APIs', detail: 'All regions · 99.98% uptime', status: 'Operational', tone: 'success', latency: '42 ms' },
];

export const MONTHLY_PLATFORM_DATA = [
  { month: 'Jul', users: 7200, revenue: 52, datasets: 18 },
  { month: 'Aug', users: 7900, revenue: 58, datasets: 21 },
  { month: 'Sep', users: 8350, revenue: 61, datasets: 24 },
  { month: 'Oct', users: 9400, revenue: 68, datasets: 27 },
  { month: 'Nov', users: 10800, revenue: 76, datasets: 31 },
  { month: 'Dec', users: 12480, revenue: 84, datasets: 39 },
];

export const DAILY_AI_USAGE = [
  { day: 'Mon', gemini: 5200, predictions: 2100 },
  { day: 'Tue', gemini: 6100, predictions: 2400 },
  { day: 'Wed', gemini: 5750, predictions: 2250 },
  { day: 'Thu', gemini: 6900, predictions: 2800 },
  { day: 'Fri', gemini: 7200, predictions: 3100 },
  { day: 'Sat', gemini: 4300, predictions: 1800 },
  { day: 'Sun', gemini: 3900, predictions: 1600 },
];

export const USER_ROWS = [
  { name: 'Olivia Rhye', email: 'olivia@acme.io', company: 'Acme Inc.', subscription: 'Enterprise', role: 'Analyst', status: 'Active', lastLogin: 'Today, 10:42 AM', initials: 'OR' },
  { name: 'Phoenix Baker', email: 'phoenix@orbit.co', company: 'Orbit Labs', subscription: 'Professional', role: 'Admin', status: 'Active', lastLogin: 'Today, 9:18 AM', initials: 'PB' },
  { name: 'Lana Steiner', email: 'lana@northstar.com', company: 'Northstar', subscription: 'Basic', role: 'Analyst', status: 'Active', lastLogin: 'Yesterday', initials: 'LS' },
  { name: 'Demi Wilkinson', email: 'demi@contoso.com', company: 'Contoso', subscription: 'Professional', role: 'Viewer', status: 'Pending', lastLogin: 'Dec 13, 2026', initials: 'DW' },
  { name: 'Candice Wu', email: 'candice@vertex.ai', company: 'Vertex AI', subscription: 'Enterprise', role: 'Analyst', status: 'Active', lastLogin: 'Dec 13, 2026', initials: 'CW' },
  { name: 'Natali Craig', email: 'natali@acme.io', company: 'Acme Inc.', subscription: 'Free', role: 'Viewer', status: 'Suspended', lastLogin: 'Dec 08, 2026', initials: 'NC' },
  { name: 'Drew Cano', email: 'drew@brightpath.com', company: 'BrightPath', subscription: 'Basic', role: 'Support', status: 'Active', lastLogin: 'Dec 12, 2026', initials: 'DC' },
  { name: 'Andi Lane', email: 'andi@orbit.co', company: 'Orbit Labs', subscription: 'Professional', role: 'Analyst', status: 'Active', lastLogin: 'Dec 11, 2026', initials: 'AL' },
];

export const DATASET_ROWS = [
  { name: 'Q4 Sales Performance', owner: 'Olivia Rhye', rows: '84,291', columns: '18', size: '24.8 MB', uploaded: 'Dec 14, 2026', status: 'Processed' },
  { name: 'Customer Churn 2026', owner: 'Phoenix Baker', rows: '32,810', columns: '24', size: '18.2 MB', uploaded: 'Dec 14, 2026', status: 'Processing' },
  { name: 'Marketing Campaigns', owner: 'Lana Steiner', rows: '12,483', columns: '16', size: '6.4 MB', uploaded: 'Dec 13, 2026', status: 'Processed' },
  { name: 'Retail Transactions', owner: 'Candice Wu', rows: '206,904', columns: '12', size: '52.1 MB', uploaded: 'Dec 12, 2026', status: 'Processed' },
  { name: 'Support Interactions', owner: 'Drew Cano', rows: '8,105', columns: '21', size: '4.8 MB', uploaded: 'Dec 11, 2026', status: 'Failed' },
  { name: 'Regional Forecast', owner: 'Andi Lane', rows: '41,226', columns: '14', size: '16.7 MB', uploaded: 'Dec 10, 2026', status: 'Processed' },
];

export const REPORT_ROWS = [
  { name: 'Q4 Executive Summary', owner: 'Olivia Rhye', created: 'Dec 14, 2026', downloads: 248, status: 'Published' },
  { name: 'Customer Retention Analysis', owner: 'Phoenix Baker', created: 'Dec 13, 2026', downloads: 184, status: 'Published' },
  { name: 'Regional Sales Forecast', owner: 'Lana Steiner', created: 'Dec 12, 2026', downloads: 92, status: 'Draft' },
  { name: 'Campaign ROI Review', owner: 'Candice Wu', created: 'Dec 10, 2026', downloads: 317, status: 'Published' },
  { name: 'Support Operations Weekly', owner: 'Drew Cano', created: 'Dec 09, 2026', downloads: 63, status: 'Archived' },
  { name: 'Product Adoption Trends', owner: 'Andi Lane', created: 'Dec 08, 2026', downloads: 141, status: 'Published' },
];

export const PAYMENT_ROWS = [
  { id: 'PAY-82941', customer: 'Acme Inc.', plan: 'Enterprise', amount: '$1,250.00', date: 'Dec 14, 2026', method: 'Visa ···· 4242', status: 'Succeeded' },
  { id: 'PAY-82940', customer: 'Orbit Labs', plan: 'Professional', amount: '$249.00', date: 'Dec 14, 2026', method: 'Mastercard ···· 8210', status: 'Succeeded' },
  { id: 'PAY-82939', customer: 'Northstar', plan: 'Basic', amount: '$79.00', date: 'Dec 13, 2026', method: 'Visa ···· 1066', status: 'Refunded' },
  { id: 'PAY-82938', customer: 'Vertex AI', plan: 'Enterprise', amount: '$1,250.00', date: 'Dec 13, 2026', method: 'Amex ···· 1109', status: 'Succeeded' },
  { id: 'PAY-82937', customer: 'BrightPath', plan: 'Professional', amount: '$249.00', date: 'Dec 12, 2026', method: 'Visa ···· 8831', status: 'Pending' },
  { id: 'PAY-82936', customer: 'Acme Inc.', plan: 'Basic', amount: '$79.00', date: 'Dec 12, 2026', method: 'Mastercard ···· 5501', status: 'Succeeded' },
];

export const SUPPORT_ROWS = [
  { id: 'IQ-4821', user: 'Demi Wilkinson', subject: 'Unable to export report to PDF', priority: 'High', status: 'Open', assignee: 'Maya Patel', created: 'Dec 14, 2026' },
  { id: 'IQ-4820', user: 'Andi Lane', subject: 'Dataset processing taking longer than usual', priority: 'Medium', status: 'In progress', assignee: 'Noah Kim', created: 'Dec 14, 2026' },
  { id: 'IQ-4819', user: 'Natali Craig', subject: 'Update billing contact details', priority: 'Low', status: 'Resolved', assignee: 'Maya Patel', created: 'Dec 13, 2026' },
  { id: 'IQ-4818', user: 'Phoenix Baker', subject: 'Question about AI usage limits', priority: 'Medium', status: 'Open', assignee: 'Ethan Chen', created: 'Dec 13, 2026' },
  { id: 'IQ-4817', user: 'Lana Steiner', subject: 'Invitation link expired', priority: 'Low', status: 'Resolved', assignee: 'Noah Kim', created: 'Dec 12, 2026' },
  { id: 'IQ-4816', user: 'Candice Wu', subject: 'Request additional workspace storage', priority: 'High', status: 'In progress', assignee: 'Ethan Chen', created: 'Dec 12, 2026' },
];

export const ROLE_CARDS = [
  { name: 'Super Admin', description: 'Full platform configuration and oversight.', users: 2, permissions: ['All platform access', 'Manage admins', 'Billing & plans', 'System configuration'], tone: 'violet' },
  { name: 'Admin', description: 'Manage users, workspaces, and platform content.', users: 8, permissions: ['Manage users', 'Manage datasets', 'View analytics', 'Manage support'], tone: 'blue' },
  { name: 'Support', description: 'Resolve customer requests and account issues.', users: 14, permissions: ['View users', 'Manage support tickets', 'View subscriptions'], tone: 'cyan' },
  { name: 'Analyst', description: 'Explore data and create reports for a workspace.', users: 642, permissions: ['Upload datasets', 'Create reports', 'Use AI insights'], tone: 'green' },
  { name: 'Viewer', description: 'Read-only access to shared workspace content.', users: 1_240, permissions: ['View dashboards', 'View shared reports'], tone: 'amber' },
];

export const ACTIVITY_FEED = [
  { title: 'New enterprise workspace created', detail: 'Acme Inc. · Olivia Rhye', time: '8 min ago', tone: 'blue' },
  { title: 'Payment successfully processed', detail: '$1,250.00 · Invoice INV-82941', time: '24 min ago', tone: 'green' },
  { title: 'Dataset processing completed', detail: 'Q4 Sales Performance · 84,291 rows', time: '42 min ago', tone: 'violet' },
  { title: 'Support ticket escalated', detail: 'IQ-4821 · High priority', time: '1 hour ago', tone: 'amber' },
];
