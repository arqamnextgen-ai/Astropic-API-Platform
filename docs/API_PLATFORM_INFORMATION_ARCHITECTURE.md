# API PLATFORM INFORMATION ARCHITECTURE

Defined in [`client/src/App.tsx`](../client/src/App.tsx), [`client/src/components/Navbar.tsx`](../client/src/components/Navbar.tsx), and [`client/src/pages/console/ConsoleLayout.tsx`](../client/src/pages/console/ConsoleLayout.tsx).

## 1. Public Website Routes

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero ("Build with Intelligence. Integrate with Confidence."), 10 infrastructure sections |
| `/developers` | `DevelopersPage` | Developer ecosystem, API workflows, playground & security links |
| `/models` | `ModelsPage` | Live `GET /v1/models` catalog with family filter & playground handoff |
| `/documentation` (`/docs`) | `DocumentationPage` | Sidebar docs covering Auth, Scopes, Models, Endpoints, Errors, Rate Limits, SDKs, Webhooks, Versioning |
| `/api-reference` (`/docs/api-reference`) | `ApiReferencePage` | Verified cURL requests and 200 OK schemas for `/v1/*` |
| `/pricing` | `PricingPage` | Configured 9 plan tiers (`GET /api/billing/plans`) + per-model token rates |
| `/enterprise` | `EnterprisePage` | Organisation RBAC & live `GET /api/aurix/topology` status |
| `/security` | `SecurityPage` | SHA-256 key vault, scope checks, rotation, and spend guardrails |
| `/status` | `StatusPage` | Live `GET /api/status` subsystems, latency, and regions |
| `/changelog` | `ChangelogPage` | Live `GET /api/changelog` release history |
| `/contact` | `ContactPage` | Engineering & enterprise inquiry form |
| `/playground` | `PlaygroundPage` | Dark-mode 3-column interactive API playground |

## 2. Developer Console Routes

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/console` & `/console/overview` | `DashboardPage` | Real project KPIs, request timeline, model distribution, health & recent activity |
| `/console/projects` | `ProjectsPage` | Multi-environment project creation & spend limits |
| `/console/models` | `ConsoleModelsPage` | Authenticated model catalog inspection |
| `/console/api-keys` | `ApiKeysPage` | Key creation, scopes, expiration, rotation, and revocation |
| `/console/usage` | `UsagePage` | Token breakdown & ledger expense table |
| `/console/billing` | `BillingPage` | Active plan subscription, payment methods, metered cycle statements |
| `/console/logs` | `LogsPage` | Filterable request log stream with JSON detail inspector |
| `/console/webhooks` | `WebhooksPage` | Endpoint registration & test event delivery |
| `/console/limits` | `LimitsPage` | Monthly spend cap, RPM limit, and alert threshold editor |
| `/console/team` | `TeamPage` | Organisation team invites, role changes, and member removal |
| `/console/settings` | `SettingsPage` | Data retention and failover policy settings |
| `/console/playground`, `/console/agents`, `/console/evaluations`, `/console/deployments` | Console workspaces | Interactive playground, agent state machine, evals, and deployments |
