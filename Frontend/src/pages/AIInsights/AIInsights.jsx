import { useEffect, useRef, useState } from 'react';
import {
  BsArrowDownRight,
  BsArrowRight,
  BsArrowUpRight,
  BsBarChartLine,
  BsBell,
  BsCheckCircleFill,
  BsClockHistory,
  BsCloudArrowUp,
  BsCpu,
  BsDatabase,
  BsExclamationTriangle,
  BsFileEarmarkPdf,
  BsFileEarmarkText,
  BsFileEarmarkWord,
  BsLightbulb,
  BsMarkdown,
  BsMic,
  BsPaperclip,
  BsPeople,
  BsPlusLg,
  BsRobot,
  BsSend,
  BsShare,
  BsStars,
  BsTrash,
  BsTrophy,
  BsCurrencyRupee
} from 'react-icons/bs';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/common/Button/Button';
import Card from '../../components/common/Card/Card';
import './AIInsights.css';

const SUGGESTED_QUESTIONS = [
  { title: 'Summarize this dataset', icon: BsFileEarmarkText, tone: 'violet' },
  { title: 'Show sales trends', icon: BsBarChartLine, tone: 'blue' },
  { title: 'Find missing values', icon: BsDatabase, tone: 'amber' },
  { title: 'Which products perform best?', icon: BsTrophy, tone: 'green' },
  { title: 'Predict future sales', icon: BsArrowUpRight, tone: 'pink' },
  { title: 'Generate executive summary', icon: BsLightbulb, tone: 'orange' },
  { title: 'Explain customer behavior', icon: BsPeople, tone: 'cyan' },
  { title: 'Identify anomalies', icon: BsExclamationTriangle, tone: 'red' }
];

const INITIAL_MESSAGES = [
  {
    id: 'm1',
    role: 'user',
    text: 'What is the highest selling category?',
    time: '10:24 AM'
  },
  {
    id: 'm2',
    role: 'assistant',
    text: 'Electronics generated the highest revenue with a 28% contribution to total sales. It also leads in order volume, with laptops and accessories driving the strongest performance.',
    time: '10:24 AM'
  },
  {
    id: 'm3',
    role: 'user',
    text: 'How have sales changed over the last few months?',
    time: '10:25 AM'
  },
  {
    id: 'm4',
    role: 'assistant',
    text: 'Sales are trending upward, growing 18% over the latest period. August was the strongest month, while April showed a short-lived dip worth monitoring.',
    time: '10:25 AM'
  },
  {
    id: 'm5',
    role: 'user',
    text: 'Which region is the most profitable?',
    time: '10:26 AM'
  },
  {
    id: 'm6',
    role: 'assistant',
    text: 'South India leads on profit contribution. Its stronger average order value and consistent Electronics sales make it the top-performing region.',
    time: '10:26 AM'
  },
  {
    id: 'm7',
    role: 'user',
    text: 'Are there any data quality issues I should know about?',
    time: '10:27 AM'
  },
  {
    id: 'm8',
    role: 'assistant',
    text: 'Overall data quality is 94%. I found 132 missing values, primarily in customer contact fields, and a small cluster of missing customer IDs in the East region.',
    time: '10:27 AM'
  },
  {
    id: 'm9',
    role: 'user',
    text: 'What should we focus on next?',
    time: '10:28 AM'
  },
  {
    id: 'm10',
    role: 'assistant',
    text: 'Prioritize replenishing high-performing Electronics inventory, then review the April sales dip and complete missing customer records. These steps can protect momentum while improving retention insights.',
    time: '10:28 AM'
  }
];

