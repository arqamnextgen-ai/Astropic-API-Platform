# API SECURITY UX GUIDELINES

Implemented across [`server/src/gateway.ts`](../server/src/gateway.ts), [`server/src/routes/keyRoutes.ts`](../server/src/routes/keyRoutes.ts), [`server/src/routes/playgroundRoutes.ts`](../server/src/routes/playgroundRoutes.ts), and [`client/src/pages/console/ApiKeysPage.tsx`](../client/src/pages/console/ApiKeysPage.tsx).

## Security Controls

1. **One-Time Plaintext Secret Display:** `POST /api/keys` and `POST /api/keys/:id/rotate` return `plaintextKey` once in the creation response. Subsequent `GET /api/keys` calls return only `keyPrefix` (`sk-astropic-xxxx...`) and never return `keyHash` or raw keys.
2. **No Browser-Bundled Secrets:** All client source files use `process.env.ASTROPIC_API_KEY` or `$ASTROPIC_API_KEY` placeholders. Interactive playground execution routes through `POST /api/playground/execute` on the server unless a developer explicitly enters their own `Bearer` key into a masked password input.
3. **Scope, Expiration & Spend Enforcement:** `gatewayAuthMiddleware` enforces:
   - Missing/invalid/revoked/expired keys -> `HTTP 401`
   - Insufficient route scope -> `HTTP 403` (`insufficient_scope`)
   - Monthly project spend cap exceeded -> `HTTP 429` (`spend_limit_exceeded`)
   - Rolling 60s token-bucket RPM exceeded -> `HTTP 429` (`rate_limit_exceeded`)
4. **Destructive Confirmation Dialogs:** Revoking or rotating an API key in `ApiKeysPage.tsx` requires explicit modal confirmation before sending `DELETE /api/keys/:id` or `POST /api/keys/:id/rotate`.
5. **Log Hygiene:** Express request logging in `server/src/index.ts` logs method, path, status code, and latency only — never `Authorization` headers or key payloads.
