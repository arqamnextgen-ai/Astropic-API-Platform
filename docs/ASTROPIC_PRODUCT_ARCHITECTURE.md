# ASTROPIC API PLATFORM — Product Architecture Specification

**Document Version:** 1.0.0  
**Status:** Canonical Reference Architecture  
**Product Category:** Independent AI API Platform, Model Infrastructure, Developer Platform, Multimodal AI Platform, Autonomous AI Application Infrastructure  

---

## 1. Executive Summary & Product Vision

ASTROPIC API PLATFORM is an enterprise-grade, independent developer platform designed for building, testing, deploying, and operating production AI applications. Engineered to provide an autonomous, unified gateway across frontier text, multimodal, reasoning, and autonomous agent capabilities, ASTROPIC abstracts foundational models with rigorous provider isolation, cryptographic key management, sub-millisecond routing, token-level metering, and deterministic audit trails.

### Core Value Proposition
- **"One API. A Universe of AI Capabilities."**
- Unified developer interface supporting conversational intelligence, deep reasoning, embeddings, tool calling, multimodal analysis, autonomous multi-step agents, and verifiable evaluation.
- Sovereign tenant isolation: strict separation between customer project credentials, ASTROPIC API keys, and underlying provider runtimes. External provider credentials are never exposed or accessible to client environments.

---

## 2. High-Level System Architecture

```mermaid
graph TD
    Client[Client Applications / SDKs / cURL] -->|HTTPS / WSS| CDN[Edge CDN / TLS Terminator]
    CDN -->|Load Balanced| Gateway[Astropic API Gateway :4000]
    
    subgraph GatewayCore [Astropic Core Gateway]
        Auth[Auth & API Key Cryptographic Verifier]
        TenantMgr[Tenant & Project Isolation Controller]
        RateLimiter[Token Bucket Rate Limiter & Concurrency Guard]
        Router[Intelligent Model & Capability Router]
        Metering[Real-Time Token & Cost Metering Ledger]
        Audit[Immutable Audit & Request Logger]
    end
    
    Gateway --> Auth
    Auth --> TenantMgr
    TenantMgr --> RateLimiter
    RateLimiter --> Router
    
    subgraph ExecutionLayer [Execution & Runtime Fabrics]
        Router -->|Chat / Reasoning| ModelRegistry[Central Model Registry]
        Router -->|Multimodal Tasks| MultimodalEngine[Vision, Audio & Video Processor]
        Router -->|Agent Workflows| AgentEngine[State Machine Agent Coordinator]
        Router -->|External Bridges| AurixAdapter[Aurix Enterprise Integration Bridge]
    end
    
    ModelRegistry --> AstropicFrontier[Astropic Frontier Local / Self-Hosted Runtimes]
    ModelRegistry --> ExternalProviders[Provider Adapters: Gemini, OpenAI, Claude]
    
    AgentEngine --> ToolSandbox[Secure Containerized Tool Execution Sandbox]
    
    GatewayCore --> Metering
    GatewayCore --> Audit
    Metering --> BillingDB[(Billing & Ledger Store)]
    Audit --> ObservabilityDB[(Request Logs & Telemetry Store)]
```

---

## 3. Core Architectural Modules

### 3.1 API Gateway & Provider Abstraction
- **Protocol Support:** REST JSON over HTTP/2, Server-Sent Events (SSE) for streaming completions, and WebSocket bidirectional transports for live agent sessions.
- **Provider Decoupling:** Complete isolation between incoming user API requests and upstream provider implementations. Upstream runtime failover, latency-aware rerouting, and response normalization.
- **Header Standard:**
  - `X-Astropic-Request-ID`: Canonical UUIDv4 generated for every ingress transaction.
  - `X-Astropic-Model`: Resolved model identifier and execution runtime.
  - `X-Astropic-Processing-Ms`: Exact gateway execution latency.
  - `X-Astropic-Tokens-Prompt`, `X-Astropic-Tokens-Completion`: Verified token accounting.

### 3.2 Tenant & Project Isolation
- Hierarchical multi-tenancy: `Organization` -> `Project` -> `Environment` (Production, Staging, Development).
- Every transaction executes strictly within the project boundary. Key authorization, token allocations, logs, webhooks, and agent state machines are partitioned by `project_id`.

### 3.3 Model Registry & Intelligent Router
- Decentralized registry cataloging capability flags: context windows, max tokens, input modalities (text, image, audio, video, document), output modalities, streaming readiness, tool calling proficiency, structured outputs, and pricing per 1M tokens.
- Router selects eligible runtimes balancing latency, token budget, context limits, and tenant subscription tier.

### 3.4 Agent Execution Engine
- Full deterministic state machine tracking multi-step agent actions:
  `QUEUED` → `PLANNING` → `AWAITING_APPROVAL` → `RUNNING` → `VERIFYING` → `COMPLETED` / `FAILED` / `CANCELLED`.
- Human-in-the-loop checkpoints for consequential tool execution.
- Isolated sandbox prevents untrusted model-generated code from accessing host infrastructure.

### 3.5 Developer Portal & Observability
- High-fidelity developer console delivering live usage graphs, token burning velocities, error inspection, log drill-down, API key lifecycle management, and in-console interactive playgrounds.

---

## 4. Technology Stack & Operational Topology

| Domain | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend Web & Console** | React 18, Vite, TypeScript, Vanilla CSS Design System | Ultra-fast rendering, zero framework bloat, pixel-perfect editorial luxury theme |
| **Backend API Gateway** | Node.js, Express, TypeScript | High-throughput async I/O, native streaming SSE support, robust crypto APIs |
| **Database & Persistence** | SQLite (with WAL mode) / JSON Schema Store | Zero-external-dependency durability, ACID compliance, instantaneous testability |
| **Authentication & Crypto** | PBKDF2 / SHA-256 Key Hashing, JWT Bearer Tokens | Industry standard zero-trust key verification; plaintext keys never stored |
| **Typography System** | Bodoni Moda (Headings), Tenor Sans & Inter (Body), JetBrains Mono (Code) | Editorial luxury aesthetic matching core Astropic brand standards |
| **Color System** | Warm Alabaster (`#fbfbf9`), Midnight Navy (`#0f172a`), Harvard Crimson (`#8b0000`), Quantum Azure (`#0284c7`) | Enterprise prestige palette with dedicated code and developer highlights |

---

## 5. Security & Isolation Boundaries

1. **Client Isolation:** Clients only authenticate with `sk-astropic-...` keys. They have zero visibility into upstream provider credentials or underlying infrastructure.
2. **Key Storage:** Stored strictly as cryptographic hashes (`SHA-256` digest with secure salt). Frontend only displays secret key once upon generation.
3. **Execution Sandbox:** Tool execution runs in sanitized environments with strict timeouts, memory ceilings, and outbound network whitelisting.
4. **Data Retention Controls:** Configurable retention periods (0 days, 7 days, 30 days, 90 days) with automated redacting of sensitive authorization headers and payload inspection controls.