const BUSINESS_INSIGHTS = [
  {
    title: 'Highest Revenue Category',
    value: 'Electronics',
    detail: '28% of total revenue',
    icon: BsCpu,
    tone: 'violet',
    trend: '+12.4%',
    direction: 'up'
  },
  {
    title: 'Highest Profit Region',
    value: 'South India',
    detail: 'Leading profit contribution',
    icon: BsBarChartLine,
    tone: 'blue',
    trend: '+8.2%',
    direction: 'up'
  },
  {
    title: 'Best Performing Month',
    value: 'August',
    detail: 'Peak monthly revenue',
    icon: BsStars,
    tone: 'amber',
    trend: '+16.8%',
    direction: 'up'
  },
  {
    title: 'Top Customer Segment',
    value: 'Premium',
    detail: 'Highest lifetime value',
    icon: BsPeople,
    tone: 'green',
    trend: '+6.5%',
    direction: 'up'
  },
  {
    title: 'Average Order Value',
    value: '₹4,820',
    detail: 'Across all transactions',
    icon: BsCurrencyRupee,
    tone: 'pink',
    trend: '+3.1%',
    direction: 'up'
  },
  {
    title: 'Customer Growth',
    value: '18%',
    detail: 'Compared with last quarter',
    icon: BsArrowUpRight,
    tone: 'cyan',
    trend: '+2.4%',
    direction: 'up'
  }
];

const RECOMMENDATIONS = [
  {
    priority: 'High priority',
    title: 'Replenish Electronics inventory',
    description:
      'Demand is leading across categories. Increase safety stock on top-selling products to reduce the risk of missed orders.',
    icon: BsCpu,
    tone: 'violet'
  },
  {
    priority: 'High priority',
    title: 'Focus campaigns in South India',
    description:
      'Build on the region’s strong profit contribution with targeted campaigns for high-value customer segments.',
    icon: BsPeople,
    tone: 'blue'
  },
  {
    priority: 'Medium priority',
    title: 'Complete missing customer records',
    description:
      'Enrich incomplete contact details and customer IDs to improve segmentation and reporting reliability.',
    icon: BsDatabase,
    tone: 'amber'
  },
  {
    priority: 'Medium priority',
    title: 'Strengthen retention campaigns',
    description:
      'Use recent repeat-purchase signals to re-engage customers before their next expected order window.',
    icon: BsStars,
    tone: 'green'
  },
  {
    priority: 'Review',
    title: 'Review low-performing products',
    description:
      'Compare product-level margins and order velocity to identify items that may need pricing or assortment changes.',
    icon: BsBarChartLine,
    tone: 'pink'
  },
  {
    priority: 'Opportunity',
    title: 'Expand premium customer programs',
    description:
      'Premium customers show the highest lifetime value. Consider extending loyalty benefits to similar customer profiles.',
    icon: BsTrophy,
    tone: 'cyan'
  }
];

const ANOMALIES = [
  {
    title: 'Sales dip detected',
    detail: 'Sales dropped sharply in April before recovering the following month.',
    severity: 'Needs review',
    icon: BsArrowDownRight
  },
  {
    title: 'Incomplete regional records',
    detail: 'The East region has a higher-than-average number of missing customer IDs.',
    severity: 'Data quality',
    icon: BsDatabase
  },
  {
    title: 'Negative profit entries',
    detail: 'A small number of Furniture transactions show negative profit values.',
    severity: 'Needs review',
    icon: BsCurrencyRupee
  },
  {
    title: 'Churn signal rising',
    detail: 'One customer segment has a growing gap between expected and actual purchases.',
    severity: 'Watch closely',
    icon: BsPeople
  }
];

const AI_METRICS = [
  { label: 'Revenue Growth', value: '+18%', detail: 'vs. previous quarter', icon: BsArrowUpRight, tone: 'green' },
  { label: 'Customer Retention', value: '92%', detail: 'retained customers', icon: BsPeople, tone: 'blue' },
  { label: 'Profit Margin', value: '31%', detail: 'average net margin', icon: BsCurrencyRupee, tone: 'violet' },
  { label: 'Forecast Accuracy', value: '96%', detail: 'model confidence', icon: BsStars, tone: 'amber' },
  { label: 'Data Quality', value: '94%', detail: 'dataset health score', icon: BsCheckCircleFill, tone: 'green' }
];

const RECENT_CONVERSATIONS = [
  { title: 'Dataset Summary', time: '2 mins ago', icon: BsDatabase },
  { title: 'Revenue Analysis', time: '10 mins ago', icon: BsBarChartLine },
  { title: 'Customer Insights', time: 'Yesterday', icon: BsPeople },
  { title: 'Prediction Analysis', time: 'Yesterday', icon: BsStars },
  { title: 'Weekly Report', time: '2 days ago', icon: BsFileEarmarkText }
];

