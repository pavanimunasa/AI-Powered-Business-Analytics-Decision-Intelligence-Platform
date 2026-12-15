import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  BsArrowClockwise,
  BsChevronLeft,
  BsChevronRight,
  BsDownload,
  BsSearch
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import KpiCard from './KpiCard';
import FilterBar from './FilterBar';
import ChartCard from './ChartCard';
import InsightCard from './InsightCard';
import VisualizationCard from './VisualizationCard';
import ExportCard from './ExportCard';
import SummaryCard from './SummaryCard';
import {
  CHART_INSIGHTS_DATA,
  CUSTOMER_SEGMENTS,
  EXPORT_OPTIONS_DATA,
  KPI_CARDS_DATA,
  MONTHLY_GROWTH_DATA,
  MONTHLY_SALES_TREND,
  PRODUCT_PERFORMANCE_AREA,
  REVENUE_BY_CATEGORY,
  REVENUE_VS_PROFIT_SCATTER,
  SALES_BY_REGION,
  TOP_PRODUCTS_TABLE,
  VISUALIZATION_GALLERY_TYPES
} from './visualizationsData';
import './Visualizations.css';

const PRODUCT_PAGE_SIZE = 6;

function parseSortableMetric(value) {
  const text = String(value).trim();
  const suffix = text.slice(-1).toUpperCase();
  const number = Number.parseFloat(text.replace(/[^\d.-]/g, ''));

  if (!Number.isFinite(number)) return 0;
  if (suffix === 'M') return number * 1_000_000;
  if (suffix === 'K') return number * 1_000;
  return number;
}

