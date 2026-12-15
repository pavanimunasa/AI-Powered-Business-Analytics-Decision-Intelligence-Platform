import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BsBarChartFill, BsList, BsX } from 'react-icons/bs';
import Button from '../../common/Button/Button';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', hash: '#home' },
  { label: 'Features', hash: '#features' },
  { label: 'How It Works', hash: '#how-it-works' },
  { label: 'Pricing', hash: '#pricing', badge: 'Coming Soon' },
  { label: 'Contact', hash: '#contact' }
];

function Navbar({
  showSidebarToggle = false,
  onToggleSidebar,
  sidebarExpanded = false,
  sidebarToggleRef,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleSectionClick = (event, hash) => {
    handleCloseMobileMenu();
    if (location.pathname === '/') {
      event.preventDefault();
      if (hash === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleNavigate = (path) => {
    handleCloseMobileMenu();
    navigate(path);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          {showSidebarToggle && (
            <button
              type="button"
              ref={sidebarToggleRef}
              className="navbar-icon-btn navbar-sidebar-toggle"
              onClick={onToggleSidebar}
              aria-label="Toggle dashboard sidebar"
              aria-controls="dashboard-sidebar"
              aria-expanded={sidebarExpanded}
            >
              <BsList />
            </button>
          )}
          <Link to="/" className="navbar-logo" onClick={handleCloseMobileMenu}>
            <span className="navbar-logo-icon" aria-hidden="true">
              <BsBarChartFill />
            </span>
            <span className="navbar-logo-text">InsightIQ AI</span>
          </Link>
        </div>

        <nav
          id="primary-navigation"
          className={`navbar-nav ${mobileMenuOpen ? 'navbar-nav-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <Link
                  to={`/${item.hash}`}
                  onClick={(event) => handleSectionClick(event, item.hash)}
                  className="navbar-link"
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="navbar-badge">{item.badge}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <Button
              text="Login"
              variant="ghost"
              onClick={() => handleNavigate('/login')}
            />
            <Button
              text="Get Started"
              variant="primary"
              onClick={() => handleNavigate('/register')}
            />
          </div>
        </nav>

        <button
          type="button"
          className="navbar-icon-btn navbar-menu-toggle"
          onClick={handleToggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
        >
          {mobileMenuOpen ? <BsX /> : <BsList />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
