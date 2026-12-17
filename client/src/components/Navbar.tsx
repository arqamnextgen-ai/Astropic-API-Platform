import React, { useState, useEffect } from 'react';
import { Monogram } from './Monogram';
import { Menu, X, ArrowUpRight, ShieldCheck, Terminal, Cpu, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close drawer on resize or navigation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNav = (route: string) => {
    navigate(route);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Models', path: '/models' },
    { label: 'Capabilities', path: '/capabilities' },
    { label: 'API Gateway', path: '/api' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Documentation', path: '/docs' },
    { label: 'Playground', path: '/playground' },
    { label: 'Research & AGI', path: '/research' },
  ];

  return (
    <header className="app-header">
      <div className="header-container">
        {/* Logo Area & Baseline Alignment */}
        <div className="logo-area" onClick={() => handleNav('/')}>
          <Monogram size={32} />
          <div className="logo-text-group">
            <span className="logo-wordmark">ASTROPIC</span>
            <span className="logo-sub">API PLATFORM</span>
          </div>
        </div>

        {/* Desktop Navigation along uniform baseline */}
        <nav>
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  className={`nav-link ${currentRoute === item.path ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Actions (Standardized 36px Height) */}
        <div className="header-actions">
          {/* Secondary Action: Console / Developer Access */}
          <button
            className="btn btn-secondary"
            onClick={() => handleNav('/console')}
            title="Open Astropic Developer Console"
          >
            <Terminal size={14} />
            <span>Console</span>
          </button>

          {/* Special AGI/ASI Panel Access */}
          <button
            className="btn btn-secondary"
            onClick={() => handleNav('/studio/agi-asi')}
            title="Launch Frontier AGI / ASI Research Panel"
            style={{ display: window.innerWidth > 1200 ? 'inline-flex' : 'none' }}
          >
            <Sparkles size={14} />
            <span>AGI Studio</span>
          </button>

          {/* Primary Action: Get Astropic API */}
          <button
            className="btn btn-primary"
            onClick={() => handleNav('/console/api-keys')}
          >
            <span>Get Astropic API</span>
            <ArrowUpRight size={14} />
          </button>

          {/* Hamburger button for <= 1024px */}
          <button
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Accessible Full-Width Slide-Down Drawer for <= 1024px & 480px */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  className="mobile-nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#/security"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/security');
                }}
              >
                Security & Isolation
              </a>
            </li>
            <li>
              <a
                href="#/enterprise"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/enterprise');
                }}
              >
                Enterprise Offering
              </a>
            </li>
            <li>
              <a
                href="#/status"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/status');
                }}
              >
                Service Status
              </a>
            </li>
            <li>
              <a
                href="#/contact"
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/contact');
                }}
              >
                Contact & Support
              </a>
            </li>
          </ul>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
            <button
              className="btn btn-azure"
              style={{ width: '100%' }}
              onClick={() => handleNav('/studio/agi-asi')}
            >
              <Sparkles size={16} />
              Launch AGI & ASI Studio
            </button>
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => handleNav('/console/api-keys')}
            >
              Get Astropic API Keys
            </button>
            <button
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={() => handleNav('/console')}
            >
              Open Developer Console
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
