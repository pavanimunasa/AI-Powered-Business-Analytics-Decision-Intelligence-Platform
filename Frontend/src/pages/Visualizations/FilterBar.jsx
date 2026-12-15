import { useState } from 'react';
import { BsCalendar3, BsFilter, BsSearch } from 'react-icons/bs';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './FilterBar.css';

const INITIAL_FILTERS = {
  dateRange: 'Last 12 Months',
  dataset: 'sales_data_2026.csv',
  category: 'All Categories',
  region: 'All Regions',
  chartType: 'All Charts',
  search: ''
};

function FilterBar() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const handleChange = (field) => (event) => {
    setFilters((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <Card className="viz-filter-card">
      <div className="viz-filter-header">
        <div className="viz-filter-heading">
          <BsFilter className="viz-filter-icon" aria-hidden="true" />
          <span>Interactive Filters</span>
        </div>
        <span className="viz-filter-note">
          Explore dimensions across your active dataset
        </span>
      </div>

      <div className="viz-filter-grid">
        <div className="viz-filter-field">
          <label htmlFor="filter-date-range" className="viz-filter-label">
            <BsCalendar3 aria-hidden="true" />
            <span>Date Range</span>
          </label>
          <select
            id="filter-date-range"
            value={filters.dateRange}
            onChange={handleChange('dateRange')}
            className="viz-filter-select"
          >
            <option>Last 12 Months</option>
            <option>Last Quarter</option>
            <option>Last 30 Days</option>
            <option>Year to Date</option>
          </select>
        </div>

        <div className="viz-filter-field">
          <label htmlFor="filter-dataset" className="viz-filter-label">
            Dataset Selector
          </label>
          <select
            id="filter-dataset"
            value={filters.dataset}
            onChange={handleChange('dataset')}
            className="viz-filter-select"
          >
            <option>sales_data_2026.csv</option>
            <option>customers.xlsx</option>
            <option>marketing.csv</option>
            <option>finance.xlsx</option>
          </select>
        </div>

        <div className="viz-filter-field">
          <label htmlFor="filter-category" className="viz-filter-label">
            Category Filter
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={handleChange('category')}
            className="viz-filter-select"
          >
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Fashion</option>
            <option>Healthcare</option>
            <option>Finance</option>
            <option>Education</option>
          </select>
        </div>

        <div className="viz-filter-field">
          <label htmlFor="filter-region" className="viz-filter-label">
            Region Filter
          </label>
          <select
            id="filter-region"
            value={filters.region}
            onChange={handleChange('region')}
            className="viz-filter-select"
          >
            <option>All Regions</option>
            <option>North</option>
            <option>South</option>
            <option>East</option>
            <option>West</option>
            <option>International</option>
          </select>
        </div>

        <div className="viz-filter-field">
          <label htmlFor="filter-chart-type" className="viz-filter-label">
            Chart Type
          </label>
          <select
            id="filter-chart-type"
            value={filters.chartType}
            onChange={handleChange('chartType')}
            className="viz-filter-select"
          >
            <option>All Charts</option>
            <option>Line Chart</option>
            <option>Bar Chart</option>
            <option>Pie Chart</option>
            <option>Area Chart</option>
            <option>Scatter Chart</option>
          </select>
        </div>

        <div className="viz-filter-field">
          <label htmlFor="filter-search" className="viz-filter-label">
            Search Box
          </label>
          <div className="viz-filter-search-wrap">
            <BsSearch className="viz-filter-search-icon" aria-hidden="true" />
            <input
              id="filter-search"
              type="search"
              value={filters.search}
              onChange={handleChange('search')}
              placeholder="Search metrics..."
              className="viz-filter-search-input"
            />
          </div>
        </div>
      </div>

      <div className="viz-filter-actions">
        <Button text="Apply Filter" variant="primary" />
        <Button text="Reset" variant="outline" onClick={handleReset} />
      </div>
    </Card>
  );
}

export default FilterBar;
