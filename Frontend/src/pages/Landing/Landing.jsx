import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  BsArrowRight,
  BsCheckCircleFill,
  BsPlayCircle,
  BsQuote,
  BsStars,
  BsStarFill,
  BsXCircleFill
} from 'react-icons/bs';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import Modal from '../../components/common/Modal/Modal';
import HeroIllustration from './HeroIllustration';
import SectionHeader from './SectionHeader';
import {
  FEATURES,
  HOW_IT_WORKS_STEPS,
  INSIGHTIQ_ITEMS,
  PLATFORM_STATS,
  TESTIMONIALS,
  TRADITIONAL_ITEMS,
  TRUSTED_COMPANIES
} from './landingData';
import './Landing.css';

function Landing() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    if (location.hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(location.hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="landing-page">
      {/* 2. Hero Section */}
      <section className="hero-section landing-fade-in">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tagline">
              <BsStars aria-hidden="true" />
              <span>AI-Powered Data Analytics Platform</span>
            </span>
            <h1 className="hero-title">
              Transform Your Data Into Actionable Insights
            </h1>
            <p className="hero-subtitle">
              Upload CSV or Excel datasets and instantly receive AI-powered
              insights, interactive dashboards, business reports, and machine
              learning predictions without writing a single line of code.
            </p>
            <div className="hero-actions">
              <Button
                variant="primary"
                className="hero-btn-primary"
                onClick={() => navigate('/register')}
              >
                <span>Get Started</span>
                <BsArrowRight aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                className="hero-btn-secondary"
                onClick={() => setDemoModalOpen(true)}
              >
                <BsPlayCircle aria-hidden="true" />
                <span>Watch Demo</span>
              </Button>
            </div>
          </div>

          <div className="hero-visual">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* 3. Trusted Companies Section */}
      <section className="trusted-section landing-fade-in">
        <div className="container">
          <h2 className="trusted-heading">Trusted by Data-Driven Teams</h2>
          <div className="trusted-grid">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="trusted-card"
                aria-label={`${company.name} logo`}
              >
                <span className="trusted-logo-mark" aria-hidden="true">
                  {company.mark}
                </span>
                <span className="trusted-logo-name">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="landing-section landing-fade-in">
        <div className="container">
          <SectionHeader
            eyebrow="Capabilities"
            title="Everything You Need for Smarter Analytics"
            subtitle="From automated data preparation to predictive modeling, InsightIQ AI handles the heavy lifting so your team can focus on decisions."
          />

          <div className="features-grid">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="feature-card">
                  <div className="feature-icon-wrap" aria-hidden="true">
                    <Icon />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section
        id="how-it-works"
        className="landing-section landing-section-alt landing-fade-in"
      >
        <div className="container">
          <SectionHeader
            eyebrow="Workflow"
            title="Analyze Data in Six Simple Steps"
            subtitle="Go from raw spreadsheets to executive-ready intelligence in minutes with an end-to-end automated pipeline."
          />

          <div className="timeline">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="timeline-step">
                  <div className="timeline-marker">
                    <span className="timeline-number">{step.number}</span>
                    <span className="timeline-icon" aria-hidden="true">
                      <Icon />
                    </span>
                  </div>
                  <div className="timeline-body">
                    <h3 className="timeline-title">{step.title}</h3>
                    <p className="timeline-description">{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Choose InsightIQ */}
      <section className="landing-section landing-fade-in">
        <div className="container">
          <SectionHeader
            eyebrow="Comparison"
            title="Why Choose InsightIQ"
            subtitle="Replace weeks of manual data wrangling and scripting with instant, explainable analytics."
          />

          <div className="comparison-grid">
            <Card className="comparison-card comparison-card-traditional">
              <div className="comparison-header">
                <span className="comparison-tag comparison-tag-muted">
                  Legacy Workflow
                </span>
                <h3 className="comparison-title">Traditional Analytics</h3>
              </div>
              <ul className="comparison-list">
                {TRADITIONAL_ITEMS.map((item) => (
                  <li key={item} className="comparison-item">
                    <BsXCircleFill
                      className="comparison-icon comparison-icon-close"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="comparison-card comparison-card-insightiq">
              <div className="comparison-header">
                <span className="comparison-tag comparison-tag-primary">
                  Modern AI Workflow
                </span>
                <h3 className="comparison-title">InsightIQ AI</h3>
              </div>
              <ul className="comparison-list">
                {INSIGHTIQ_ITEMS.map((item) => (
                  <li key={item} className="comparison-item">
                    <BsCheckCircleFill
                      className="comparison-icon comparison-icon-check"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 7. Platform Statistics */}
      <section className="landing-section landing-section-alt landing-fade-in">
        <div className="container">
          <SectionHeader
            eyebrow="Impact"
            title="Built for Speed, Scale, and Accuracy"
            subtitle="Trusted metrics across thousands of automated analytics runs."
          />

          <div className="stats-grid">
            {PLATFORM_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="stat-card">
                  <div className="stat-icon-wrap" aria-hidden="true">
                    <Icon />
                  </div>
                  <strong className="stat-value">{stat.value}</strong>
                  <span className="stat-label">{stat.label}</span>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section id="testimonials" className="landing-section landing-fade-in">
        <div className="container">
          <SectionHeader
            eyebrow="Testimonials"
            title="Loved by Analysts and Business Leaders"
            subtitle="See how modern teams turn complex spreadsheets into clear decisions with InsightIQ AI."
          />

          <div className="testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <Card key={testimonial.name} className="testimonial-card">
                <div className="testimonial-top">
                  <div className="testimonial-stars" aria-label="5 out of 5 stars">
                    <BsStarFill aria-hidden="true" />
                    <BsStarFill aria-hidden="true" />
                    <BsStarFill aria-hidden="true" />
                    <BsStarFill aria-hidden="true" />
                    <BsStarFill aria-hidden="true" />
                  </div>
                  <BsQuote className="testimonial-quote-icon" aria-hidden="true" />
                </div>

                <p className="testimonial-review">&ldquo;{testimonial.review}&rdquo;</p>

                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {testimonial.initials}
                  </div>
                  <div className="testimonial-meta">
                    <strong className="testimonial-name">{testimonial.name}</strong>
                    <span className="testimonial-role">
                      {testimonial.role}, {testimonial.company}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Call To Action Section */}
      <section id="pricing" className="landing-section cta-section landing-fade-in">
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-title">Start Analyzing Smarter Today</h2>
            <p className="cta-subtitle">
              Upload your first dataset and let AI uncover hidden insights in
              minutes.
            </p>
            <div className="cta-actions">
              <Button
                variant="outline"
                className="cta-btn-light"
                onClick={() => navigate('/register')}
              >
                <span>Start Free</span>
                <BsArrowRight aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                className="cta-btn-ghost"
                onClick={handleScrollToContact}
              >
                <span>Contact Sales</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Placeholder Modal */}
      <Modal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        title="InsightIQ AI — Interactive Walkthrough Preview"
        className="demo-modal"
        footer={
          <>
            <Button
              text="Close"
              variant="outline"
              onClick={() => setDemoModalOpen(false)}
            />
            <Button
              text="Get Started Free"
              variant="primary"
              onClick={() => {
                setDemoModalOpen(false);
                navigate('/register');
              }}
            />
          </>
        }
      >
        <div className="demo-modal-body">
          <p>
            Preview how InsightIQ AI transforms a raw CSV or Excel spreadsheet
            into cleaned columns, interactive visualizations, AI insights, and
            downloadable executive reports—with zero SQL or Python.
          </p>
          <HeroIllustration />
        </div>
      </Modal>
    </div>
  );
}

export default Landing;
