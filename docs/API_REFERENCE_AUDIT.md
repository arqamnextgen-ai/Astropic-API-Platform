# API REFERENCE AUDIT

All documented endpoints were audited directly against [`server/src/index.ts`](../server/src/index.ts) and `server/src/routes/*.ts`.

## 1. Gateway Endpoints (`/v1/*`)

| Method | Path | Middleware | Handler File |
| :--- | :--- | :--- | :--- |
| `GET` | `/v1/health` | Public | `routes/statusRoutes.ts` |
| `GET` | `/v1/models`, `/v1/models/:model_id` | Public | `routes/modelRoutes.ts` |
| `POST` | `/v1/chat/completions` | `gatewayAuthMiddleware` (`chat:write`) | `routes/chatRoutes.ts` |
| `POST` | `/v1/completions` | `gatewayAuthMiddleware` (`chat:write`) | `routes/chatRoutes.ts` |
| `POST` | `/v1/embeddings` | `gatewayAuthMiddleware` (`embeddings:write`) | `routes/embeddingsRoutes.ts` |
| `POST` | `/v1/agents/tasks`, `.../approve`, `.../cancel` | `gatewayAuthMiddleware` (`agents:write`) | `routes/agentRoutes.ts` |
| `GET` | `/v1/agents/tasks/:task_id` | `gatewayAuthMiddleware` (`agents:read`) | `routes/agentRoutes.ts` |
| `POST` | `/v1/multimodal/process` | `gatewayAuthMiddleware` (`multimodal:write`) | `routes/multimodalRoutes.ts` |
| `POST` | `/v1/evaluations/run` | `gatewayAuthMiddleware` (`evaluations:write`) | `routes/evalRoutes.ts` |
| `GET` | `/v1/usage` | `gatewayAuthMiddleware` (`usage:read`) | `routes/usageRoutes.ts` |

## 2. Console & Management Endpoints (`/api/*`)

| Namespace | Endpoints | Handler File |
| :--- | :--- | :--- |
| `/api/status`, `/api/changelog` | `GET /`, `GET /health`, `GET /changelog` | `routes/statusRoutes.ts` |
| `/api/auth` | `POST /register`, `POST /login`, `GET /me` | `routes/authRoutes.ts` |
| `/api/org` | `GET /`, `POST /`, `GET/POST/PATCH/DELETE /team`, `GET/PATCH /limits` | `routes/orgRoutes.ts` |
| `/api/projects` | `GET /`, `POST /`, `PATCH /:id` | `routes/projectRoutes.ts` |
| `/api/keys` | `GET /`, `POST /`, `POST /:id/rotate`, `DELETE /:id` | `routes/keyRoutes.ts` |
| `/api/usage` | `GET /`, `GET /summary` | `routes/usageRoutes.ts` |
| `/api/billing` | `GET /plans`, `GET /overview`, `GET /invoices`, `POST /payment-methods`, `POST /subscribe` | `routes/billingRoutes.ts` |
| `/api/webhooks` | `GET /`, `POST /`, `POST /test` | `routes/webhookRoutes.ts` |
| `/api/aurix` | `GET /topology`, `POST /dispatch` | `routes/aurixRoutes.ts` |
| `/api/playground` | `POST /execute` | `routes/playgroundRoutes.ts` |