const EXPORT_OPTIONS = [
  { title: 'Download PDF', description: 'A polished, shareable report', icon: BsFileEarmarkPdf },
  { title: 'Download Word', description: 'An editable document', icon: BsFileEarmarkWord },
  { title: 'Download Markdown', description: 'A lightweight text export', icon: BsMarkdown },
  { title: 'Copy Conversation', description: 'Keep a copy of this chat', icon: BsFileEarmarkText },
  { title: 'Share Insights', description: 'Share with your team', icon: BsShare }
];

const MOCK_ANSWERS = [
  'Based on the uploaded dataset, Electronics is performing strongly with 28% of total revenue. Consider reviewing its product-level trends and inventory coverage to maintain momentum.',
  'The data shows an overall upward trend, with revenue growth of 18% over the latest period. August is the strongest month; April’s brief dip is the main exception.',
  'The dataset has a 94% quality score, with 132 missing values. Most gaps are in customer contact details, with additional missing customer IDs in the East region.',
  'Electronics leads product performance, while South India contributes the highest profit. Premium customers also show the strongest lifetime value.',
  'A simple forward-looking view suggests continued growth if recent momentum holds. Treat this as a directional estimate, especially around the April anomaly.',
  'The executive picture is positive: revenue is growing, customer retention is strong, and data quality is high. Inventory planning and record completion are the clearest next steps.',
  'Premium customers have the highest lifetime value, and repeat purchasing is improving. Targeted retention campaigns can help preserve that momentum.',
  'I found a few patterns to review: an April sales dip, missing customer IDs in the East, negative Furniture profit entries, and a rising churn signal in one segment.'
];

function getMockAnswer(question) {
  const prompt = question.toLowerCase();
  if (prompt.includes('missing') || prompt.includes('quality')) return MOCK_ANSWERS[2];
  if (prompt.includes('trend') || prompt.includes('sales')) return MOCK_ANSWERS[1];
  if (prompt.includes('product') || prompt.includes('category') || prompt.includes('best')) return MOCK_ANSWERS[3];
  if (prompt.includes('predict') || prompt.includes('forecast')) return MOCK_ANSWERS[4];
  if (prompt.includes('executive') || prompt.includes('summar')) return MOCK_ANSWERS[5];
  if (prompt.includes('customer') || prompt.includes('behavior')) return MOCK_ANSWERS[6];
  if (prompt.includes('anomal')) return MOCK_ANSWERS[7];
  return MOCK_ANSWERS[0];
}

