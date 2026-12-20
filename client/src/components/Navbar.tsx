import React, { useState, useEffect } from 'react';
import { Monogram } from './Monogram';
import { Menu, X, ArrowUpRight, Terminal, BookOpen } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1080) {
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
    { label: 'Developers', path: '/developers' },
    { label: 'Models', path: '/models' },
    { label: 'Documentation', path: '/documentation' },
    { label: 'API Reference', path: '/api-reference' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Enterprise', path: '/enterprise' },
    { label: 'Status', path: '/status' },
  ];

  const isRouteActive = (path: string) => {
    if (path === '/documentation' && (currentRoute === '/docs' || currentRoute.startsWith('/docs/'))) return true;
    if (path === '/api-reference' && currentRoute === '/docs/api-reference') return true;
    return currentRoute === path;
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="logo-area" onClick={() => handleNav('/')}>
          <Monogram size={32} />
          <div className="logo-text-group">
            <span className="logo-wordmark">ASTROPIC</span>
            <span className="logo-sub">API PLATFORM</span>
          </div>
        </div>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  className={`nav-link ${isRouteActive(item.path) ? 'active' : ''}`}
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

        <div className="header-actions">
          <button
            className="btn btn-secondary hide-sm"
            onClick={() => handleNav('/playground')}
            title="Interactive API Playground"
          >
            <BookOpen size={14} />
            <span>Playground</span>
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => handleNav('/console')}
            title="Open Developer Console"
          >
            <Terminal size={14} />
            <span>Console</span>
          </button>

          <button
            className="btn btn-primary hide-sm"
            onClick={() => handleNav('/console/api-keys')}
          >
            <span>Get API Access</span>
            <ArrowUpRight size={14} />
          </button>

          <button
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  className={`mobile-nav-link ${isRouteActive(item.path) ? 'active' : ''}`}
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
                href="#/playground"
                className={`mobile-nav-link ${currentRoute === '/playground' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/playground');
                }}
              >
                API Playground
              </a>
            </li>
          </ul>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => handleNav('/console')}>
              Developer Console
            </button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => handleNav('/console/api-keys')}>
              Get API Access
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
