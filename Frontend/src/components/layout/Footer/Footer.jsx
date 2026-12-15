import { Link } from 'react-router-dom';
import {
  BsBarChartFill,
  BsEnvelopeFill,
  BsGithub,
  BsLinkedin,
  BsTwitter
} from 'react-icons/bs';
import './Footer.css';

const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/#about' },
      { label: 'Careers', to: '/#careers' },
      { label: 'Blog', to: '/#blog' }
    ]
  },
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Pricing', to: '/#pricing' },
      { label: 'Updates', to: '/#how-it-works' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/#how-it-works' },
      { label: 'Help Center', to: '/#contact' },
      { label: 'Community', to: '/#testimonials' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/#privacy' },
      { label: 'Terms', to: '/#terms' },
      { label: 'Cookies', to: '/#cookies' }
    ]
  }
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#contact', icon: BsLinkedin },
  { label: 'GitHub', href: '#contact', icon: BsGithub },
  { label: 'Twitter', href: '#contact', icon: BsTwitter },
  { label: 'Email', href: 'mailto:hello@insightiq.ai', icon: BsEnvelopeFill }
];

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon" aria-hidden="true">
                <BsBarChartFill />
              </span>
              <span>InsightIQ AI</span>
            </Link>
            <p className="footer-brand-desc">
              AI-Powered Data Analytics Platform for faster insights, smart
              visualizations, and predictive decision intelligence.
            </p>
          </div>

          <div className="footer-columns">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="footer-column">
                <h3 className="footer-column-title">{column.title}</h3>
                <ul className="footer-column-list">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="footer-link">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; 2026 InsightIQ AI. All rights reserved.
          </p>

          <div className="footer-socials" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer-social-link"
                  aria-label={social.label}
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