function SectionHeading({ title, description, action }) {
  return (
    <div className="ai-section-heading">
      <div>
        <h3 className="ai-section-title">{title}</h3>
        {description && <p className="ai-section-description">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function ChatBubble({ message }) {
  const isAssistant = message.role === 'assistant';
  return (
    <article className={`ai-chat-message ${isAssistant ? 'ai-chat-message-assistant' : 'ai-chat-message-user'}`}>
      {isAssistant && (
        <span className="ai-chat-avatar ai-chat-avatar-assistant" aria-label="AI assistant">
          <BsStars aria-hidden="true" />
        </span>
      )}
      <div className="ai-chat-message-content">
        <div className="ai-chat-message-meta">
          <strong>{isAssistant ? 'InsightIQ Assistant' : 'You'}</strong>
          <time>{message.time}</time>
        </div>
        <p>{message.text}</p>
      </div>
      {!isAssistant && (
        <span className="ai-chat-avatar ai-chat-avatar-user" aria-label="You">
          P
        </span>
      )}
    </article>
  );
}

function SuggestionCard({ title, icon: Icon, tone, onSelect, disabled }) {
  return (
    <button
      type="button"
      className="ai-suggestion-card"
      onClick={() => onSelect(title)}
      disabled={disabled}
    >
      <span className={`ai-suggestion-icon ai-tone-${tone}`} aria-hidden="true">
        <Icon />
      </span>
      <span className="ai-suggestion-title">{title}</span>
      <BsArrowRight className="ai-suggestion-arrow" aria-hidden="true" />
    </button>
  );
}

function InsightCard({ item }) {
  const Icon = item.icon;
  const TrendIcon = item.direction === 'down' ? BsArrowDownRight : BsArrowUpRight;
  return (
    <article className="ai-insight-card">
      <div className="ai-insight-card-top">
        <span className={`ai-insight-icon ai-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
        <span className="ai-insight-trend"><TrendIcon aria-hidden="true" />{item.trend}</span>
      </div>
      <span className="ai-insight-label">{item.title}</span>
      <strong className="ai-insight-value">{item.value}</strong>
      <span className="ai-insight-detail">{item.detail}</span>
    </article>
  );
}

function RecommendationCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="ai-recommendation-card">
      <span className={`ai-recommendation-icon ai-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <div className="ai-recommendation-content">
        <span className={`ai-priority ai-priority-${item.tone}`}>{item.priority}</span>
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
      <BsArrowRight className="ai-recommendation-arrow" aria-hidden="true" />
    </article>
  );
}

function MetricCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="ai-metric-card">
      <span className={`ai-metric-icon ai-tone-${item.tone}`} aria-hidden="true"><Icon /></span>
      <span className="ai-metric-label">{item.label}</span>
      <strong className="ai-metric-value">{item.value}</strong>
      <span className="ai-metric-detail">{item.detail}</span>
    </article>
  );
}

function ConversationCard({ item }) {
  const Icon = item.icon;
  return (
    <button type="button" className="ai-history-card">
      <span className="ai-history-icon" aria-hidden="true"><Icon /></span>
      <span className="ai-history-copy">
        <strong>{item.title}</strong>
        <time>{item.time}</time>
      </span>
      <BsArrowRight className="ai-history-arrow" aria-hidden="true" />
    </button>
  );
}

function ExportCard({ item }) {
  const Icon = item.icon;
  return (
    <button type="button" className="ai-export-card">
      <span className="ai-export-icon" aria-hidden="true"><Icon /></span>
      <strong>{item.title}</strong>
      <span>{item.description}</span>
    </button>
  );
}

function AIInsights() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [question, setQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef(null);
  const chatScrollRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  useEffect(() => () => window.clearTimeout(typingTimeoutRef.current), []);

  const startNewChat = () => {
    window.clearTimeout(typingTimeoutRef.current);
    setMessages([]);
    setQuestion('');
    setIsTyping(false);
  };

  const sendQuestion = (value = question) => {
    const text = value.trim();
    if (!text || isTyping) return;

    const now = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    });
    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: 'user', text, time: now }
    ]);
    setQuestion('');
    setIsTyping(true);
    typingTimeoutRef.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: getMockAnswer(text),
          time: new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit'
          })
        }
      ]);
      setIsTyping(false);
    }, 850);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendQuestion();
  };

  return (
    <div className="ai-insights-page">
      <DashboardHeader />

      <section className="ai-page-header" aria-label="AI Insights page header">
        <div>
          <div className="ai-eyebrow"><BsStars aria-hidden="true" /> YOUR DATA, UNDERSTOOD</div>
          <h2 className="ai-page-title">AI Insights</h2>
          <p className="ai-page-subtitle">
            Ask questions and uncover intelligent business insights from your dataset.
          </p>
        </div>
        <div className="ai-page-actions">
          <Button variant="primary" onClick={startNewChat}>
            <BsPlusLg aria-hidden="true" /><span>New Chat</span>
          </Button>
          <Button variant="outline">
            <BsCloudArrowUp aria-hidden="true" /><span>Export Chat</span>
          </Button>
          <button type="button" className="ai-clear-button" onClick={startNewChat}>
            <BsTrash aria-hidden="true" /><span>Clear Chat</span>
          </button>
        </div>
      </section>

      <div className="ai-sections-stack">
        <section className="ai-welcome-card" aria-label="Welcome to AI insights">
          <div className="ai-welcome-copy">
            <span className="ai-welcome-badge"><BsStars aria-hidden="true" /> DATA ANALYST</span>
            <h2>Hello <span aria-hidden="true">👋</span><br />I’m your AI Data Analyst.</h2>
            <p>Ask me anything about your uploaded dataset. I’ll help you turn data into clear, actionable decisions.</p>
            <div className="ai-welcome-example">
              <span>Try asking</span>
              <span>“Which category has the highest sales?”</span>
            </div>
          </div>
          <div className="ai-welcome-visual" aria-hidden="true">
            <div className="ai-orbit ai-orbit-one" />
            <div className="ai-orbit ai-orbit-two" />
            <div className="ai-orbit ai-orbit-three" />
            <span className="ai-orbit-dot ai-orbit-dot-one" />
            <span className="ai-orbit-dot ai-orbit-dot-two" />
            <span className="ai-orbit-dot ai-orbit-dot-three" />
            <div className="ai-welcome-robot"><BsRobot /></div>
            <span className="ai-visual-spark ai-visual-spark-one"><BsStars /></span>
            <span className="ai-visual-spark ai-visual-spark-two"><BsLightbulb /></span>
          </div>
          <div className="ai-welcome-footer">
            <span><span className="ai-status-dot" /> Connected to <strong>Retail Sales 2024.csv</strong></span>
            <span><BsDatabase aria-hidden="true" /> 10,452 records <i /> 18 columns</span>
          </div>
        </section>

        <section className="ai-section" aria-label="Suggested questions">
          <SectionHeading
            title="Where should we start?"
            description="Choose a prompt to explore your data"
          />
          <div className="ai-suggestions-grid">
            {SUGGESTED_QUESTIONS.map((item) => (
              <SuggestionCard
                key={item.title}
                title={item.title}
                icon={item.icon}
                tone={item.tone}
                onSelect={sendQuestion}
                disabled={isTyping}
              />
            ))}
          </div>
        </section>

        <section className="ai-chat-panel" aria-label="AI conversation">
          <div className="ai-chat-header">
            <div className="ai-chat-title-group">
              <span className="ai-chat-header-icon"><BsStars aria-hidden="true" /></span>
              <div>
                <h3>Conversation</h3>
                <span><span className="ai-status-dot" /> AI Analyst <i /> Retail Sales 2024.csv</span>
              </div>
            </div>
            <div className="ai-chat-header-actions">
              <span className="ai-chat-privacy"><BsCheckCircleFill aria-hidden="true" /> Private session</span>
              <button type="button" className="ai-icon-button" onClick={startNewChat} aria-label="Start a new chat">
                <BsPlusLg aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={`ai-chat-body ${messages.length ? '' : 'ai-chat-body-empty'}`} ref={chatScrollRef}>
            {messages.length ? (
              <div className="ai-chat-messages" aria-live="polite">
                {messages.map((message) => <ChatBubble key={message.id} message={message} />)}
                {isTyping && (
                  <div className="ai-typing-row" role="status" aria-label="AI is responding">
                    <span className="ai-chat-avatar ai-chat-avatar-assistant"><BsStars aria-hidden="true" /></span>
                    <span className="ai-typing-indicator"><i /><i /><i /></span>
                  </div>
                )}
              </div>
            ) : (
              <div className="ai-empty-state">
                <span className="ai-empty-illustration"><BsStars aria-hidden="true" /></span>
                <h3>Start a New Conversation</h3>
                <p>Ask your first question about your uploaded dataset.</p>
                <Button variant="primary" onClick={() => inputRef.current?.focus()}>
                  <BsStars aria-hidden="true" /><span>Ask AI</span>
                </Button>
              </div>
            )}
          </div>

          <form className="ai-chat-composer" onSubmit={handleSubmit}>
            <label htmlFor="ai-chat-input" className="sr-only">Ask a question about your dataset</label>
            <textarea
              id="ai-chat-input"
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  handleSubmit(event);
                }
              }}
              placeholder="Ask anything about your dataset..."
              rows={1}
              disabled={isTyping}
            />
            <div className="ai-composer-footer">
              <div className="ai-composer-tools">
                <button type="button" className="ai-composer-tool" aria-label="Attach a file">
                  <BsPaperclip aria-hidden="true" />
                </button>
                <button type="button" className="ai-composer-tool" aria-label="Use voice input">
                  <BsMic aria-hidden="true" />
                </button>
                <span>AI can make mistakes. Check important information.</span>
              </div>
              <button
                type="submit"
                className="ai-send-button"
                disabled={!question.trim() || isTyping}
                aria-label="Send message"
              >
                <BsSend aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>

        <section className="ai-section" aria-label="Dataset summary">
          <SectionHeading
            title="Your dataset at a glance"
            description="A quick read on the data powering these insights"
          />
          <Card className="ai-summary-card">
            <div className="ai-summary-intro">
              <span className="ai-summary-icon"><BsDatabase aria-hidden="true" /></span>
              <div>
                <span className="ai-summary-kicker">AI GENERATED SUMMARY</span>
                <h3>Retail Sales 2024.csv</h3>
                <p>Your data is in great shape and showing positive momentum.</p>
              </div>
            </div>
            <div className="ai-summary-stats">
              <div><BsFileEarmarkText aria-hidden="true" /><strong>10,452</strong><span>records</span></div>
              <div><BsDatabase aria-hidden="true" /><strong>18</strong><span>columns</span></div>
              <div><BsCheckCircleFill aria-hidden="true" /><strong>94%</strong><span>data quality</span></div>
              <div><BsExclamationTriangle aria-hidden="true" /><strong>132</strong><span>missing values</span></div>
            </div>
            <div className="ai-summary-observations">
              <span><BsArrowUpRight aria-hidden="true" /> Sales are increasing steadily over recent months.</span>
              <span><BsPeople aria-hidden="true" /> Customer retention is improving across key segments.</span>
            </div>
          </Card>
        </section>

        <section className="ai-section" aria-label="Business insights">
          <SectionHeading
            title="Business insights"
            description="Signals worth knowing from your latest data"
            action={<span className="ai-section-tag"><BsStars aria-hidden="true" /> AI generated</span>}
          />
          <div className="ai-insights-grid">
            {BUSINESS_INSIGHTS.map((item) => <InsightCard key={item.title} item={item} />)}
          </div>
        </section>

        <section className="ai-section" aria-label="AI recommendations">
          <SectionHeading
            title="Recommended next steps"
            description="Practical actions based on the patterns in your dataset"
          />
          <div className="ai-recommendations-grid">
            {RECOMMENDATIONS.map((item) => <RecommendationCard key={item.title} item={item} />)}
          </div>
        </section>

        <section className="ai-section" aria-label="Anomaly detection">
          <SectionHeading
            title="Anomaly detection"
            description="Unusual patterns that may need a closer look"
            action={<span className="ai-anomaly-count"><BsExclamationTriangle aria-hidden="true" /> 4 to review</span>}
          />
          <div className="ai-anomalies-grid">
            {ANOMALIES.map((item) => {
              const Icon = item.icon;
              return (
                <article className="ai-anomaly-card" key={item.title}>
                  <span className="ai-anomaly-icon"><Icon aria-hidden="true" /></span>
                  <div className="ai-anomaly-copy">
                    <div className="ai-anomaly-title-row">
                      <h4>{item.title}</h4>
                      <span>{item.severity}</span>
                    </div>
                    <p>{item.detail}</p>
                  </div>
                  <BsArrowRight className="ai-anomaly-arrow" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="ai-section" aria-label="Key business metrics">
          <SectionHeading
            title="Key business metrics"
            description="Performance indicators at a glance"
          />
          <div className="ai-metrics-grid">
            {AI_METRICS.map((item) => <MetricCard key={item.label} item={item} />)}
          </div>
        </section>

        <div className="ai-bottom-grid">
          <section className="ai-section" aria-label="Recent AI conversations">
            <SectionHeading
              title="Recent conversations"
              description="Pick up where you left off"
              action={<button type="button" className="ai-text-action">View all <BsArrowRight aria-hidden="true" /></button>}
            />
            <Card className="ai-history-list">
              {RECENT_CONVERSATIONS.map((item) => <ConversationCard key={item.title} item={item} />)}
            </Card>
          </section>
          <section className="ai-section" aria-label="Export options">
            <SectionHeading
              title="Take your insights with you"
              description="Export or share this conversation"
            />
            <div className="ai-export-grid">
              {EXPORT_OPTIONS.map((item) => <ExportCard key={item.title} item={item} />)}
            </div>
          </section>
        </div>

        <div className="ai-data-footnote">
          <BsClockHistory aria-hidden="true" />
          <span>Insights based on your latest upload</span>
          <i />
          <span>Updated just now</span>
          <span className="ai-data-footnote-spacer" />
          <BsBell aria-hidden="true" />
          <span>Sample insights for demonstration</span>
        </div>
      </div>
    </div>
  );
}

export default AIInsights;
