import {
  BsBarChart,
  BsCalendar3,
  BsCheckCircleFill,
  BsColumnsGap,
  BsCpu,
  BsExclamationTriangle,
  BsFileEarmarkSpreadsheet,
  BsFileText,
  BsFunnel,
  BsGraphUp,
  BsHash,
  BsInfoCircle,
  BsLayers,
  BsLightbulb,
  BsPieChart,
  BsServer,
  BsShieldCheck,
  BsTable,
  BsToggleOn,
  BsType
} from 'react-icons/bs';

export const DATASET_OVERVIEW_META = [
  { label: 'Dataset Name', value: 'sales_data_2026.csv', icon: BsFileEarmarkSpreadsheet },
  { label: 'Uploaded Date', value: '14 Dec 2026', icon: BsCalendar3 },
  { label: 'File Type', value: 'CSV', icon: BsFileText },
  { label: 'Dataset Size', value: '2.4 MB', icon: BsServer },
  { label: 'Total Rows', value: '10,452', icon: BsTable },
  { label: 'Total Columns', value: '18', icon: BsColumnsGap },
  { label: 'Dataset Status', value: 'Ready for Analysis', icon: BsCheckCircleFill, isBadge: true }
];

export const SUMMARY_STATISTICS = [
  {
    title: 'Total Rows',
    value: '10,452',
    description: 'Records loaded into memory',
    icon: BsTable,
    tone: 'primary'
  },
  {
    title: 'Total Columns',
    value: '18',
    description: 'Detected schema fields',
    icon: BsColumnsGap,
    tone: 'secondary'
  },
  {
    title: 'Missing Values',
    value: '132',
    description: 'Cells across 4 columns',
    icon: BsExclamationTriangle,
    tone: 'warning'
  },
  {
    title: 'Duplicate Rows',
    value: '8',
    description: 'Exact record matches',
    icon: BsLayers,
    tone: 'danger'
  },
  {
    title: 'Numeric Columns',
    value: '12',
    description: 'Continuous & integer fields',
    icon: BsBarChart,
    tone: 'accent'
  },
  {
    title: 'Categorical Columns',
    value: '6',
    description: 'Text & grouped labels',
    icon: BsPieChart,
    tone: 'success'
  }
];

export const PREVIEW_TABLE_COLUMNS = [
  'Customer ID',
  'Customer Name',
  'Country',
  'Product',
  'Category',
  'Sales',
  'Profit',
  'Quantity',
  'Date',
  'Status'
];

export const PREVIEW_TABLE_ROWS = [
  {
    customerId: 'CUST-1001',
    customerName: 'Aarav Mehta',
    country: 'United States',
    product: 'ProBook X14',
    category: 'Electronics',
    sales: '$4,280',
    profit: '$1,120',
    quantity: 4,
    date: '2026-12-01',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1002',
    customerName: 'Elena Rostova',
    country: 'Germany',
    product: 'CloudHub Dock',
    category: 'Accessories',
    sales: '$1,450',
    profit: '$410',
    quantity: 5,
    date: '2026-12-02',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1003',
    customerName: 'Liam O’Connor',
    country: 'United Kingdom',
    product: 'UltraView 4K',
    category: 'Electronics',
    sales: '$6,890',
    profit: '$1,940',
    quantity: 6,
    date: '2026-12-03',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1004',
    customerName: 'Priya Nair',
    country: 'India',
    product: 'ErgoDesk Pro',
    category: 'Furniture',
    sales: '$3,120',
    profit: '$780',
    quantity: 3,
    date: '2026-12-04',
    status: 'Pending'
  },
  {
    customerId: 'CUST-1005',
    customerName: 'Noah Takahashi',
    country: 'Japan',
    product: 'StudioAudio Max',
    category: 'Electronics',
    sales: '$5,640',
    profit: '$1,620',
    quantity: 8,
    date: '2026-12-05',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1006',
    customerName: 'Camille Laurent',
    country: 'France',
    product: 'SmartChair S2',
    category: 'Furniture',
    sales: '$2,740',
    profit: '$640',
    quantity: 4,
    date: '2026-12-06',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1007',
    customerName: 'Mateo Silva',
    country: 'Brazil',
    product: 'MeshRouter 6E',
    category: 'Networking',
    sales: '$1,980',
    profit: '$520',
    quantity: 6,
    date: '2026-12-07',
    status: 'Review'
  },
  {
    customerId: 'CUST-1008',
    customerName: 'Hannah Park',
    country: 'South Korea',
    product: 'ProBook X14',
    category: 'Electronics',
    sales: '$8,560',
    profit: '$2,390',
    quantity: 8,
    date: '2026-12-08',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1009',
    customerName: 'Daniel Brooks',
    country: 'Canada',
    product: 'NVMe Vault 2TB',
    category: 'Storage',
    sales: '$2,210',
    profit: '$690',
    quantity: 7,
    date: '2026-12-09',
    status: 'Completed'
  },
  {
    customerId: 'CUST-1010',
    customerName: 'Zara Al-Mansoor',
    country: 'UAE',
    product: 'UltraView 4K',
    category: 'Electronics',
    sales: '$11,480',
    profit: '$3,410',
    quantity: 10,
    date: '2026-12-10',
    status: 'Completed'
  }
];

