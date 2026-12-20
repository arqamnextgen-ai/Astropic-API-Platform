# ASTROPIC API PLATFORM

> **"Intelligence. Integrated."**

An independent AI API Infrastructure and Developer Platform by **ASTROPIC AI** — built with **TypeScript**, **Node.js / Express**, and **React / Vite**.

---

## Table of Contents

- [Architecture & Capabilities](#architecture--capabilities)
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
- [Platform Documentation & Audits](#platform-documentation--audits)

---

## Architecture & Capabilities

- **Sovereign API Gateway (`server/`):**
  - OpenAI-SDK-compatible endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/models`) alongside native Astropic endpoints (`/v1/agents`, `/v1/multimodal`, `/v1/evaluations`, `/v1/usage`).
  - Supports REST responses, Server-Sent Events (SSE) streaming, structured JSON outputs, and tool calling.
  - Enforces rolling 60-second token-bucket rate limits (`server/src/rateLimiter.ts`) and monthly project spend ceilings.
  - Server-side prompt/completion token metering and USD cost calculation (`server/src/providerRouter.ts`).
- **Cryptographic Key Vault (`server/src/db.ts`, `server/src/gateway.ts`):**
  - Zero-trust key storage using `SHA-256` digests (`sk-astropic-...`); plaintext keys are revealed only once on creation or rotation (`POST /api/keys/:id/rotate`).
  - Route-level permission scope validation (`chat:write`, `embeddings:write`, `agents:write`, `models:read`, `usage:read`) and expiration enforcement.
- **Organisation, Team RBAC & Playground Proxy (`server/src/routes/`):**
  - Multi-project organisation boundaries (`/api/org`), role-based team management (`/api/org/team`), and configurable spend/RPM guardrails (`/api/org/limits`).
  - Secure server-side Playground proxy (`POST /api/playground/execute`) eliminating hardcoded secrets from browser bundles.
- **Developer Portal & Console (`client/`):**
  - Light mode (`#F8FAFC` / `#111827`) for documentation (`Manrope`) and account management (`Inter`), paired with Dark Console (`#0C1422` / `#273449`) for the 3-column API Playground, code blocks (`Geist Mono`), and interactive request lifecycle visualizer.
  - Local technical photography assets in `client/public/images/`.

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
├── docs/                       # Platform architecture, design system & security audit specs
├── server/
│   ├── src/
│   │   ├── routes/             # REST endpoints (chat, models, agents, org, keys, playground, etc.)
│   │   ├── tests/api.test.ts   # Automated Node.js test suite
│   │   ├── agentRunner.ts      # Deterministic agent state machine
│   │   ├── config.ts           # Environment & server configuration
│   │   ├── db.ts               # JSON store & SHA-256 cryptographic key vault
│   │   ├── gateway.ts          # Auth, scopes, expiration, spend & rate-limit middleware
│   │   ├── index.ts            # Express server entry point (:4000)
│   │   ├── modelRegistry.ts    # Official model catalog & metadata
│   │   ├── providerRouter.ts   # Inference, streaming, cost metering & embeddings
│   │   └── rateLimiter.ts      # Token-bucket rate limiter
│   ├── package.json
│   └── tsconfig.json
├── client/
│   ├── public/images/          # Local technical infrastructure photography assets
│   ├── src/
│   │   ├── components/         # Monogram, Navbar, Footer, CodeBlock, InfrastructureVisualizer
│   │   ├── pages/              # Public portal & 3-column dark-mode Playground
│   │   ├── pages/console/      # Developer Console (Overview, Keys, Usage, Billing, Limits, Team, etc.)
│   │   ├── styles/index.css    # Design tokens (#111827, #F8FAFC, #635BFF, #12A594, #0C1422)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm**

### Installation

```bash
npm install --prefix server
npm install --prefix client
```

### Environment Configuration

Environment files (`.env`, `.env.*`) are excluded via `.gitignore`. Copy `.env.example` to `server/.env` if customizing ports or secrets:

```bash
cp .env.example server/.env
```

### Running Locally

```bash
# Terminal 1: API Gateway (:4000)
npm run server

# Terminal 2: Web Application & Developer Console (:3000)
npm run client
```

### Building for Production

```bash
npm run build
npm start
```

---

## Running Tests

```bash
npm run build --prefix server
npm test
```

---

## API Endpoints

- `GET /v1/health` & `GET /api/status` — Gateway operational health, regions, and latency telemetry
- `GET /api/changelog` — Verified platform and model release notes
- `GET /v1/models` & `GET /v1/models/:model_id` — Model registry catalog
- `POST /v1/chat/completions` & `POST /v1/completions` — Chat & text completions (SSE streaming, tools, JSON output)
- `POST /v1/embeddings` — 1,536-dimensional normalized embeddings
- `POST /v1/agents/tasks`, `GET /v1/agents/tasks/:task_id`, `.../approve`, `.../cancel` — Autonomous agent lifecycle
- `POST /v1/multimodal/process` — Multimodal processing pipeline
- `POST /v1/evaluations/run` — Evaluation benchmark runner
- `GET /v1/usage` & `GET /api/usage/summary` — Real-time metered usage & latency metrics
- `GET / POST / DELETE /api/keys` & `POST /api/keys/:id/rotate` — Scoped cryptographic key vault
- `GET / POST / PATCH / DELETE /api/org/*` — Organisations, team RBAC, and project limits
- `GET / POST /api/billing/*` — Configured plans, metered statements, and payment methods
- `GET / POST /api/webhooks/*` — Webhook endpoints & test event delivery
- `POST /api/playground/execute` — Secure server-proxied playground execution

---

## Web Portal & Developer Console

- **Public Portal:** `/`, `/developers`, `/models`, `/documentation`, `/api-reference`, `/pricing`, `/enterprise`, `/security`, `/status`, `/changelog`, `/contact`, `/playground`
- **Developer Console:** `/console`, `/console/overview`, `/console/projects`, `/console/models`, `/console/api-keys`, `/console/usage`, `/console/billing`, `/console/logs`, `/console/webhooks`, `/console/limits`, `/console/team`, `/console/settings`, `/console/playground`

---

## Platform Documentation & Audits

- [Design Audit](docs/API_PLATFORM_DESIGN_AUDIT.md)
- [Brand Identity](docs/API_PLATFORM_BRAND_IDENTITY.md)
- [Color Palette](docs/API_PLATFORM_COLOR_PALETTE.md)
- [Typography](docs/API_PLATFORM_TYPOGRAPHY.md)
- [Image Asset Inventory](docs/API_PLATFORM_IMAGE_ASSET_INVENTORY.md)
- [Motion Guidelines](docs/API_PLATFORM_MOTION_GUIDELINES.md)
- [Information Architecture](docs/API_PLATFORM_INFORMATION_ARCHITECTURE.md)
- [Design System](docs/API_PLATFORM_DESIGN_SYSTEM.md)
- [API Reference Audit](docs/API_REFERENCE_AUDIT.md)
- [Security UX Guidelines](docs/API_SECURITY_UX_GUIDELINES.md)
- [Implementation Plan](docs/API_PLATFORM_IMPLEMENTATION_PLAN.md)
- [Functional Verification](docs/API_PLATFORM_FUNCTIONAL_VERIFICATION.md)
