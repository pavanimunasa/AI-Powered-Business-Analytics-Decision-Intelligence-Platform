import {
  BsBarChartLine,
  BsChatDots,
  BsCheck2Circle,
  BsCloudUpload,
  BsCpu,
  BsDownload,
  BsFileEarmarkBarGraph,
  BsFileEarmarkPlus,
  BsFileEarmarkSpreadsheet,
  BsFileEarmarkText,
  BsFolder2Open,
  BsGear,
  BsGraphUp,
  BsGrid,
  BsHdd,
  BsLightbulb,
  BsPieChart,
  BsServer
} from 'react-icons/bs';

export const SIDEBAR_MENU_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: BsGrid },
  { label: 'Upload Dataset', to: '/upload', icon: BsCloudUpload },
  { label: 'Dataset Summary', to: '/summary', icon: BsFileEarmarkSpreadsheet },
  { label: 'Visualizations', to: '/visualizations', icon: BsPieChart },
  { label: 'AI Insights', to: '/ai-insights', icon: BsLightbulb },
  { label: 'Predictions', to: '/predictions', icon: BsGraphUp },
  { label: 'Reports', to: '/reports', icon: BsFileEarmarkText },
  { label: 'Settings', to: '/settings', icon: BsGear }
];

export const DUMMY_NOTIFICATIONS = [
  {
    id: 1,
    title: 'sales.csv analysis ready',
    time: '5 mins ago'
  },
  {
    id: 2,
    title: 'New AI anomaly insight detected',
    time: '32 mins ago'
  },
  {
    id: 3,
    title: 'Weekly executive report generated',
    time: '2 hours ago'
  }
];

export const STATS_CARDS_DATA = [
  {
    title: 'Total Datasets',
    value: '18',
    description: 'Active CSV & Excel workspaces',
    icon: BsFolder2Open,
    tone: 'primary'
  },
  {
    title: 'Reports Generated',
    value: '52',
    description: 'Exported executive summaries',
    icon: BsFileEarmarkBarGraph,
    tone: 'secondary'
  },
  {
    title: 'AI Insights',
    value: '184',
    description: 'Automated patterns discovered',
    icon: BsLightbulb,
    tone: 'accent'
  },
  {
    title: 'Predictions',
    value: '96%',
    description: 'Average model confidence',
    icon: BsGraphUp,
    tone: 'success'
  }
];

export const QUICK_ACTIONS_DATA = [
  {
    title: 'Upload Dataset',
    description: 'Import CSV or Excel spreadsheets to start a new analysis.',
    buttonText: 'Upload',
    to: '/upload',
    icon: BsCloudUpload
  },
  {
    title: 'Generate Report',
    description: 'Compile KPIs and charts into a shareable executive brief.',
    buttonText: 'Create',
    to: '/reports',
    icon: BsFileEarmarkPlus
  },
  {
    title: 'Ask AI',
    description: 'Query your data in plain English and inspect instant answers.',
    buttonText: 'Explore',
    to: '/ai-insights',
    icon: BsChatDots
  },
  {
    title: 'Run Prediction',
    description: 'Forecast revenue, churn, or demand with ML models.',
    buttonText: 'Predict',
    to: '/predictions',
    icon: BsCpu
  },
  {
    title: 'Visualize Data',
    description: 'Build interactive line, bar, and distribution charts.',
    buttonText: 'Open Charts',
    to: '/visualizations',
    icon: BsBarChartLine
  },
  {
    title: 'Download Reports',
    description: 'Access recently exported PDF and presentation packs.',
    buttonText: 'Download',
    to: '/reports',
    icon: BsDownload
  }
];

export const RECENT_UPLOADS_DATA = [
  {
    name: 'sales.csv',
    date: 'Dec 14, 2026',
    rows: '42,850',
    status: 'Cleaned'
  },
  {
    name: 'customers.xlsx',
    date: 'Dec 13, 2026',
    rows: '18,420',
    status: 'Analyzed'
  },
  {
    name: 'employees.csv',
    date: 'Dec 11, 2026',
    rows: '3,190',
    status: 'Cleaned'
  },
  {
    name: 'finance.xlsx',
    date: 'Dec 09, 2026',
    rows: '27,640',
    status: 'Ready'
  },
  {
    name: 'marketing.csv',
    date: 'Dec 07, 2026',
    rows: '64,110',
    status: 'Analyzed'
  }
];

export const RECENT_ACTIVITY_DATA = [
  {
    id: 1,
    description: 'Dataset uploaded (sales.csv)',
    time: '10 mins ago',
    icon: BsCloudUpload
  },
  {
    id: 2,
    description: 'EDA completed on customers.xlsx',
    time: '45 mins ago',
    icon: BsCheck2Circle
  },
  {
    id: 3,
    description: 'AI Insight generated for Q4 revenue',
    time: '2 hours ago',
    icon: BsLightbulb
  },
  {
    id: 4,
    description: 'Prediction completed with 96% accuracy',
    time: 'Yesterday',
    icon: BsCpu
  },
  {
    id: 5,
    description: 'Business Report downloaded by Pavani',
    time: '2 days ago',
    icon: BsDownload
  }
];

export const SYSTEM_STATUS_DATA = [
  {
    label: 'AI Status',
    value: 'Online',
    tone: 'success',
    icon: BsCpu
  },
  {
    label: 'Database',
    value: 'Connected',
    tone: 'success',
    icon: BsServer
  },
  {
    label: 'Model',
    value: 'Ready',
    tone: 'primary',
    icon: BsCheck2Circle
  },
  {
    label: 'Storage',
    value: '82%',
    tone: 'warning',
    icon: BsHdd
  }
];

export const WEEKLY_UPLOADS_CHART = [
  { day: 'Mon', uploads: 4 },
  { day: 'Tue', uploads: 7 },
  { day: 'Wed', uploads: 5 },
  { day: 'Thu', uploads: 9 },
  { day: 'Fri', uploads: 12 },
  { day: 'Sat', uploads: 6 },
  { day: 'Sun', uploads: 8 }
];

export const MONTHLY_REPORTS_CHART = [
  { month: 'Jul', reports: 24 },
  { month: 'Aug', reports: 31 },
  { month: 'Sep', reports: 28 },
  { month: 'Oct', reports: 39 },
  { month: 'Nov', reports: 45 },
  { month: 'Dec', reports: 52 }
];

export const DATASET_TYPES_CHART = [
  { name: 'CSV', value: 58, color: '#6366F1' },
  { name: 'Excel', value: 32, color: '#8B5CF6' },
  { name: 'Other', value: 10, color: '#22C55E' }
];

export const UPCOMING_TASKS_DATA = [
  {
    id: 1,
    title: 'Upload New Dataset',
    due: 'Today, 4:00 PM',
    to: '/upload',
    priority: 'High'
  },
  {
    id: 2,
    title: 'Generate Weekly Report',
    due: 'Tomorrow',
    to: '/reports',
    priority: 'Medium'
  },
  {
    id: 3,
    title: 'Review AI Insights',
    due: 'Dec 16, 2026',
    to: '/ai-insights',
    priority: 'Medium'
  },
  {
    id: 4,
    title: 'Check Predictions',
    due: 'Dec 18, 2026',
    to: '/predictions',
    priority: 'Normal'
  }
];

export const USER_PROFILE_DATA = {
  initials: 'P',
  name: 'Pavani',
  email: 'pavani@insightiq.ai',
  role: 'Data Analyst',
  memberSince: '2026'
};
