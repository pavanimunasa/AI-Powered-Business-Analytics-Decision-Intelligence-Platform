import {
  BsBriefcase,
  BsCart,
  BsCheckCircleFill,
  BsCloudUpload,
  BsCpu,
  BsFileEarmarkBarGraph,
  BsHeart,
  BsMegaphone,
  BsPeople,
  BsPieChart,
  BsWallet2
} from 'react-icons/bs';

export const DUMMY_SELECTED_FILE = {
  name: 'sales_data_2026.csv',
  size: '2.3 MB',
  status: 'Ready to Upload',
  fileType: 'CSV'
};

export const DUMMY_PREVIEW_ROWS = [
  {
    orderId: 'ORD-10421',
    region: 'North America',
    category: 'Enterprise SaaS',
    revenue: '$14,200',
    date: '2026-12-01'
  },
  {
    orderId: 'ORD-10422',
    region: 'Europe',
    category: 'Analytics Pro',
    revenue: '$8,750',
    date: '2026-12-02'
  },
  {
    orderId: 'ORD-10423',
    region: 'Asia Pacific',
    category: 'Starter Plan',
    revenue: '$3,490',
    date: '2026-12-03'
  }
];

export const DATASET_INFO_ITEMS = [
  { label: 'Dataset Name', value: 'sales_data.csv' },
  { label: 'Rows', value: '10,452' },
  { label: 'Columns', value: '18' },
  { label: 'Missing Values', value: '132' },
  { label: 'Duplicate Rows', value: '8' },
  { label: 'Estimated Processing Time', value: '15 Seconds' }
];

export const UPLOAD_GUIDELINES_ITEMS = [
  'Accepted File Types: CSV, Excel (.xls), Excel (.xlsx)',
  'Maximum File Size: 50 MB per dataset upload',
  'Ensure first row contains column names.',
  'Avoid password-protected files.',
  'Keep data clean for better AI analysis.'
];

export const SUPPORTED_DATASET_EXAMPLES = [
  {
    title: 'Sales Dataset',
    description: 'Order transactions, revenue trends, and regional product demand.',
    icon: BsCart
  },
  {
    title: 'Customer Dataset',
    description: 'Demographics, retention cohorts, and lifetime value metrics.',
    icon: BsPeople
  },
  {
    title: 'Employee Dataset',
    description: 'Workforce headcount, department distribution, and attrition.',
    icon: BsBriefcase
  },
  {
    title: 'Marketing Dataset',
    description: 'Campaign spend, channel attribution, and conversion funnels.',
    icon: BsMegaphone
  },
  {
    title: 'Healthcare Dataset',
    description: 'Clinical operational metrics, scheduling, and utilization logs.',
    icon: BsHeart
  },
  {
    title: 'Finance Dataset',
    description: 'Cash flow statements, margin breakdowns, and budget variance.',
    icon: BsWallet2
  }
];

export const RECENTLY_UPLOADED_DATASETS = [
  {
    name: 'sales.csv',
    date: 'Dec 14, 2026',
    rows: '10,452',
    status: 'Completed'
  },
  {
    name: 'customers.xlsx',
    date: 'Dec 13, 2026',
    rows: '18,420',
    status: 'Completed'
  },
  {
    name: 'employees.csv',
    date: 'Dec 11, 2026',
    rows: '3,190',
    status: 'Ready'
  },
  {
    name: 'marketing.csv',
    date: 'Dec 09, 2026',
    rows: '27,640',
    status: 'Completed'
  },
  {
    name: 'finance.csv',
    date: 'Dec 07, 2026',
    rows: '64,110',
    status: 'Processing'
  }
];

export const QUICK_TIPS_DATA = [
  'Use CSV for faster processing.',
  'Ensure column names are meaningful.',
  'Remove unnecessary empty columns.',
  'Keep numerical values consistent.'
];

export const UPLOAD_ACTIVITY_TIMELINE = [
  {
    id: 1,
    description: 'Dataset uploaded successfully',
    timestamp: 'Just now',
    icon: BsCloudUpload
  },
  {
    id: 2,
    description: 'Report generated',
    timestamp: '18 mins ago',
    icon: BsFileEarmarkBarGraph
  },
  {
    id: 3,
    description: 'AI analysis completed',
    timestamp: '1 hour ago',
    icon: BsCheckCircleFill
  },
  {
    id: 4,
    description: 'Charts created',
    timestamp: '3 hours ago',
    icon: BsPieChart
  },
  {
    id: 5,
    description: 'Prediction completed',
    timestamp: 'Yesterday',
    icon: BsCpu
  }
];
