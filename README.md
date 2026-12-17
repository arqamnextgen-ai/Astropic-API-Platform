# ASTROPIC API PLATFORM

> **"One API. A Universe of AI Capabilities."**

An independent, full-stack AI API Platform, Sovereign API Gateway, Foundation Model Registry, Multimodal Engine, Autonomous Agent Orchestrator, and Developer Console built with **TypeScript**, **Node.js / Express**, and **React / Vite**.

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Model Registry](#model-registry)
- [Directory Structure](#directory-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running Locally](#running-locally)
  - [Building for Production](#building-for-production)
- [Running Tests](#running-tests)
- [API Endpoints](#api-endpoints)
- [Web Portal & Developer Console](#web-portal--developer-console)
- [Documentation](#documentation)

---

## Architecture Overview

- **Sovereign API Gateway (`server/`):**
  - OpenAI-SDK-compatible endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/models`) alongside native Astropic Sovereign endpoints (`/v1/agents`, `/v1/multimodal`, `/v1/evaluations`, `/v1/usage`).
  - Supports REST responses, Server-Sent Events (SSE) streaming, structured JSON outputs, and tool calling.
  - Token-bucket rate limiter (`server/src/rateLimiter.ts`) with per-key quota enforcement and reset metadata.
  - Usage and cost metering derived directly from model pricing matrices (`server/src/providerRouter.ts`).
- **Cryptographic Key Vault (`server/src/db.ts`):**
  - Zero-trust key storage using `SHA-256` digests (`sk-astropic-...` prefix); plaintext keys are displayed only once at creation time.
  - Automatic initialization of a local JSON store (`server/data/astropic_store.json`) with demo project, logs, and agent task seeds when starting fresh.
- **Autonomous Agent Engine (`server/src/agentRunner.ts`):**
  - Deterministic multi-step execution state machine:
    `QUEUED` → `PLANNING` → `AWAITING_APPROVAL` → `RUNNING` → `VERIFYING` → `COMPLETED` (with `FAILED` and `CANCELLED` terminal states).
- **Developer Console & AGI/ASI Studio (`client/`):**
  - Public platform pages, interactive API playground, SDK guides, and an interactive **AGI & ASI Research Studio** (`/studio/agi-asi`) featuring `AgiAsiVisualizer`.
  - Full **Developer Console** (`/console`) for managing projects, API keys, usage, billing, logs, agents, evaluations, deployments, webhooks, and settings.

---

## Model Registry

Defined in [`server/src/modelRegistry.ts`](server/src/modelRegistry.ts):

| Model ID | Name | Family | Context Window | Max Output | Input Modalities |
| :--- | :--- | :--- | ---: | ---: | :--- |
| `astropic-frontier-1` | Astropic Frontier Ultra | Frontier | 2,000,000 | 8,192 | text, image, document, audio |
| `astropic-frontier-reasoning-1` | Astropic Frontier Reasoning | Frontier | 1,000,000 | 16,384 | text, code, document |
| `astropic-quantum-1` | Astropic Quantum Standard | Quantum | 256,000 | 4,096 | text, image |
| `astropic-quantum-flash` | Astropic Quantum Flash | Quantum | 128,000 | 4,096 | text, code |
| `astropic-multimodal-studio` | Astropic Omnimodal 1.2 | Omnimodal | 512,000 | 4,096 | text, image, audio, video |
| `astropic-embed-dense-v2` | Astropic Dense Embeddings | Embedding | 8,192 | 1,536 | text (vector output) |
| `astropic-code-synthesizer` | Astropic CodeForge Pro | Code | 128,000 | 8,192 | text, code |
| `astropic-aurix-enterprise-v1` | Aurix Enterprise Orchestrator | Aurix | 256,000 | 8,192 | text, document |

---

## Directory Structure

```text
├── docs/
│   ├── ASTROPIC_AGI_ASI_RESEARCH_ROADMAP.md
│   ├── ASTROPIC_API_SPECIFICATION.md
│   ├── ASTROPIC_AURIX_INTEGRATION.md
│   ├── ASTROPIC_BILLING_ARCHITECTURE.md
│   ├── ASTROPIC_IMPLEMENTATION_AUDIT.md
│   ├── ASTROPIC_MODEL_REGISTRY.md
│   ├── ASTROPIC_PRODUCT_ARCHITECTURE.md
│   ├── ASTROPIC_SECURITY_ARCHITECTURE.md
│   └── ASTROPIC_TEST_REPORT.md
├── server/
│   ├── src/
│   │   ├── routes/             # REST endpoints (auth, keys, projects, chat, agents, billing, etc.)
│   │   ├── tests/
│   │   │   └── api.test.ts     # Automated integration test suite
│   │   ├── agentRunner.ts      # Deterministic agent state machine
│   │   ├── config.ts           # Environment & server configuration
│   │   ├── db.ts               # JSON file store & SHA-256 cryptographic key vault
│   │   ├── gateway.ts          # Bearer authentication & rate-limit middleware
│   │   ├── index.ts            # Express server entry point (:4000)
│   │   ├── modelRegistry.ts    # Official model catalog & metadata
│   │   ├── providerRouter.ts   # Inference, streaming, cost metering & embeddings
│   │   └── rateLimiter.ts      # Token-bucket rate limiter
│   ├── package.json
│   └── tsconfig.json
├── client/
│   ├── src/
│   │   ├── components/         # Navbar, Footer, Monogram, CodeBlock, TelemetryBar, AgiAsiVisualizer
│   │   ├── pages/              # Public pages (Home, Models, Capabilities, Docs, Playground, AGI Studio, etc.)
│   │   ├── pages/console/      # Developer Console (Dashboard, Projects, API Keys, Usage, Billing, Agents, etc.)
│   │   ├── styles/index.css    # Design system & typography
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts          # Vite dev server (:3000) with proxy to :4000
├── .env.example                # Sample environment variables (never commit .env)
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (tested on Node.js v24)
- **npm**

### Installation

Install dependencies for both the backend gateway and frontend client:

```bash
npm install --prefix server
npm install --prefix client
```

### Environment Configuration

Environment files (`.env`, `.env.*`) are intentionally excluded via `.gitignore`.
To customize local server settings, copy `.env.example` into `server/.env`:

```bash
cp .env.example server/.env
```

Available variables (defined in [`server/src/config.ts`](server/src/config.ts)):

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `4000` | Port for the Express API Gateway |
| `CLIENT_ORIGIN` | `http://localhost:3000` | Allowed frontend origin |
| `JWT_SECRET` | *(local dev fallback)* | Secret used for signing auth tokens |

### Running Locally

Start both the backend gateway and the frontend development server in separate terminals:

```bash
# Terminal 1: API Gateway (:4000)
npm run server

# Terminal 2: Web Application & Developer Console (:3000)
npm run client
```

The Vite dev server (`http://localhost:3000`) automatically proxies `/v1` and `/api` requests to `http://localhost:4000`.

### Building for Production

```bash
npm run build
npm start
```

---

## Running Tests

Build the server first if `server/dist` does not exist yet, then run the Node.js native test runner:

```bash
npm run build --prefix server
npm test --prefix server
```

This runs [`server/src/tests/api.test.ts`](server/src/tests/api.test.ts) covering:
1. Model registry lineup & capabilities
2. SHA-256 API key hashing & one-time reveal contract
3. Token-bucket rate limiter enforcement
4. Autonomous agent state machine lifecycle
5. Token & USD cost metering accuracy
6. 1,536-dimensional normalized embeddings generation
7. Sovereign reasoning & code synthesis responses

---

## API Endpoints

### Health & Public Models
- `GET /v1/health` and `GET /api/status` — Gateway operational health check
- `GET /v1/models` — List all available models
- `GET /v1/models/:model_id` — Retrieve metadata for a specific model

### Gateway-Protected Endpoints (`Authorization: Bearer <API_KEY>`)
- `POST /v1/chat/completions` — Chat completions (OpenAI SDK compatible, supports streaming & JSON output)
- `POST /v1/completions` — Text completions
- `POST /v1/embeddings` — Dense vector embeddings
- `POST /v1/agents/tasks` — Create an autonomous agent task
- `GET /v1/agents/tasks/:task_id` — Inspect agent task state & steps
- `POST /v1/agents/tasks/:task_id/approve` — Approve a task in `AWAITING_APPROVAL`
- `POST /v1/agents/tasks/:task_id/cancel` — Cancel an active task
- `POST /v1/multimodal/process` — Multimodal inference pipeline
- `POST /v1/evaluations/run` — Run model evaluation benchmarks
- `GET /v1/usage` — Retrieve API usage metrics

### Developer Console Endpoints (`/api/*`)
- `/api/auth` — Register, login, and profile (`/register`, `/login`, `/me`)
- `/api/projects` — Project creation and management
- `/api/keys` — API key issuance and revocation
- `/api/usage` — Usage ledger and summaries
- `/api/billing` — Plans, invoices, and subscriptions
- `/api/webhooks` — Webhook registration and test delivery
- `/api/aurix` — Aurix enterprise topology and task dispatch

> **Note:** On first boot without an existing store, the server seeds a demo local API key (`sk-astropic-demo-live-key-2026-prod`) and demo developer account in `server/data/astropic_store.json` for local testing.

---

## Web Portal & Developer Console

- **Public Portal:** `/` (Home), `/models`, `/capabilities`, `/api`, `/pricing`, `/docs`, `/docs/quickstart`, `/docs/api-reference`, `/docs/sdks`, `/playground`, `/security`, `/enterprise`, `/research`, `/status`, `/contact`, `/studio/agi-asi`
- **Developer Console:** `/console`, `/console/projects`, `/console/api-keys`, `/console/models`, `/console/usage`, `/console/billing`, `/console/logs`, `/console/playground`, `/console/agents`, `/console/evaluations`, `/console/deployments`, `/console/webhooks`, `/console/settings`

---

## Documentation

Detailed architectural and security specifications are available in the [`docs/`](docs/) directory:

- [Product Architecture](docs/ASTROPIC_PRODUCT_ARCHITECTURE.md)
- [API Specification](docs/ASTROPIC_API_SPECIFICATION.md)
- [Model Registry](docs/ASTROPIC_MODEL_REGISTRY.md)
- [Security Architecture](docs/ASTROPIC_SECURITY_ARCHITECTURE.md)
- [Billing Architecture](docs/ASTROPIC_BILLING_ARCHITECTURE.md)
- [AGI & ASI Research Roadmap](docs/ASTROPIC_AGI_ASI_RESEARCH_ROADMAP.md)
- [Aurix Integration](docs/ASTROPIC_AURIX_INTEGRATION.md)
- [Implementation Audit](docs/ASTROPIC_IMPLEMENTATION_AUDIT.md)
- [Automated Test Report](docs/ASTROPIC_TEST_REPORT.md)
