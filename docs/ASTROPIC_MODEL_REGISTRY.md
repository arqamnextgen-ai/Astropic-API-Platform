# ASTROPIC API PLATFORM — Model Registry & Routing Architecture

**Document Version:** 1.0.0  
**Status:** Central Model Registry & Routing Policy  

---

## 1. Registry Taxonomy & Separation of Concerns

The Astropic Platform establishes a strict separation across foundational AI concepts:
- **Model Family:** Foundational architecture lineage (e.g., `Astropic Frontier`, `Astropic Quantum`, `Astropic Nova`).
- **Model Identifier:** Canonical public API slug passed by clients (`astropic-quantum-1`, `astropic-frontier-reasoning-1`).
- **Version:** Immutable snapshot identifier specifying checkpoint iteration (e.g., `2026.10-rev3`).
- **Runtime:** Execution engine handling inference (e.g., `vLLM-native`, `TensorRT-LLM`, `Ollama-Edge`, or secure Provider Adapter).
- **Capability:** Feature flags validated at gateway ingress (`tools`, `json_mode`, `vision`, `audio`, `video`, `deep_reasoning`).
- **Deployment:** Physical compute binding (local GPU cluster, AWS Inferentia, or multi-cloud upstream).

---

## 2. Official Model Catalog

| Model ID | Display Name | Family | Context Window | Max Output | Modalities In | Modalities Out | Tools / JSON | Input / 1M | Output / 1M |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `astropic-frontier-1` | Astropic Frontier Ultra | Frontier | 2,000,000 | 8,192 | Text, Image, Doc, Audio | Text | Yes / Yes | $3.00 | $15.00 |
| `astropic-frontier-reasoning-1` | Astropic Frontier Reasoning | Frontier | 1,000,000 | 16,384 | Text, Code, Doc | Text | Yes / Yes | $5.00 | $25.00 |
| `astropic-quantum-1` | Astropic Quantum Standard | Quantum | 256,000 | 4,096 | Text, Image | Text | Yes / Yes | $0.80 | $3.20 |
| `astropic-quantum-flash` | Astropic Quantum Flash | Quantum | 128,000 | 4,096 | Text, Code | Text | Yes / Yes | $0.15 | $0.60 |
| `astropic-multimodal-studio` | Astropic Omnimodal 1.2 | Omnimodal | 512,000 | 4,096 | Text, Image, Audio, Video | Text, Image, Audio | Yes / Yes | $2.50 | $10.00 |
| `astropic-embed-dense-v2` | Astropic Dense Embeddings | Embedding | 8,192 | 1,536 dim | Text | Vector Float32 | N/A | $0.05 | N/A |
| `astropic-code-synthesizer` | Astropic CodeForge Pro | Code | 128,000 | 8,192 | Text, Code | Code, Text | Yes / Yes | $0.75 | $3.00 |
| `astropic-aurix-enterprise-v1` | Aurix Enterprise Orchestrator | Aurix | 256,000 | 8,192 | Text, Structured Data | Text, Tool Calls | Yes / Yes | $4.00 | $16.00 |

---

## 3. Intelligent Routing Layer

The Astropic Gateway routes requests dynamically using a multi-variable constraint solver:

```mermaid
flowchart TD
    Req[Incoming Ingress Request] --> PolicyCheck{Tenant Entitlements & Rate Limit}
    PolicyCheck -- Violation --> Reject[429 / 403 Response]
    PolicyCheck -- Approved --> Router[Astropic Capability Router]
    
    Router --> Check1{Requested Model Explicitly Named?}
    Check1 -- Yes --> TargetModel[Resolve Target in Registry]
    Check1 -- No --> AutoSelect[Select Lowest Latency Model for Capability]
    
    TargetModel --> HealthCheck{Is Primary Runtime Healthy?}
    HealthCheck -- Healthy --> RunPrimary[Execute on Primary High-Speed Node]
    HealthCheck -- Degradation / High Latency --> Failover[Failover to Secondary Replica / Provider]
    
    RunPrimary --> MetricCollection[Token Accounting & Latency Profiling]
    Failover --> MetricCollection
    MetricCollection --> ClientReturn[Stream / Return Response to Client]
```

### Routing Rules & Policies
1. **Fallback Resilience:** If an on-premise node or provider encounters a 5xx error or exceeds latency threshold (1,200ms TTFT), the router automatically attempts execution against hot secondary instances.
2. **Context Window Clamping:** Requests exceeding declared model context limits are rejected at the edge with HTTP `400 Bad Request` prior to upstream transmission, eliminating wasted token compute.
3. **Privacy Isolation:** Enterprise tenants flagged with `zero_data_retention` are routed solely to dedicated sovereign runtimes with volatile memory only.
