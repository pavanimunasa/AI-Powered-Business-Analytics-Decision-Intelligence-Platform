import {
  BsActivity,
  BsBarChart,
  BsBarChartLine,
  BsBox,
  BsCart,
  BsDiagram3,
  BsFileEarmarkExcel,
  BsFileEarmarkImage,
  BsFileEarmarkPdf,
  BsGraphUp,
  BsGrid,
  BsHexagon,
  BsLayers,
  BsLightbulb,
  BsPeople,
  BsPercent,
  BsPieChart,
  BsPrinter,
  BsShare,
  BsWallet2
} from 'react-icons/bs';

export const KPI_CARDS_DATA = [
  {
    title: 'Total Revenue',
    value: '₹12.8M',
    description: 'Gross billed revenue',
    trend: '+14.2%',
    isPositive: true,
    icon: BsWallet2,
    tone: 'primary'
  },
  {
    title: 'Orders',
    value: '10,452',
    description: 'Completed transactions',
    trend: '+9.6%',
    isPositive: true,
    icon: BsCart,
    tone: 'secondary'
  },
  {
    title: 'Customers',
    value: '3,240',
    description: 'Active buyer accounts',
    trend: '+18.0%',
    isPositive: true,
    icon: BsPeople,
    tone: 'accent'
  },
  {
    title: 'Products',
    value: '128',
    description: 'Active SKU catalog',
    trend: '-2.1%',
    isPositive: false,
    icon: BsBox,
    tone: 'warning'
  },
  {
    title: 'Profit',
    value: '₹3.1M',
    description: 'Net operating margin',
    trend: '+11.8%',
    isPositive: true,
    icon: BsGraphUp,
    tone: 'success'
  },
  {
    title: 'Growth',
    value: '+18%',
    description: 'Quarter-over-quarter lift',
    trend: '+4.5%',
    isPositive: true,
    icon: BsPercent,
    tone: 'primary'
  }
];

export const MONTHLY_SALES_TREND = [
  { month: 'Jan', revenue: 780, profit: 195, orders: 620 },
  { month: 'Feb', revenue: 840, profit: 215, orders: 680 },
  { month: 'Mar', revenue: 910, profit: 240, orders: 740 },
  { month: 'Apr', revenue: 980, profit: 265, orders: 810 },
  { month: 'May', revenue: 1090, profit: 295, orders: 890 },
  { month: 'Jun', revenue: 1180, profit: 325, orders: 960 },
  { month: 'Jul', revenue: 1120, profit: 300, orders: 910 },
  { month: 'Aug', revenue: 1210, profit: 340, orders: 980 },
  { month: 'Sep', revenue: 1280, profit: 365, orders: 1030 },
  { month: 'Oct', revenue: 1350, profit: 390, orders: 1090 },
  { month: 'Nov', revenue: 1440, profit: 420, orders: 1160 },
  { month: 'Dec', revenue: 1560, profit: 455, orders: 1250 }
];

export const REVENUE_BY_CATEGORY = [
  { category: 'Electronics', revenue: 4200, color: '#6366F1' },
  { category: 'Furniture', revenue: 2650, color: '#8B5CF6' },
  { category: 'Fashion', revenue: 2180, color: '#4F46E5' },
  { category: 'Healthcare', revenue: 1840, color: '#22C55E' },
  { category: 'Finance', revenue: 1120, color: '#F59E0B' },
  { category: 'Education', revenue: 810, color: '#0EA5E9' }
];

export const CUSTOMER_SEGMENTS = [
  { name: 'Premium', value: 34, color: '#6366F1' },
  { name: 'Regular', value: 38, color: '#8B5CF6' },
  { name: 'Enterprise', value: 16, color: '#4F46E5' },
  { name: 'New Customers', value: 12, color: '#22C55E' }
];

export const SALES_BY_REGION = [
  { region: 'North', sales: 3450 },
  { region: 'South', sales: 2890 },
  { region: 'East', sales: 2340 },
  { region: 'West', sales: 2610 },
  { region: 'International', sales: 1510 }
];

export const PRODUCT_PERFORMANCE_AREA = [
  { month: 'Jan', productA: 420, productB: 310 },
  { month: 'Feb', productA: 460, productB: 345 },
  { month: 'Mar', productA: 510, productB: 380 },
  { month: 'Apr', productA: 575, productB: 410 },
  { month: 'May', productA: 640, productB: 460 },
  { month: 'Jun', productA: 710, productB: 515 },
  { month: 'Jul', productA: 690, productB: 530 },
  { month: 'Aug', productA: 760, productB: 580 }
];

