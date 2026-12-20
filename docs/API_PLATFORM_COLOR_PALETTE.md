# API PLATFORM COLOR PALETTE

Defined as CSS custom properties in [`client/src/styles/index.css`](../client/src/styles/index.css).

## Core Palette Tokens

| Token Name | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Deep Ink** | `--deep-ink` | `#111827` | Primary light-mode headings, ink text, dark surface cards |
| **Cloud White** | `--cloud-white` | `#F8FAFC` | Light-mode documentation and console canvas |
| **Developer Indigo** | `--indigo` | `#635BFF` | Primary CTAs, active navigation indicators, focus rings |
| **Mint Teal** | `--teal` | `#12A594` | `200 OK` responses, operational health dots, active badges |
| **Slate** | `--slate` | `#64748B` | Secondary labels, table headers, metadata captions |
| **Light Border** | `--light-border` | `#E2E8F0` | Card hairlines, table rules, light-mode input borders |
| **Graphite** | `--graphite` | `#273449` | Dark-console panel borders, code block header dividers |
| **Warm Amber** | `--amber` | `#D9A441` | Staging badges, threshold warnings, cost indicators |
| **Error Red** | `--error-red` | `#C75B5B` | HTTP 4xx/5xx badges, revocation actions, error callouts |
| **Dark Console** | `--dark-console` | `#0C1422` | API Playground, code blocks, hero & infrastructure visualizer |

## Mode Assignment

- **Light Mode:** `/documentation`, `/api-reference`, `/models`, `/pricing`, `/console/overview`, `/console/projects`, `/console/api-keys`, `/console/usage`, `/console/billing`, `/console/logs`, `/console/limits`, `/console/team`, `/console/settings`.
- **Dark Mode:** `/playground`, `/console/playground`, `CodeBlock`, `InfrastructureVisualizer`, hero & security dark architectural sections.
