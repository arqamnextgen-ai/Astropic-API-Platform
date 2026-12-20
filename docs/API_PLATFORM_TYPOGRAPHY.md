# API PLATFORM TYPOGRAPHY

Fonts are loaded via Google Fonts in [`client/index.html`](../client/index.html) and mapped in [`client/src/styles/index.css`](../client/src/styles/index.css).

| Role | Font Family | CSS Variable | Scope |
| :--- | :--- | :--- | :--- |
| **Main Interface** | `Inter` | `--font-sans` | Body copy, buttons, tables, forms, developer console controls |
| **Headings** | `Geist` | `--font-heading` | Public & console `h1`–`h4` titles and wordmark |
| **Documentation Headings** | `Manrope` | `--font-docs` | `.docs-prose` headings in `/documentation`, `/api-reference`, `/changelog`, `/docs/*` |
| **Technical Text (Monospace)** | `Geist Mono` | `--font-mono` | Code blocks, request IDs (`req_*`), endpoints (`/v1/*`), headers, token counts, pricing numerals |
| **Technical Accent Numerals** | `GFS Didot` | `--font-didot` | Restricted to `.tech-didot-mark` numbered callouts (`01`, `02`, `03`) in the public hero; omitted from the Developer Console |