export const COLUMN_PROFILES = [
  {
    name: 'Customer Name',
    type: 'Text',
    metrics: [
      { label: 'Missing Values', value: '0' },
      { label: 'Unique Values', value: '2,540' }
    ]
  },
  {
    name: 'Sales',
    type: 'Number',
    metrics: [
      { label: 'Minimum', value: '120' },
      { label: 'Maximum', value: '15,200' },
      { label: 'Average', value: '5,210' }
    ]
  },
  {
    name: 'Profit',
    type: 'Number',
    metrics: [
      { label: 'Minimum', value: '-140' },
      { label: 'Maximum', value: '4,850' },
      { label: 'Average', value: '1,340' }
    ]
  },
  {
    name: 'Quantity',
    type: 'Number',
    metrics: [
      { label: 'Minimum', value: '1' },
      { label: 'Maximum', value: '42' },
      { label: 'Average', value: '6.4' }
    ]
  },
  {
    name: 'Country',
    type: 'Text',
    metrics: [
      { label: 'Missing Values', value: '0' },
      { label: 'Unique Values', value: '24' }
    ]
  },
  {
    name: 'Category',
    type: 'Text',
    metrics: [
      { label: 'Missing Values', value: '0' },
      { label: 'Unique Values', value: '8' }
    ]
  },
  {
    name: 'Customer Email',
    type: 'Text',
    metrics: [
      { label: 'Missing Values', value: '25' },
      { label: 'Unique Values', value: '2,515' }
    ]
  },
  {
    name: 'Order Date',
    type: 'Date',
    metrics: [
      { label: 'Missing Values', value: '0' },
      { label: 'Unique Values', value: '348' }
    ]
  }
];

export const MISSING_VALUES_BREAKDOWN = [
  { column: 'Customer Email', count: 25, widthClass: 'missing-bar-25' },
  { column: 'Phone Number', count: 40, widthClass: 'missing-bar-40' },
  { column: 'Region', count: 12, widthClass: 'missing-bar-12' },
  { column: 'Age', count: 55, widthClass: 'missing-bar-55' }
];

export const DATASET_DISTRIBUTION = [
  { label: 'Text Columns', value: '6', icon: BsType, tone: 'primary' },
  { label: 'Numeric Columns', value: '12', icon: BsHash, tone: 'secondary' },
  { label: 'Date Columns', value: '2', icon: BsCalendar3, tone: 'accent' },
  { label: 'Boolean Columns', value: '1', icon: BsToggleOn, tone: 'success' }
];

export const BASIC_STATISTICS_ROWS = [
  {
    feature: 'Sales ($)',
    mean: '5,210.40',
    median: '4,680.00',
    min: '120.00',
    max: '15,200.00',
    stdDev: '2,840.15',
    variance: '8,066,452.02'
  },
  {
    feature: 'Profit ($)',
    mean: '1,340.75',
    median: '1,180.00',
    min: '-140.00',
    max: '4,850.00',
    stdDev: '792.40',
    variance: '627,897.76'
  },
  {
    feature: 'Quantity',
    mean: '6.40',
    median: '5.00',
    min: '1.00',
    max: '42.00',
    stdDev: '4.12',
    variance: '16.97'
  },
  {
    feature: 'Discount (%)',
    mean: '8.25',
    median: '5.00',
    min: '0.00',
    max: '35.00',
    stdDev: '6.85',
    variance: '46.92'
  },
  {
    feature: 'Customer Age',
    mean: '36.80',
    median: '35.00',
    min: '19.00',
    max: '68.00',
    stdDev: '10.45',
    variance: '109.20'
  }
];

export const HEALTH_INDICATORS = [
  { label: 'Completeness', value: '95%', tone: 'primary', icon: BsCheckCircleFill },
  { label: 'Consistency', value: '98%', tone: 'success', icon: BsShieldCheck },
  { label: 'Accuracy', value: '93%', tone: 'secondary', icon: BsGraphUp },
  { label: 'Validity', value: '96%', tone: 'accent', icon: BsInfoCircle },
  { label: 'Uniqueness', value: '99%', tone: 'success', icon: BsLayers }
];

export const QUICK_INSIGHTS = [
  {
    title: 'Top Revenue Category',
    text: 'Electronics contribute the highest sales.',
    icon: BsGraphUp,
    tone: 'primary'
  },
  {
    title: 'Order Value Momentum',
    text: 'Average order value is increasing.',
    icon: BsLightbulb,
    tone: 'success'
  },
  {
    title: 'Targeted Missingness',
    text: 'Missing values are mostly found in customer contact details.',
    icon: BsExclamationTriangle,
    tone: 'warning'
  },
  {
    title: 'Healthy Schema Readiness',
    text: 'No severe data quality issues detected.',
    icon: BsCheckCircleFill,
    tone: 'secondary'
  }
];

export const RECOMMENDED_NEXT_STEPS = [
  {
    title: 'Perform Data Cleaning',
    description: 'Standardize contact fields and resolve 8 duplicate records.',
    buttonText: 'Open Upload & Cleaning',
    to: '/upload',
    icon: BsFunnel
  },
  {
    title: 'Generate Visualizations',
    description: 'Build interactive charts across sales, profit, and regions.',
    buttonText: 'Create Charts',
    to: '/visualizations',
    icon: BsBarChart
  },
  {
    title: 'Run AI Analysis',
    description: 'Surface plain-English drivers, correlations, and anomalies.',
    buttonText: 'View AI Insights',
    to: '/ai-insights',
    icon: BsLightbulb
  },
  {
    title: 'Train Machine Learning Model',
    description: 'Forecast future sales and demand directly from this dataset.',
    buttonText: 'Open Predictions',
    to: '/predictions',
    icon: BsCpu
  },
  {
    title: 'Download Summary Report',
    description: 'Export an executive-ready overview for stakeholders.',
    buttonText: 'Go to Reports',
    to: '/reports',
    icon: BsFileText
  }
];