export const REVENUE_VS_PROFIT_SCATTER = [
  { revenue: 120, profit: 28, name: 'SKU-101' },
  { revenue: 210, profit: 54, name: 'SKU-102' },
  { revenue: 290, profit: 72, name: 'SKU-103' },
  { revenue: 360, profit: 96, name: 'SKU-104' },
  { revenue: 430, profit: 118, name: 'SKU-105' },
  { revenue: 510, profit: 142, name: 'SKU-106' },
  { revenue: 590, profit: 165, name: 'SKU-107' },
  { revenue: 670, profit: 194, name: 'SKU-108' },
  { revenue: 740, profit: 218, name: 'SKU-109' },
  { revenue: 860, profit: 256, name: 'SKU-110' }
];

export const MONTHLY_GROWTH_DATA = [
  { month: 'January', growth: 8 },
  { month: 'February', growth: 10 },
  { month: 'March', growth: 12 },
  { month: 'April', growth: 14 },
  { month: 'May', growth: 16 },
  { month: 'June', growth: 18 },
  { month: 'July', growth: 15 },
  { month: 'August', growth: 19 },
  { month: 'September', growth: 21 },
  { month: 'October', growth: 22 },
  { month: 'November', growth: 24 },
  { month: 'December', growth: 27 }
];

export const TOP_PRODUCTS_TABLE = [
  {
    product: 'ProBook X14 Laptop',
    category: 'Electronics',
    revenue: '₹2.84M',
    profit: '₹780K',
    unitsSold: '1,840',
    growth: '+24%',
    status: 'Top Performer'
  },
  {
    product: 'ErgoDesk Workstation',
    category: 'Furniture',
    revenue: '₹1.92M',
    profit: '₹510K',
    unitsSold: '1,290',
    growth: '+19%',
    status: 'Growing'
  },
  {
    product: 'MedTrack Diagnostics Kit',
    category: 'Healthcare',
    revenue: '₹1.65M',
    profit: '₹620K',
    unitsSold: '2,150',
    growth: '+28%',
    status: 'Top Performer'
  },
  {
    product: 'UltraView 4K Monitor',
    category: 'Electronics',
    revenue: '₹1.48M',
    profit: '₹395K',
    unitsSold: '1,540',
    growth: '+15%',
    status: 'Steady'
  },
  {
    product: 'FinLedger Pro Suite',
    category: 'Finance',
    revenue: '₹1.12M',
    profit: '₹430K',
    unitsSold: '890',
    growth: '+12%',
    status: 'Growing'
  },
  {
    product: 'EduLearn Interactive Hub',
    category: 'Education',
    revenue: '₹860K',
    profit: '₹245K',
    unitsSold: '1,120',
    growth: '+9%',
    status: 'Steady'
  }
];

export const CHART_INSIGHTS_DATA = [
  {
    title: 'Category Leader',
    text: 'Electronics generated the highest revenue.',
    icon: BsGraphUp,
    tone: 'primary'
  },
  {
    title: 'Q2 Momentum',
    text: 'Revenue increased steadily during Q2.',
    icon: BsBarChartLine,
    tone: 'success'
  },
  {
    title: 'Acquisition Lift',
    text: 'Customer acquisition improved by 18%.',
    icon: BsPeople,
    tone: 'secondary'
  },
  {
    title: 'Margin Strength',
    text: 'Healthcare products have the highest profit margin.',
    icon: BsLightbulb,
    tone: 'accent'
  }
];

export const VISUALIZATION_GALLERY_TYPES = [
  { name: 'Line Chart', description: 'Time-series trends', icon: BsGraphUp },
  { name: 'Bar Chart', description: 'Category comparison', icon: BsBarChart },
  { name: 'Pie Chart', description: 'Part-to-whole share', icon: BsPieChart },
  { name: 'Area Chart', description: 'Cumulative volume', icon: BsActivity },
  { name: 'Scatter Plot', description: 'Correlation spread', icon: BsLayers },
  { name: 'Heatmap', description: 'Density matrix', icon: BsGrid },
  { name: 'Treemap', description: 'Hierarchical blocks', icon: BsDiagram3 },
  { name: 'Radar Chart', description: 'Multi-axis score', icon: BsHexagon }
];

export const EXPORT_OPTIONS_DATA = [
  {
    title: 'Download PNG',
    description: 'High-resolution chart snapshot',
    icon: BsFileEarmarkImage
  },
  {
    title: 'Download PDF',
    description: 'Formatted executive board pack',
    icon: BsFileEarmarkPdf
  },
  {
    title: 'Download Excel',
    description: 'Underlying aggregated tables',
    icon: BsFileEarmarkExcel
  },
  {
    title: 'Share Dashboard',
    description: 'Copy read-only team link',
    icon: BsShare
  },
  {
    title: 'Print Dashboard',
    description: 'Clean print-ready layout',
    icon: BsPrinter
  }
];
