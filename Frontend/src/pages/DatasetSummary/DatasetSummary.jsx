import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BsArrowClockwise,
  BsCheckCircleFill,
  BsDownload,
  BsExclamationTriangle,
  BsLayers
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import SummaryCard from './SummaryCard';
import StatisticCard from './StatisticCard';
import DataQualityCard from './DataQualityCard';
import PreviewTable from './PreviewTable';
import ColumnCard from './ColumnCard';
import InsightCard from './InsightCard';
import RecommendationCard from './RecommendationCard';
import {
  BASIC_STATISTICS_ROWS,
  COLUMN_PROFILES,
  DATASET_DISTRIBUTION,
  DATASET_OVERVIEW_META,
  HEALTH_INDICATORS,
  MISSING_VALUES_BREAKDOWN,
  PREVIEW_TABLE_COLUMNS,
  PREVIEW_TABLE_ROWS,
  QUICK_INSIGHTS,
  RECOMMENDED_NEXT_STEPS,
  SUMMARY_STATISTICS
} from './datasetSummaryData';
import './DatasetSummary.css';

function DatasetSummary() {
  const navigate = useNavigate();
  const [duplicatesCleaned, setDuplicatesCleaned] = useState(false);

  return (
    <div className="dataset-summary-page">
      <DashboardHeader />

      {/* SECTION 1: Page Header */}
      <section className="summary-page-header" aria-label="Dataset summary header">
        <div className="summary-page-header-text">
          <h2 className="summary-page-title">Dataset Summary</h2>
          <p className="summary-page-subtitle">
            Get a complete overview of your uploaded dataset before starting
            analysis.
          </p>
        </div>
        <div className="summary-page-header-actions">
          <Button variant="outline">
            <BsArrowClockwise aria-hidden="true" />
            <span>Refresh</span>
          </Button>
          <Button variant="primary">
            <BsDownload aria-hidden="true" />
            <span>Export Summary</span>
          </Button>
        </div>
      </section>

      <div className="summary-sections-stack">
        {/* SECTION 2: Dataset Information Card */}
        <SummaryCard items={DATASET_OVERVIEW_META} />

        {/* SECTION 3: Summary Statistics Cards */}
        <section className="summary-section" aria-label="Summary statistics">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Summary Statistics</h3>
            <p className="summary-section-subtitle">
              Key structural metrics detected across your dataset
            </p>
          </div>
          <div className="summary-stats-grid">
            {SUMMARY_STATISTICS.map((stat) => (
              <StatisticCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                description={stat.description}
                icon={stat.icon}
                tone={stat.tone}
              />
            ))}
          </div>
        </section>

        {/* SECTION 4: Data Quality Score + SECTION 7: Missing Values + SECTION 8: Duplicate Records */}
        <section className="summary-quality-grid" aria-label="Data quality analysis">
          <DataQualityCard />

          <Card
            title="Missing Values Analysis"
            subtitle="Distribution of empty cells across columns"
            className="missing-values-card"
          >
            <div className="missing-total-banner">
              <span className="missing-total-label">
                <BsExclamationTriangle aria-hidden="true" />
                <span>Total Missing Values</span>
              </span>
              <strong className="missing-total-value">132</strong>
            </div>

            <div className="missing-bars-list">
              {MISSING_VALUES_BREAKDOWN.map((item) => (
                <div key={item.column} className="missing-bar-item">
                  <div className="missing-bar-header">
                    <span className="missing-bar-col">{item.column}</span>
                    <span className="missing-bar-count">
                      {item.count} Missing
                    </span>
                  </div>
                  <div className="missing-bar-track" aria-hidden="true">
                    <div className={`missing-bar-fill ${item.widthClass}`} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card
            title="Duplicate Records"
            subtitle="Record uniqueness verification"
            className="duplicates-card"
          >
            <div className="duplicates-metrics">
              <div className="duplicate-stat-box">
                <span className="duplicate-stat-label">
                  <BsLayers aria-hidden="true" />
                  <span>Duplicate Rows</span>
                </span>
                <strong className="duplicate-stat-value duplicate-stat-warn">
                  {duplicatesCleaned ? '0' : '8'}
                </strong>
              </div>

              <div className="duplicate-stat-box">
                <span className="duplicate-stat-label">
                  <BsCheckCircleFill aria-hidden="true" />
                  <span>Unique Rows</span>
                </span>
                <strong className="duplicate-stat-value duplicate-stat-ok">
                  10,444
                </strong>
              </div>
            </div>

            <p className="duplicates-note">
              {duplicatesCleaned
                ? 'Duplicate records have been marked for exclusion in this preview.'
                : '8 exact duplicate rows were detected across identical transaction IDs.'}
            </p>

            <Button
              variant={duplicatesCleaned ? 'outline' : 'primary'}
              className="duplicates-btn"
              onClick={() => setDuplicatesCleaned((prev) => !prev)}
            >
              <span>
                {duplicatesCleaned ? 'Duplicates Removed' : 'Remove Duplicates'}
              </span>
            </Button>
          </Card>
        </section>

        {/* SECTION 5: Dataset Preview Table */}
        <PreviewTable
          columns={PREVIEW_TABLE_COLUMNS}
          rows={PREVIEW_TABLE_ROWS}
        />

        {/* SECTION 6: Column Information */}
        <section className="summary-section" aria-label="Column information">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Column Information</h3>
            <p className="summary-section-subtitle">
              Per-column data types, uniqueness, and range summaries
            </p>
          </div>
          <div className="columns-profile-grid">
            {COLUMN_PROFILES.map((column) => (
              <ColumnCard
                key={column.name}
                name={column.name}
                type={column.type}
                metrics={column.metrics}
              />
            ))}
          </div>
        </section>

        {/* SECTION 9: Dataset Distribution */}
        <section className="summary-section" aria-label="Dataset distribution">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Dataset Distribution</h3>
            <p className="summary-section-subtitle">
              Breakdown of column data types across the dataset
            </p>
          </div>
          <div className="distribution-grid">
            {DATASET_DISTRIBUTION.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.label} className="distribution-card">
                  <div className="distribution-row">
                    <span
                      className={`distribution-icon distribution-icon-${item.tone}`}
                      aria-hidden="true"
                    >
                      <Icon />
                    </span>
                    <div className="distribution-meta">
                      <strong className="distribution-value">{item.value}</strong>
                      <span className="distribution-label">{item.label}</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* SECTION 10: Basic Statistics */}
        <Card
          title="Basic Statistics"
          subtitle="Descriptive numerical summary for quantitative features"
          className="basic-stats-card"
        >
          <div className="basic-stats-table-wrap">
            <table className="basic-stats-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Mean</th>
                  <th>Median</th>
                  <th>Minimum</th>
                  <th>Maximum</th>
                  <th>Standard Deviation</th>
                  <th>Variance</th>
                </tr>
              </thead>
              <tbody>
                {BASIC_STATISTICS_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="basic-stats-feature">{row.feature}</td>
                    <td>{row.mean}</td>
                    <td>{row.median}</td>
                    <td>{row.min}</td>
                    <td>{row.max}</td>
                    <td>{row.stdDev}</td>
                    <td className="basic-stats-muted">{row.variance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* SECTION 11: Dataset Health Indicators */}
        <section className="summary-section" aria-label="Dataset health indicators">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Dataset Health Indicators</h3>
            <p className="summary-section-subtitle">
              Multi-dimensional quality scores across key governance dimensions
            </p>
          </div>
          <div className="health-grid">
            {HEALTH_INDICATORS.map((indicator) => {
              const Icon = indicator.icon;
              return (
                <Card
                  key={indicator.label}
                  className={`health-card health-card-${indicator.tone}`}
                >
                  <div className="health-card-top">
                    <span
                      className={`health-icon health-icon-${indicator.tone}`}
                      aria-hidden="true"
                    >
                      <Icon />
                    </span>
                    <strong className="health-value">{indicator.value}</strong>
                  </div>
                  <span className="health-label">{indicator.label}</span>
                </Card>
              );
            })}
          </div>
        </section>

        {/* SECTION 12: Quick Insights */}
        <section className="summary-section" aria-label="Quick insights">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Quick Insights</h3>
            <p className="summary-section-subtitle">
              Early observations surfaced automatically from dataset profiling
            </p>
          </div>
          <div className="insights-grid">
            {QUICK_INSIGHTS.map((insight) => (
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

        {/* SECTION 13: Recommended Next Steps */}
        <section className="summary-section" aria-label="Recommended next steps">
          <div className="summary-section-heading">
            <h3 className="summary-section-title">Recommended Next Steps</h3>
            <p className="summary-section-subtitle">
              Continue your workflow using the actions below
            </p>
          </div>
          <div className="recommendations-grid">
            {RECOMMENDED_NEXT_STEPS.map((step) => (
              <RecommendationCard
                key={step.title}
                title={step.title}
                description={step.description}
                buttonText={step.buttonText}
                icon={step.icon}
                onNavigate={() => navigate(step.to)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default DatasetSummary;
