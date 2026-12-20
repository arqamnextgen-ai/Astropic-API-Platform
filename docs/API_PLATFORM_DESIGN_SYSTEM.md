# API PLATFORM DESIGN SYSTEM

## Core Components & Primitives

- **CSS Utility & Token Layer ([`client/src/styles/index.css`](../client/src/styles/index.css)):**
  - **Buttons:** `.btn` (`36px` standard height), `.btn-primary` (`#635BFF`), `.btn-secondary`, `.btn-dark` (`#111827`), `.btn-teal` (`#12A594`), `.btn-danger` (`#C75B5B`), `.btn-sm` (`30px`), `.btn-lg` (`42px`).
  - **Badges & Status:** `.dev-badge`, `.badge-teal`, `.badge-amber`, `.badge-error`, `.badge-neutral`, `.status-dot.{operational,degraded,error}`.
  - **Containers & Surfaces:** `.card`, `.card-interactive`, `.dark-panel`, `.table-editorial`, `.input`, `.select`, `.textarea`, `.dark-input`.
- **Shared React Components (`client/src/components/`):**
  - `Monogram.tsx`: Geometric ASTROPIC AI monogram (`#0C1422`, `#F8FAFC`, `#635BFF`, `#12A594`).
  - `Navbar.tsx`: Sticky header with desktop baseline links and responsive slide-down drawer.
  - `Footer.tsx`: Multi-column developer portal footer with live gateway version indicator.
  - `CodeBlock.tsx`: Dark Console code viewer with `Geist Mono`, language pill, and clipboard copy feedback.
  - `InfrastructureVisualizer.tsx`: Interactive 6-stage request lifecycle tracer and 3D-perspective region topology panel.
  - `ConsoleLayout.tsx`: Persistent sidebar + top utility bar (Organisation selector, Project selector, Environment pill, Global search, Usage summary, Docs link, Account menu).
