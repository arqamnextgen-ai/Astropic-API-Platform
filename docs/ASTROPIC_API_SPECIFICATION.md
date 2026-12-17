# ASTROPIC API PLATFORM — API Specification & Interface Contract

**Document Version:** 1.0.0  
**Base URL:** `https://api.astropic.com/v1` (Production) / `http://localhost:4000/v1` (Local Gateway)  
**Authentication:** HTTP Bearer Header (`Authorization: Bearer sk-astropic-...`)  

---

## 1. Authentication & Common Headers

### Ingress Headers
| Header | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `Authorization` | string | Yes | Bearer token formatted as `Bearer sk-astropic-<entropy>` |
| `Content-Type` | string | Yes | `application/json` or `multipart/form-data` |
| `X-Astropic-Project` | string | No | Optional project ID to override default project scope |
| `X-Astropic-User-ID` | string | No | End-user tracking identifier for safety monitoring |

### Egress Headers
| Header | Type | Description |
| :--- | :--- | :--- |
| `X-Astropic-Request-ID` | string | Unique UUIDv4 identifier for the transaction |
| `X-Astropic-Model` | string | Canonical model name that resolved the request |
| `X-Astropic-Processing-Ms` | number | Gateway processing duration in milliseconds |
| `X-Astropic-Tokens-Prompt` | number | Input token count accounted to project ledger |
| `X-Astropic-Tokens-Completion`| number | Output token count accounted to project ledger |
| `X-RateLimit-Limit-Requests` | number | Allocated requests per minute |
| `X-RateLimit-Remaining-Requests`| number | Remaining requests in current window |

---

## 2. API Endpoints Overview

### Core Models & Runtimes
- `GET /v1/models` — List all registered models, capabilities, and pricing.
- `GET /v1/models/:model_id` — Retrieve detailed metadata for a specific model.

### Chat & Text Completions
- `POST /v1/chat/completions` — Primary conversational intelligence endpoint (OpenAI SDK compatible & Astropic-native features).
  - Supports SSE streaming (`stream: true`).
  - Supports structured JSON outputs (`response_format: { type: "json_object", schema: ... }`).
  - Supports function & tool calling (`tools: [...]`, `tool_choice: "auto" | "required"`).
- `POST /v1/completions` — Direct text continuation & legacy prompt execution.

### Embeddings & Vector Search
- `POST /v1/embeddings` — High-dimensional vector generation for semantic search and RAG pipelines.

### Multimodal Intelligence
- `POST /v1/multimodal/process` — Unified image, audio, video, document and data analysis endpoint.

### Autonomous Agent Orchestration
- `POST /v1/agents/tasks` — Submit an autonomous multi-step workflow.
- `GET /v1/agents/tasks/:task_id` — Poll or stream status of an active agent task.
- `POST /v1/agents/tasks/:task_id/approve` — Provide human-in-the-loop authorization for guarded tool execution.
- `POST /v1/agents/tasks/:task_id/cancel` — Abort a running agent task safely.

### Model Evaluation & Benchmarks
- `POST /v1/evaluations/run` — Run accuracy, reasoning, and safety benchmark suite across candidate models.

### Usage & Metering
- `GET /v1/usage` — Fetch real-time token spend, request volumes, and quota status for the authenticated project.

---

## 3. Detailed Request & Response Schemas

### 3.1 Chat Completions (`POST /v1/chat/completions`)

#### Request Body
```json
{
  "model": "astropic-quantum-1",
  "messages": [
    {
      "role": "system",
      "content": "You are Astropic Sovereign, a precise enterprise research assistant."
    },
    {
      "role": "user",
      "content": "Calculate the compound latency reduction across a 3-node speculative decoding cluster."
    }
  ],
  "temperature": 0.2,
  "max_tokens": 1024,
  "stream": false,
  "response_format": {
    "type": "text"
  },
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "compute_cluster_latency",
        "description": "Calculates speculative decoding throughput metrics",
        "parameters": {
          "type": "object",
          "properties": {
            "draft_tokens": { "type": "integer" },
            "acceptance_rate": { "type": "number" }
          },
          "required": ["draft_tokens", "acceptance_rate"]
        }
      }
    }
  ]
}
```

#### Response Body (Non-Streaming)
```json
{
  "id": "chatcmpl_ast_8f293b14e912",
  "object": "chat.completion",
  "created": 1773587480,
  "model": "astropic-quantum-1",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "In a 3-node speculative decoding architecture with draft length $\\gamma = 4$ and verification acceptance rate $\\alpha = 0.78$...",
        "tool_calls": null
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 168,
    "total_tokens": 210,
    "cached_tokens": 0,
    "estimated_cost_usd": 0.00063
  }
}
```

#### Streaming Response Format (Server-Sent Events)
Each line delivers a chunk prefixed with `data: `:
```
data: {"id":"chatcmpl_ast_8f293b14e912","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"role":"assistant","content":"In"},"finish_reason":null}]}

data: {"id":"chatcmpl_ast_8f293b14e912","object":"chat.completion.chunk","choices":[{"index":0,"delta":{"content":" a 3-node"},"finish_reason":null}]}

data: [DONE]
```

---

### 3.2 Autonomous Agent Task Lifecycle (`POST /v1/agents/tasks`)

#### Request Body
```json
{
  "name": "Audit System Architecture",
  "goal": "Retrieve database schema, analyze query indices, and propose index optimizations.",
  "model": "astropic-frontier-reasoning-1",
  "allowed_tools": ["web_retrieval", "code_execution", "database_inspector"],
  "max_steps": 10,
  "require_approval_for": ["code_execution", "database_mutation"]
}
```

#### Response Body
```json
{
  "task_id": "task_ast_01a9df8812c",
  "status": "PLANNING",
  "created_at": "2026-10-15T19:15:00Z",
  "steps_completed": 0,
  "max_steps": 10,
  "plan": [
    "Step 1: Introspect catalog definitions and foreign key constraints",
    "Step 2: Profile table scan frequencies and selectivity metrics",
    "Step 3: Generate composite B-tree index recommendations"
  ],
  "logs": [
    {
      "timestamp": "2026-10-15T19:15:01Z",
      "level": "INFO",
      "message": "Task queued and planning phase initiated."
    }
  ]
}
```

---

## 4. Error Schema & HTTP Status Codes

Astropic enforces standardized, structured error bodies across all gateways:

```json
{
  "error": {
    "message": "Invalid API key provided. Key must begin with 'sk-astropic-' and exist in an active project.",
    "type": "authentication_error",
    "code": "invalid_api_key",
    "param": null,
    "request_id": "req_c741e9b62a4d"
  }
}
```

| HTTP Status | Error Type | Typical Cause |
| :--- | :--- | :--- |
| `400 Bad Request` | `invalid_request_error` | Malformed JSON, unparseable schema, invalid model |
| `401 Unauthorized` | `authentication_error` | Missing, inactive, or malformed API key |
| `403 Forbidden` | `permission_error` | API key lacks permission scope for requested endpoint/model |
| `404 Not Found` | `resource_missing` | Model or task ID not found in registry |
| `429 Too Many Requests`| `rate_limit_exceeded` | Concurrency ceiling reached or token minute quota exhausted |
| `500 Server Error` | `gateway_error` | Internal failure during provider runtime execution |
| `503 Service Unavailable`| `provider_unreachable` | Upstream provider connection timeout or offline |
