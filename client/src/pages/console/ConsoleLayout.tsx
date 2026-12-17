import React from 'react';
import {
  LayoutDashboard,
  FolderGit2,
  Key,
  Cpu,
  BarChart3,
  CreditCard,
  FileText,
  Terminal,
  Settings,
  Webhook,
  Bot,
  Activity,
  Server,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

interface ConsoleLayoutProps {
  currentPath: string;
  navigate: (route: string) => void;
  children: React.ReactNode;
}

export const ConsoleLayout: React.FC<ConsoleLayoutProps> = ({ currentPath, navigate, children }) => {
  const menuItems = [
    { label: 'Overview', path: '/console', icon: LayoutDashboard },
    { label: 'Projects', path: '/console/projects', icon: FolderGit2 },
    { label: 'API Keys', path: '/console/api-keys', icon: Key },
    { label: 'Model Access', path: '/console/models', icon: Cpu },
    { label: 'Usage & Quotas', path: '/console/usage', icon: BarChart3 },
    { label: 'Billing & Invoices', path: '/console/billing', icon: CreditCard },
    { label: 'Request Logs', path: '/console/logs', icon: FileText },
    { label: 'Playground', path: '/console/playground', icon: Terminal },
    { label: 'Autonomous Agents', path: '/console/agents', icon: Bot },
    { label: 'Evaluations', path: '/console/evaluations', icon: Activity },
    { label: 'Deployments', path: '/console/deployments', icon: Server },
    { label: 'Webhooks', path: '/console/webhooks', icon: Webhook },
    { label: 'Settings', path: '/console/settings', icon: Settings },
  ];

  return (
    <div className="console-wrapper">
      {/* Sidebar */}
      <aside className="console-sidebar">
        <div className="console-sidebar-header">
          <button
            onClick={() => navigate('/')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: 'none',
              background: 'none',
              color: 'var(--text-muted)',
              fontSize: '12px',
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
              marginBottom: '10px',
            }}
          >
            <ArrowLeft size={13} />
            <span>Return to Website</span>
          </button>
          
          <div style={{
            backgroundColor: 'var(--bg-subtle)',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: '12px',
          }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              CURRENT PROJECT
            </div>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Enterprise Core Frontier
            </div>
            <div style={{ fontSize: '11px', color: 'var(--accent-crimson)', fontWeight: 500 }}>
              Ultra Pro Plan
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <div
                key={item.path}
                className={`console-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={16} style={{ color: isActive ? 'var(--accent-azure)' : 'inherit' }} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>

        {/* AGI Quick Link in console */}
        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-silk)' }}>
          <button
            className="btn btn-azure-outline btn-sm"
            style={{ width: '100%' }}
            onClick={() => navigate('/studio/agi-asi')}
          >
            <Sparkles size={13} />
            <span>Open AGI Studio</span>
          </button>
        </div>
      </aside>

      {/* Main Console Workspace */}
      <main className="console-main">
        {children}
      </main>
    </div>
  );
};
