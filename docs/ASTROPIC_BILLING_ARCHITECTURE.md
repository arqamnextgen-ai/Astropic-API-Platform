# ASTROPIC API PLATFORM — Billing Architecture, Quotas & Metering

**Document Version:** 1.0.0  
**Status:** Unified Ledger Specification  

---

## 1. Metering Engine & Double-Entry Accounting

Astropic implements a deterministic, immutable usage ledger. Every inference request calculates token expenditures in real time:

$$\text{Total Cost} = (\text{Tokens}_{\text{prompt}} \times P_{\text{input}}) + (\text{Tokens}_{\text{completion}} \times P_{\text{output}}) + (\text{Tokens}_{\text{cached}} \times P_{\text{cached}}) + C_{\text{tools}}$$

### Metering Dimensions
- **Input Tokens:** Raw prompt tokens analyzed and encoded.
- **Output Tokens:** Model generated completion tokens.
- **Cached Tokens:** Reused KV-cache prefixes discounted by 75%.
- **Multimodal Units:** Images (per 1K px resolution), audio seconds, video frames processed.
- **Agent Compute Hours:** Step orchestration and tool invocation runtime.

---

## 2. Subscription Tiers & Entitlements

The Astropic platform provides standardized, configurable subscription plans:

| Plan | Monthly Cost | Rate Limit (RPM) | Token Quota / Mo | Max Concurrency | AGI/ASI Panel Access | Support Level |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Free / Developer** | $0 | 20 RPM | 1,000,000 | 2 | Read-Only | Community |
| **Student / Education**| $15 | 60 RPM | 5,000,000 | 5 | Exploratory Sandbox | Standard |
| **Plus** | $30 | 120 RPM | 15,000,000 | 10 | Standard Access | Standard Email |
| **Pro** | $100 | 300 RPM | 50,000,000 | 25 | Priority Research Tier | Dedicated Slack |
| **Ultra** | $250 | 800 RPM | 150,000,000 | 50 | Deep Reasoning & 4D | 1-Hour SLA |
| **Ultra Pro** | $600 | 2,500 RPM | 500,000,000 | 100 | Full Autonomous ASI | 15-Minute Dedicated |
| **Enterprise** | Custom | Custom (10k+) | Unlimited Metered| Dedicated Cluster | Sovereign Air-Gapped | Dedicated TAM & Engineering |

---

## 3. Quota Enforcement & Rate Limiting

- **Token Bucket Algorithm:** Enforces per-second burst limits and rolling per-minute request limits (`X-RateLimit-*` headers).
- **Hard Spend Ceilings:** Configurable monthly spend limits alert project admins at 80% and auto-throttle at 100% to prevent unexpected billing spikes.
- **Payment Gateway Security:** Webhook signature verification (`stripe-signature` / HMAC-SHA256) ensures payment states are cryptographically validated. No raw credit card data ever touches Astropic servers.