function Visualizations() {
  const [selectedGalleryChart, setSelectedGalleryChart] = useState('Line Chart');
  const [tableSearch, setTableSearch] = useState('');
  const [tableSort, setTableSort] = useState('Revenue (High to Low)');
  const [activePage, setActivePage] = useState(1);
  const visibleProducts = useMemo(() => {
    const query = tableSearch.trim().toLowerCase();
    const matchingProducts = TOP_PRODUCTS_TABLE.filter((product) =>
      Object.values(product).some((value) =>
        String(value).toLowerCase().includes(query),
      ),
    );
    const sortField = {
      'Revenue (High to Low)': 'revenue',
      'Profit (High to Low)': 'profit',
      'Units Sold': 'unitsSold',
      'Growth (%)': 'growth',
    }[tableSort];

    return [...matchingProducts].sort(
      (left, right) => parseSortableMetric(right[sortField]) - parseSortableMetric(left[sortField]),
    );
  }, [tableSearch, tableSort]);
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / PRODUCT_PAGE_SIZE));
  const pageStart = (activePage - 1) * PRODUCT_PAGE_SIZE;
  const currentProducts = visibleProducts.slice(pageStart, pageStart + PRODUCT_PAGE_SIZE);
  const firstProduct = visibleProducts.length ? pageStart + 1 : 0;
  const lastProduct = Math.min(pageStart + PRODUCT_PAGE_SIZE, visibleProducts.length);

  return (
    <div className="visualizations-page">
      <DashboardHeader />

      {/* SECTION 1: Page Header */}
      <section className="viz-page-header" aria-label="Data visualizations header">
        <div className="viz-page-header-text">
          <h2 className="viz-page-title">Data Visualizations</h2>
          <p className="viz-page-subtitle">
            Explore your dataset using interactive charts and graphical insights.
          </p>
        </div>
        <div className="viz-page-header-actions">
          <Button variant="outline">
            <BsArrowClockwise aria-hidden="true" />
            <span>Refresh Charts</span>
          </Button>
          <Button variant="primary">
            <BsDownload aria-hidden="true" />
            <span>Export Dashboard</span>
          </Button>
        </div>
      </section>

      <div className="viz-sections-stack">
        {/* SECTION 2: Dashboard KPI Cards */}
        <section className="viz-section" aria-label="Key performance indicators">
          <div className="viz-kpi-grid">
            {KPI_CARDS_DATA.map((kpi) => (
              <KpiCard
                key={kpi.title}
                title={kpi.title}
                value={kpi.value}
                description={kpi.description}
                trend={kpi.trend}
                isPositive={kpi.isPositive}
                icon={kpi.icon}
                tone={kpi.tone}
              />
            ))}
          </div>
        </section>

        {/* SECTION 3: Filter Bar */}
        <FilterBar />

        {/* SECTION 4: Sales Trend (Large Responsive Line Chart) */}
        <ChartCard
          title="Monthly Sales Trend"
          subtitle="Comparison of Revenue, Profit, and Orders across 12 months"
          badge="Line Chart"
          tall
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MONTHLY_SALES_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366F1"
                strokeWidth={2.75}
                dot={{ r: 3.5, fill: '#6366F1' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="profit"
                name="Profit"
                stroke="#22C55E"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#22C55E' }}
              />
              <Line
                type="monotone"
                dataKey="orders"
                name="Orders"
                stroke="#8B5CF6"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#8B5CF6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* SECTION 5 & SECTION 6: Revenue Comparison & Customer Distribution */}
        <div className="viz-two-col-grid">
          <ChartCard
            title="Revenue by Category"
            subtitle="Category-level revenue distribution (₹ in thousands)"
            badge="Bar Chart"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_BY_CATEGORY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                />
                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip />
                <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]}>
                  {REVENUE_BY_CATEGORY.map((entry) => (
                    <Cell key={entry.category} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Customer Segments"
            subtitle="Share of customers across behavioral tiers"
            badge="Pie Chart"
            footer={
              <div className="viz-pie-legend">
                {CUSTOMER_SEGMENTS.map((segment) => (
                  <span key={segment.name} className="viz-pie-legend-item">
                    <span
                      className={`viz-pie-dot viz-pie-dot-${segment.name
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                      aria-hidden="true"
                    />
                    <span>
                      {segment.name}: {segment.value}%
                    </span>
                  </span>
                ))}
              </div>
            }
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CUSTOMER_SEGMENTS}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={88}
                  paddingAngle={4}
                  label={({ name, value }) => `${name} (${value}%)`}
                >
                  {CUSTOMER_SEGMENTS.map((segment) => (
                    <Cell key={segment.name} fill={segment.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* SECTION 7 & SECTION 8: Regional Performance & Product Performance */}
        <div className="viz-two-col-grid">
          <ChartCard
            title="Sales by Region"
            subtitle="Horizontal breakdown across geographic markets"
            badge="Horizontal Bar"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_BY_REGION} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis
                  type="category"
                  dataKey="region"
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                  width={92}
                />
                <Tooltip />
                <Bar
                  dataKey="sales"
                  name="Sales"
                  fill="#6366F1"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Top Product Performance"
            subtitle="Monthly unit & revenue momentum across flagship SKUs"
            badge="Area Chart"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PRODUCT_PERFORMANCE_AREA}>
                <defs>
                  <linearGradient id="vizAreaPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="vizAreaSecondary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="productA"
                  name="ProBook X14"
                  stroke="#6366F1"
                  strokeWidth={2.5}
                  fill="url(#vizAreaPrimary)"
                />
                <Area
                  type="monotone"
                  dataKey="productB"
                  name="UltraView 4K"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="url(#vizAreaSecondary)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* SECTION 9 & SECTION 10: Revenue vs Profit Scatter & Monthly Growth Bar */}
        <div className="viz-two-col-grid">
          <ChartCard
            title="Revenue vs Profit"
            subtitle="Correlation between product revenue and net profit (₹K)"
            badge="Scatter Chart"
          >
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  type="number"
                  dataKey="revenue"
                  name="Revenue"
                  unit="K"
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <YAxis
                  type="number"
                  dataKey="profit"
                  name="Profit"
                  unit="K"
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter
                  name="Products"
                  data={REVENUE_VS_PROFIT_SCATTER}
                  fill="#4F46E5"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Monthly Growth"
            subtitle="Year-round monthly growth rate (%) from January to December"
            badge="Vertical Bar"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_GROWTH_DATA}>
                <defs>
                  <linearGradient id="vizGrowthBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="month"
                  tickFormatter={(value) => value.slice(0, 3)}
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                />
                <YAxis unit="%" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip />
                <Bar
                  dataKey="growth"
                  name="Growth (%)"
                  fill="url(#vizGrowthBar)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* SECTION 11: Top Performing Products Table */}
        <Card
          title="Top Performing Products"
          subtitle="Ranked catalog breakdown by revenue, profit, and unit velocity"
          className="viz-products-card"
        >
          <div className="viz-table-toolbar">
            <div className="viz-table-search">
              <BsSearch className="viz-table-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={tableSearch}
                onChange={(event) => {
                  setTableSearch(event.target.value);
                  setActivePage(1);
                }}
                placeholder="Search products..."
                className="viz-table-search-input"
                aria-label="Search top performing products"
              />
            </div>

            <div className="viz-table-sort">
              <label htmlFor="viz-sort-select" className="viz-table-sort-label">
                Sort by:
              </label>
              <select
                id="viz-sort-select"
                value={tableSort}
                onChange={(event) => {
                  setTableSort(event.target.value);
                  setActivePage(1);
                }}
                className="viz-table-sort-select"
              >
                <option>Revenue (High to Low)</option>
                <option>Profit (High to Low)</option>
                <option>Units Sold</option>
                <option>Growth (%)</option>
              </select>
            </div>
          </div>

          <div className="viz-table-wrap">
            <table className="viz-products-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Revenue</th>
                  <th>Profit</th>
                  <th>Units Sold</th>
                  <th>Growth</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((row) => (
                  <tr key={row.product}>
                    <td className="viz-table-strong">{row.product}</td>
                    <td>
                      <span className="viz-category-pill">{row.category}</span>
                    </td>
                    <td className="viz-table-strong">{row.revenue}</td>
                    <td>{row.profit}</td>
                    <td>{row.unitsSold}</td>
                    <td className="viz-table-growth">{row.growth}</td>
                    <td>
                      <span
                        className={`viz-status-pill viz-status-${row.status
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {currentProducts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="viz-no-results">
                      No products match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="viz-pagination">
            <span className="viz-pagination-info">
              Showing {firstProduct} to {lastProduct} of {visibleProducts.length} sample products
            </span>

            <nav className="viz-pagination-controls" aria-label="Products pagination">
              <button
                type="button"
                className="viz-page-btn"
                onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                disabled={activePage === 1}
              >
                <BsChevronLeft aria-hidden="true" />
                <span>Prev</span>
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`viz-page-num ${
                    activePage === page ? 'viz-page-num-active' : ''
                  }`}
                  onClick={() => setActivePage(page)}
                  aria-current={activePage === page ? 'page' : undefined}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                className="viz-page-btn"
                onClick={() => setActivePage((p) => Math.min(pageCount, p + 1))}
                aria-label="Next page"
                disabled={activePage === pageCount}
              >
                <span>Next</span>
                <BsChevronRight aria-hidden="true" />
              </button>
            </nav>
          </div>
        </Card>

        {/* SECTION 12: Chart Insights */}
        <section className="viz-section" aria-label="Chart insights">
          <div className="viz-section-heading">
            <h3 className="viz-section-title">Chart Insights</h3>
            <p className="viz-section-subtitle">
              Key takeaways highlighted directly from your visual analytics
            </p>
          </div>
          <div className="viz-insights-grid">
            {CHART_INSIGHTS_DATA.map((insight) => (
              <InsightCard
                key={insight.title}
                title={insight.title}
                text={insight.text}
                icon={insight.icon}
                tone={insight.tone}
              />
            ))}
          </div>
        </section>

        {/* SECTION 13: Visualization Gallery */}
        <section className="viz-section" aria-label="Visualization gallery">
          <div className="viz-section-heading">
            <h3 className="viz-section-title">Visualization Gallery</h3>
            <p className="viz-section-subtitle">
              Switch or explore available visual templates ({selectedGalleryChart}{' '}
              selected)
            </p>
          </div>
          <div className="viz-gallery-grid">
            {VISUALIZATION_GALLERY_TYPES.map((item) => (
              <VisualizationCard
                key={item.name}
                name={item.name}
                description={item.description}
                icon={item.icon}
                active={selectedGalleryChart === item.name}
                onSelect={() => setSelectedGalleryChart(item.name)}
              />
            ))}
          </div>
        </section>

        {/* SECTION 14: Export Options */}
        <section className="viz-section" aria-label="Export options">
          <div className="viz-section-heading">
            <h3 className="viz-section-title">Export Options</h3>
            <p className="viz-section-subtitle">
              Download or share your visual dashboard across formats
            </p>
          </div>
          <div className="viz-export-grid">
            {EXPORT_OPTIONS_DATA.map((option) => (
              <ExportCard
                key={option.title}
                title={option.title}
                description={option.description}
                icon={option.icon}
              />
            ))}
          </div>
        </section>

        {/* SECTION 15: Visualization Summary */}
        <SummaryCard />
      </div>
    </div>
  );
}

export default Visualizations;
