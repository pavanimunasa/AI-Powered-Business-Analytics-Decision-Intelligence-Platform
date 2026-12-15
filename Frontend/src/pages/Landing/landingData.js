import {
  BsBarChart,
  BsBarChartLine,
  BsBullseye,
  BsChatDots,
  BsCheck2Circle,
  BsCloudUpload,
  BsCpu,
  BsDownload,
  BsFileEarmarkText,
  BsGraphUp,
  BsHeadset,
  BsLightbulb,
  BsPieChart,
  BsSearch,
  BsServer,
  BsSliders
} from 'react-icons/bs';

export const TRUSTED_COMPANIES = [
  { name: 'Google', mark: 'G' },
  { name: 'Microsoft', mark: 'M' },
  { name: 'Amazon', mark: 'A' },
  { name: 'Netflix', mark: 'N' },
  { name: 'Adobe', mark: 'Ad' },
  { name: 'IBM', mark: 'IBM' }
];

export const FEATURES = [
  {
    title: 'Automatic Data Cleaning',
    description:
      'Detect missing values, duplicates, and inconsistent formatting automatically before analysis begins.',
    icon: BsSliders
  },
  {
    title: 'Interactive Dashboards',
    description:
      'Explore KPIs, distributions, and multi-dimensional trends with responsive, drill-down views.',
    icon: BsBarChartLine
  },
  {
    title: 'AI-Powered Insights',
    description:
      'Uncover hidden correlations, outliers, and growth drivers written in plain business language.',
    icon: BsLightbulb
  },
  {
    title: 'Machine Learning Predictions',
    description:
      'Generate revenue forecasts, churn risk scores, and scenario projections in a few clicks.',
    icon: BsGraphUp
  },
  {
    title: 'Natural Language Queries',
    description:
      'Ask questions about your spreadsheets in plain English and receive instant chart-backed answers.',
    icon: BsChatDots
  },
  {
    title: 'Professional Business Reports',
    description:
      'Export executive-ready summaries and presentation decks tailored for stakeholders.',
    icon: BsFileEarmarkText
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Upload Dataset',
    description: 'Import CSV or Excel spreadsheets securely in seconds.',
    icon: BsCloudUpload
  },
  {
    number: '02',
    title: 'Automatic Data Cleaning',
    description: 'Normalize columns, fix types, and handle missing records.',
    icon: BsCheck2Circle
  },
  {
    number: '03',
    title: 'Exploratory Data Analysis',
    description: 'Inspect summary statistics, correlations, and distributions.',
    icon: BsSearch
  },
  {
    number: '04',
    title: 'Interactive Visualizations',
    description: 'Auto-generate clean charts tailored to your dataset.',
    icon: BsPieChart
  },
  {
    number: '05',
    title: 'AI Insights & Predictions',
    description: 'Surface key takeaways and forecast future outcomes.',
    icon: BsCpu
  },
  {
    number: '06',
    title: 'Download Business Report',
    description: 'Share polished executive reports with your team.',
    icon: BsDownload
  }
];

export const TRADITIONAL_ITEMS = [
  'Requires SQL',
  'Requires Python',
  'Manual Reports',
  'Manual Dashboards',
  'Time Consuming',
  'Needs Data Analysts'
];

export const INSIGHTIQ_ITEMS = [
  'No Coding Required',
  'AI Explains Insights',
  'Automatic Charts',
  'Automatic Reports',
  'Prediction Ready',
  'Simple Interface'
];

export const PLATFORM_STATS = [
  {
    value: '100K+',
    label: 'Datasets Processed',
    icon: BsServer
  },
  {
    value: '95%',
    label: 'Analysis Accuracy',
    icon: BsBullseye
  },
  {
    value: '50+',
    label: 'Visualizations',
    icon: BsBarChart
  },
  {
    value: '24/7',
    label: 'AI Assistance',
    icon: BsHeadset
  }
];

export const TESTIMONIALS = [
  {
    initials: 'AR',
    name: 'Ananya Rao',
    role: 'VP of Operations',
    company: 'Northstar Retail',
    review:
      'InsightIQ AI cut our weekly reporting cycle from two days to fifteen minutes. Our operations leads now explore trends independently without waiting on SQL scripts.'
  },
  {
    initials: 'MK',
    name: 'Marcus Klein',
    role: 'Head of Growth',
    company: 'CloudScale Systems',
    review:
      'Uploading raw campaign exports and immediately getting clean visualizations plus plain-English anomaly explanations changed how our team runs quarterly reviews.'
  },
  {
    initials: 'SL',
    name: 'Sophia Lin',
    role: 'Finance Director',
    company: 'Verdant Logistics',
    review:
      'The predictive forecasting and executive-ready report exports give our leadership clear visibility into margin drivers before board meetings.'
  }
];
