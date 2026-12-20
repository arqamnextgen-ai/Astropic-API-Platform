import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Public Pages
import { HomePage } from './pages/HomePage';
import { DevelopersPage } from './pages/DevelopersPage';
import { ModelsPage } from './pages/ModelsPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { ApiReferencePage } from './pages/ApiReferencePage';
import { PricingPage } from './pages/PricingPage';
import { EnterprisePage } from './pages/EnterprisePage';
import { SecurityPage } from './pages/SecurityPage';
import { StatusPage } from './pages/StatusPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { ContactPage } from './pages/ContactPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { QuickstartPage } from './pages/QuickstartPage';
import { SdksPage } from './pages/SdksPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { ApiPage } from './pages/ApiPage';
import { ResearchPage } from './pages/ResearchPage';
import { AgiAsiStudioPage } from './pages/AgiAsiStudioPage';

// Console Pages
import { ConsoleLayout } from './pages/console/ConsoleLayout';
import { DashboardPage } from './pages/console/DashboardPage';
import { ProjectsPage } from './pages/console/ProjectsPage';
import { ApiKeysPage } from './pages/console/ApiKeysPage';
import { ConsoleModelsPage } from './pages/console/ConsoleModelsPage';
import { UsagePage } from './pages/console/UsagePage';
import { BillingPage } from './pages/console/BillingPage';
import { LogsPage } from './pages/console/LogsPage';
import { ConsolePlaygroundPage } from './pages/console/ConsolePlaygroundPage';
import { AgentsPage } from './pages/console/AgentsPage';
import { EvaluationsPage } from './pages/console/EvaluationsPage';
import { DeploymentsPage } from './pages/console/DeploymentsPage';
import { WebhooksPage } from './pages/console/WebhooksPage';
import { LimitsPage } from './pages/console/LimitsPage';
import { TeamPage } from './pages/console/TeamPage';
import { SettingsPage } from './pages/console/SettingsPage';

export function App() {
  const getInitialRoute = () => {
    const hash = window.location.hash.replace('#', '');
    return hash || '/';
  };

  const [currentRoute, setCurrentRoute] = useState<string>(getInitialRoute);
  const [selectedModel, setSelectedModel] = useState<string>('astropic-frontier-1');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj_astropic_default_01');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setCurrentRoute(hash || '/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentRoute(path);
    window.scrollTo(0, 0);
  };

  const isConsoleRoute = currentRoute.startsWith('/console');

  const renderContent = () => {
    if (isConsoleRoute) {
      let pageContent: React.ReactNode;
      switch (currentRoute) {
        case '/console/projects':
          pageContent = <ProjectsPage />;
          break;
        case '/console/api-keys':
          pageContent = <ApiKeysPage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/models':
          pageContent = <ConsoleModelsPage />;
          break;
        case '/console/usage':
          pageContent = <UsagePage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/billing':
          pageContent = <BillingPage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/logs':
          pageContent = <LogsPage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/playground':
          pageContent = <ConsolePlaygroundPage />;
          break;
        case '/console/agents':
          pageContent = <AgentsPage />;
          break;
        case '/console/evaluations':
          pageContent = <EvaluationsPage />;
          break;
        case '/console/deployments':
          pageContent = <DeploymentsPage />;
          break;
        case '/console/webhooks':
          pageContent = <WebhooksPage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/limits':
          pageContent = <LimitsPage selectedProjectId={selectedProjectId} />;
          break;
        case '/console/team':
          pageContent = <TeamPage />;
          break;
        case '/console/settings':
          pageContent = <SettingsPage />;
          break;
        case '/console/overview':
        case '/console':
        default:
          pageContent = <DashboardPage navigate={navigate} selectedProjectId={selectedProjectId} />;
          break;
      }
      return (
        <ConsoleLayout
          currentPath={currentRoute}
          navigate={navigate}
          selectedProjectId={selectedProjectId}
          setSelectedProjectId={setSelectedProjectId}
        >
          {pageContent}
        </ConsoleLayout>
      );
    }

    switch (currentRoute) {
      case '/developers':
        return <DevelopersPage navigate={navigate} />;
      case '/models':
        return <ModelsPage navigate={navigate} setSelectedModel={setSelectedModel} />;
      case '/documentation':
      case '/docs':
        return <DocumentationPage navigate={navigate} />;
      case '/api-reference':
      case '/docs/api-reference':
        return <ApiReferencePage />;
      case '/pricing':
        return <PricingPage navigate={navigate} />;
      case '/enterprise':
        return <EnterprisePage navigate={navigate} />;
      case '/security':
        return <SecurityPage navigate={navigate} />;
      case '/status':
        return <StatusPage />;
      case '/changelog':
        return <ChangelogPage />;
      case '/contact':
        return <ContactPage />;
      case '/playground':
        return <PlaygroundPage initialModel={selectedModel} />;
      case '/docs/quickstart':
        return <QuickstartPage navigate={navigate} />;
      case '/docs/sdks':
        return <SdksPage navigate={navigate} />;
      case '/capabilities':
        return <CapabilitiesPage navigate={navigate} />;
      case '/api':
        return <ApiPage navigate={navigate} />;
      case '/research':
        return <ResearchPage navigate={navigate} />;
      case '/studio/agi-asi':
        return <AgiAsiStudioPage navigate={navigate} />;
      case '/':
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  if (isConsoleRoute) {
    return <>{renderContent()}</>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar currentRoute={currentRoute} navigate={navigate} />
      <main style={{ flex: 1 }}>{renderContent()}</main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default App;
