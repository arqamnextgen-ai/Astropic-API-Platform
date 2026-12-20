import React, { useEffect, useState } from 'react';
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
  Sliders,
  Users,
  Bot,
  Activity,
  Server,
  Search,
  BookOpen,
  ArrowLeft,
  User,
} from 'lucide-react';
import { Monogram } from '../../components/Monogram';

interface ConsoleLayoutProps {
  currentPath: string;
  navigate: (route: string) => void;
  selectedProjectId: string;
  setSelectedProjectId: (id: string) => void;
  children: React.ReactNode;
}

export const ConsoleLayout: React.FC<ConsoleLayoutProps> = ({
  currentPath,
  navigate,
  selectedProjectId,
  setSelectedProjectId,
  children,
}) => {
  const [orgs, setOrgs] = useState<any[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState<string>('');
  const [projects, setProjects] = useState<any[]>([]);
  const [usageSummary, setUsageSummary] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const loadContext = () => {
    fetch('/api/org')
      .then(r => r.json())
      .then(d => {
        const list = d.organisations || [];
        setOrgs(list);
        if (!selectedOrgId && list[0]) setSelectedOrgId(list[0].id);
      })
      .catch(() => {});

    fetch('/api/projects')
      .then(r => r.json())
      .then(d => {
        const list = d.projects || [];
        setProjects(list);
        if ((!selectedProjectId || !list.some((p: any) => p.id === selectedProjectId)) && list[0]) {
          setSelectedProjectId(list[0].id);
        }
      })
      .catch(() => {});

    fetch('/api/auth/me').then(r => r.json()).then(d => setUser(d.user)).catch(() => {});
  };

  useEffect(() => {
    loadContext();
  }, []);

  useEffect(() => {
    if (!selectedProjectId) return;
    fetch(`/api/usage/summary?projectId=${encodeURIComponent(selectedProjectId)}`)
      .then(r => r.json())
      .then(setUsageSummary)
      .catch(() => {});
  }, [selectedProjectId, currentPath]);

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const navGroups = [
    {
      label: 'Core',
      items: [
        { label: 'Overview', path: '/console/overview', alias: '/console', icon: LayoutDashboard },
        { label: 'Projects', path: '/console/projects', icon: FolderGit2 },
        { label: 'Models', path: '/console/models', icon: Cpu },
        { label: 'Playground', path: '/console/playground', icon: Terminal },
      ],
    },
    {
      label: 'Security & Keys',
      items: [
        { label: 'API Keys', path: '/console/api-keys', icon: Key },
        { label: 'Team & RBAC', path: '/console/team', icon: Users },
        { label: 'Rate Limits', path: '/console/limits', icon: Sliders },
      ],
    },
    {
      label: 'Observability & Billing',
      items: [
        { label: 'Usage', path: '/console/usage', icon: BarChart3 },
        { label: 'Billing', path: '/console/billing', icon: CreditCard },
        { label: 'Request Logs', path: '/console/logs', icon: FileText },
        { label: 'Webhooks', path: '/console/webhooks', icon: Webhook },
      ],
    },
    {
      label: 'Runtimes & Config',
      items: [
        { label: 'Agents', path: '/console/agents', icon: Bot },
        { label: 'Evaluations', path: '/console/evaluations', icon: Activity },
        { label: 'Deployments', path: '/console/deployments', icon: Server },
        { label: 'Settings', path: '/console/settings', icon: Settings },
      ],
    },
  ];

  const allNavItems = navGroups.flatMap(g => g.items);
  const searchMatches = searchQuery.trim()
    ? allNavItems.filter(i => i.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <div className="console-shell">
      {/* Sidebar */}
      <aside className="console-sidebar">
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 8px 14px', cursor: 'pointer', borderBottom: '1px solid var(--light-border)', marginBottom: '8px' }}
          onClick={() => navigate('/')}
        >
          <Monogram size={28} />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '13.5px', color: 'var(--deep-ink)' }}>
              ASTROPIC
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', color: 'var(--slate)' }}>
              DEVELOPER CONSOLE
            </div>
          </div>
        </div>

        {navGroups.map(group => (
          <div key={group.label}>
            <div className="console-nav-group-label">{group.label}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {group.items.map(item => {
                const Icon = item.icon;
                const active = currentPath === item.path || (item.alias && currentPath === item.alias);
                return (
                  <div
                    key={item.path}
                    className={`console-nav-item ${active ? 'active' : ''}`}
                    onClick={() => navigate(item.path)}
                  >
                    <Icon size={15} />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--light-border)' }}>
          <button
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', justifyContent: 'flex-start' }}
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={13} />
            <span>Public Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Console Body */}
      <div className="console-body">
        {/* Top Developer Bar */}
        <header className="console-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Organisation Selector */}
            <select
              aria-label="Organisation Selector"
              className="select"
              style={{ width: 'auto', minWidth: '150px', fontSize: '12.5px', padding: '5px 10px' }}
              value={selectedOrgId}
              onChange={(e) => setSelectedOrgId(e.target.value)}
            >
              {orgs.map(o => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>

            <span style={{ color: 'var(--border-medium)' }}>/</span>

            {/* Project Selector */}
            <select
              aria-label="Project Selector"
              className="select"
              style={{ width: 'auto', minWidth: '170px', fontSize: '12.5px', padding: '5px 10px', fontWeight: 600 }}
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>

            {/* Environment Pill */}
            {activeProject && (
              <span
                className={`dev-badge ${
                  activeProject.environment === 'production'
                    ? 'badge-teal'
                    : activeProject.environment === 'staging'
                      ? 'badge-amber'
                      : 'badge-neutral'
                }`}
              >
                {activeProject.environment}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
            {/* Global Console Search */}
            <div style={{ position: 'relative', width: '210px' }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '9px', color: 'var(--slate)' }} />
              <input
                type="text"
                className="input"
                placeholder="Search console..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '30px', paddingTop: '5px', paddingBottom: '5px', fontSize: '12.5px' }}
              />
              {searchMatches.length > 0 && (
                <div
                  className="card"
                  style={{
                    position: 'absolute',
                    top: '36px',
                    left: 0,
                    right: 0,
                    padding: '6px',
                    zIndex: 60,
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  {searchMatches.map(m => (
                    <div
                      key={m.path}
                      className="console-nav-item"
                      style={{ padding: '6px 8px', fontSize: '12.5px' }}
                      onClick={() => {
                        navigate(m.path);
                        setSearchQuery('');
                      }}
                    >
                      {m.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Usage Summary Pill */}
            <div
              onClick={() => navigate('/console/usage')}
              style={{
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                padding: '5px 10px',
                borderRadius: '6px',
                border: '1px solid var(--light-border)',
                backgroundColor: 'var(--cloud-white)',
                color: 'var(--deep-ink)',
              }}
              title="Current metered project spend vs monthly limit"
            >
              ${(usageSummary?.current_spend_usd ?? 0).toFixed(4)} / ${usageSummary?.spend_limit_usd ?? 0}
            </div>

            {/* Documentation Link */}
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/documentation')}>
              <BookOpen size={13} />
              <span>Docs</span>
            </button>

            {/* Account Menu */}
            <div style={{ position: 'relative' }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAccountMenu(!showAccountMenu)}
                aria-label="Account Menu"
              >
                <User size={13} />
                <span>{user?.name || 'Engineer'}</span>
              </button>

              {showAccountMenu && (
                <div
                  className="card"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '38px',
                    width: '220px',
                    padding: '12px',
                    zIndex: 60,
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <div style={{ fontSize: '12.5px', fontWeight: 600 }}>{user?.name || 'Lead AI Engineer'}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--slate)', marginBottom: '10px' }}>
                    {user?.email || 'developer@astropic.com'}
                  </div>
                  <div style={{ borderTop: '1px solid var(--light-border)', paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div className="console-nav-item" style={{ padding: '6px 8px', fontSize: '12.5px' }} onClick={() => { navigate('/console/settings'); setShowAccountMenu(false); }}>
                      Account Settings
                    </div>
                    <div className="console-nav-item" style={{ padding: '6px 8px', fontSize: '12.5px' }} onClick={() => { navigate('/console/team'); setShowAccountMenu(false); }}>
                      Team &amp; Permissions
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="console-main">
          {children}
        </main>
      </div>
    </div>
  );
};
