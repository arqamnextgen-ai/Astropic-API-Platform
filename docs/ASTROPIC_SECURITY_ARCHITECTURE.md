# ASTROPIC API PLATFORM — Security Architecture & Key Management

**Document Version:** 1.0.0  
**Security Level:** Enterprise Zero-Trust Specification  

---

## 1. Cryptographic Key Management Architecture

API Keys are the critical root of trust for all programmatic access to the Astropic Gateway.

### Key Lifecycle & Generation
1. **Entropy & Prefix:** Keys are generated using 32 bytes of cryptographically secure pseudo-random entropy (`crypto.randomBytes(32)`). Keys use the immutable prefix: `sk-astropic-`.
2. **One-Time Secret Presentation:** The full plaintext secret is transmitted exactly once to the developer upon creation.
3. **Storage Security:** The database stores **only** a `SHA-256` cryptographic digest of the key along with the key's public identifier (`ast_key_...`), truncated prefix (`sk-astropic-xxxx...`), owner user ID, project ID, permissions/scopes, creation timestamp, and last used timestamp.
4. **Immediate Revocation:** Revoking a key marks its database record as `revoked: true` and flushes any active gateway cache within 50ms across all worker processes.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer (Console)
    participant GW as Astropic Auth Gateway
    participant DB as Encrypted Database
    
    Dev->>GW: POST /api/keys (Create API Key)
    GW->>GW: Generate secure entropy (32 bytes)
    GW->>GW: Compute SHA-256 hash & key fingerprint
    GW->>DB: Store key ID, hash, prefix, scopes, created_at
    GW-->>Dev: Return plaintext secret ONCE (sk-astropic-...)
    Note over Dev,GW: Plaintext secret is never stored or logged anywhere
    
    Dev->>GW: API Request (Authorization: Bearer sk-astropic-...)
    GW->>GW: Hash incoming Bearer token with SHA-256
    GW->>DB: Query key record by hash
    DB-->>GW: Key active, project verified
    GW-->>Dev: Request authorized & processed
```

---

## 2. Tenant Isolation & Access Control

- **Project Scoping:** Every key is bound to a single tenant project. Cross-project data leakage is structurally impossible.
- **Granular Scopes:**
  - `models:read`: Ability to list and inspect models.
  - `completions:write`: Ability to dispatch chat/text requests.
  - `agents:write`: Ability to submit and control autonomous workflows.
  - `evaluations:write`: Permission to execute benchmarking suites.
  - `admin:all`: Project management and key rotation permissions.

---

## 3. Sandboxed Tool Execution

When autonomous agents or chat requests trigger tool calls (e.g. Python code execution or file manipulation), executions occur in an isolated execution sandbox:
- Isolated memory space (max 512MB RAM).
- Hard CPU execution timeout (5,000ms max).
- Ephemeral filesystem discarded immediately upon task termination.
- Zero host system privileges; network egress restricted to allowlisted endpoints.
