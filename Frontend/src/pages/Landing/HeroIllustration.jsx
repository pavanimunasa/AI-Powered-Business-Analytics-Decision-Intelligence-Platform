import { useId } from 'react';
import {
  BsCheckCircleFill,
  BsFileEarmarkSpreadsheet,
  BsGraphUp,
  BsLightningChargeFill
} from 'react-icons/bs';
import './HeroIllustration.css';

function HeroIllustration() {
  const gradientId = useId().replace(/:/g, '');

  return (
    <div
      className="hero-illustration"
      role="img"
      aria-label="InsightIQ AI analytics dashboard illustration showing revenue trend chart, KPI metrics, and automated AI insights"
    >
      <div className="hero-mockup-window">
        <div className="hero-mockup-topbar">
          <div className="hero-mockup-dots" aria-hidden="true">
            <span className="hero-dot" />
            <span className="hero-dot" />
            <span className="hero-dot" />
          </div>
          <div className="hero-mockup-file">
            <BsFileEarmarkSpreadsheet aria-hidden="true" />
            <span>q4_revenue_analytics.csv</span>
          </div>
          <span className="hero-mockup-status">
            <BsCheckCircleFill aria-hidden="true" />
            <span>Cleaned</span>
          </span>
        </div>

        <div className="hero-mockup-kpis">
          <div className="hero-kpi-card">
            <span className="hero-kpi-label">Predicted Revenue</span>
            <strong className="hero-kpi-value">$2.48M</strong>
            <span className="hero-kpi-trend hero-kpi-trend-up">+18.4% QoQ</span>
          </div>
          <div className="hero-kpi-card">
            <span className="hero-kpi-label">Model Confidence</span>
            <strong className="hero-kpi-value">95.2%</strong>
            <span className="hero-kpi-trend hero-kpi-trend-accent">Validated</span>
          </div>
          <div className="hero-kpi-card">
            <span className="hero-kpi-label">Anomalies Flagged</span>
            <strong className="hero-kpi-value">3</strong>
            <span className="hero-kpi-trend">Auto-Resolved</span>
          </div>
        </div>

        <div className="hero-mockup-charts">
          <div className="hero-chart-panel">
            <div className="hero-chart-header">
              <span className="hero-chart-title">Revenue &amp; Forecast Trend</span>
              <span className="hero-chart-badge">
                <BsGraphUp aria-hidden="true" />
                <span>ML Forecast</span>
              </span>
            </div>
            <svg
              viewBox="0 0 360 120"
              className="hero-svg-line"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="30" x2="360" y2="30" className="hero-svg-grid" />
              <line x1="0" y1="65" x2="360" y2="65" className="hero-svg-grid" />
              <line x1="0" y1="100" x2="360" y2="100" className="hero-svg-grid" />
              <path
                d="M 10 95 C 55 88, 75 62, 120 68 C 165 74, 185 40, 230 44 C 275 48, 305 22, 350 14 L 350 112 L 10 112 Z"
                fill={`url(#${gradientId})`}
              />
              <path
                d="M 10 95 C 55 88, 75 62, 120 68 C 165 74, 185 40, 230 44 C 275 48, 305 22, 350 14"
                className="hero-svg-stroke"
              />
              <circle cx="120" cy="68" r="4" className="hero-svg-point" />
              <circle cx="230" cy="44" r="4" className="hero-svg-point" />
              <circle cx="350" cy="14" r="5" className="hero-svg-point-active" />
            </svg>
          </div>

          <div className="hero-bars-panel">
            <span className="hero-chart-title">Segment Mix</span>
            <svg
              viewBox="0 0 120 110"
              className="hero-svg-bars"
              aria-hidden="true"
            >
              <rect x="8" y="48" width="18" height="54" rx="4" className="hero-bar-muted" />
              <rect x="36" y="28" width="18" height="74" rx="4" className="hero-bar-primary" />
              <rect x="64" y="40" width="18" height="62" rx="4" className="hero-bar-secondary" />
              <rect x="92" y="16" width="18" height="86" rx="4" className="hero-bar-accent" />
            </svg>
          </div>
        </div>

        <div className="hero-insight-banner">
          <span className="hero-insight-icon" aria-hidden="true">
            <BsLightningChargeFill />
          </span>
          <p className="hero-insight-text">
            <strong>AI Insight:</strong> Enterprise renewals drove 64% of Q4
            expansion across North America.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HeroIllustration;
