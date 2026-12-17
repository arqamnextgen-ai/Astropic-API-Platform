import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ModelsPage } from './pages/ModelsPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { ApiPage } from './pages/ApiPage';
import { PricingPage } from './pages/PricingPage';
import { DocsLandingPage } from './pages/DocsLandingPage';
import { QuickstartPage } from './pages/QuickstartPage';
import { ApiReferencePage } from './pages/ApiReferencePage';
import { SdksPage } from './pages/SdksPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { SecurityPage } from './pages/SecurityPage';
import { EnterprisePage } from './pages/EnterprisePage';
import { ResearchPage } from './pages/ResearchPage';
import { StatusPage } from './pages/StatusPage';
import { ContactPage } from './pages/ContactPage';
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
import { SettingsPage } from './pages/console/SettingsPage';

export function App() {
  const getInitialRoute = () => {
    const hash = window.location.hash.replace('#', '');
    return hash || '/';
  };

  const [currentRoute, setCurrentRoute] = useState<string>(getInitialRoute);
  const [selectedModel, setSelectedModel] = useState<string>('astropic-frontier-1');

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
    // Console Routes
    if (isConsoleRoute) {
      let pageContent: React.ReactNode;
      switch (currentRoute) {
        case '/console/projects':
          pageContent = <ProjectsPage />;
          break;
        case '/console/api-keys':
          pageContent = <ApiKeysPage />;
          break;
        case '/console/models':
          pageContent = <ConsoleModelsPage />;
          break;
        case '/console/usage':
          pageContent = <UsagePage />;
          break;
        case '/console/billing':
          pageContent = <BillingPage />;
          break;
        case '/console/logs':
          pageContent = <LogsPage />;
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
          pageContent = <WebhooksPage />;
          break;
        case '/console/settings':
          pageContent = <SettingsPage />;
          break;
        case '/console':
        default:
          pageContent = <DashboardPage navigate={navigate} />;
          break;
      }
      return (
        <ConsoleLayout currentPath={currentRoute} navigate={navigate}>
          {pageContent}
        </ConsoleLayout>
      );
    }

    // Public Routes
    switch (currentRoute) {
      case '/models':
        return <ModelsPage navigate={navigate} setSelectedModel={setSelectedModel} />;
      case '/capabilities':
        return <CapabilitiesPage navigate={navigate} />;
      case '/api':
        return <ApiPage navigate={navigate} />;
      case '/pricing':
        return <PricingPage navigate={navigate} />;
      case '/docs':
        return <DocsLandingPage navigate={navigate} />;
      case '/docs/quickstart':
        return <QuickstartPage navigate={navigate} />;
      case '/docs/api-reference':
        return <ApiReferencePage navigate={navigate} />;
      case '/docs/sdks':
        return <SdksPage navigate={navigate} />;
      case '/playground':
        return <PlaygroundPage initialModel={selectedModel} />;
      case '/security':
        return <SecurityPage navigate={navigate} />;
      case '/enterprise':
        return <EnterprisePage navigate={navigate} />;
      case '/research':
        return <ResearchPage navigate={navigate} />;
      case '/status':
        return <StatusPage />;
      case '/contact':
        return <ContactPage />;
      case '/studio/agi-asi':
        return <AgiAsiStudioPage navigate={navigate} />;
      case '/':
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar currentRoute={currentRoute} navigate={navigate} />
      <main style={{ flex: 1 }}>{renderContent()}</main>
      {!isConsoleRoute && <Footer navigate={navigate} />}
    </div>
  );
}

export default App;
