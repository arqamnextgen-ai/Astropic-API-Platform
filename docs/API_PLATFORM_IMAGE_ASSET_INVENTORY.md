# API PLATFORM IMAGE ASSET INVENTORY

All photography assets are stored locally under `client/public/images/` as optimized `1600px`-wide JPEG files (`q=80`, Unsplash License) and visually inspected.

| Local Asset Path | Theme | Placement | File Size |
| :--- | :--- | :--- | ---: |
| `client/public/images/hero-datacenter.jpg` | Data centres / server rack aisles | Public Hero (`HomePage.tsx`) | 328,046 bytes |
| `client/public/images/cloud-infrastructure.jpg` | Cloud infrastructure & server corridor | Platform Overview (`HomePage.tsx`) | 197,914 bytes |
| `client/public/images/developer-workspace.jpg` | Developer coding workstation | Developer Tools (`HomePage.tsx`, `DevelopersPage.tsx`) | 155,554 bytes |
| `client/public/images/global-network.jpg` | Global network infrastructure | Enterprise (`HomePage.tsx`, `EnterprisePage.tsx`) | 199,249 bytes |
| `client/public/images/ai-compute-environment.jpg` | AI compute / processor hardware | Developers (`DevelopersPage.tsx`) | 300,356 bytes |
| `client/public/images/server-architecture.jpg` | Server patch & fiber switch architecture | Security (`HomePage.tsx`, `SecurityPage.tsx`) | 307,298 bytes |
| `client/public/images/engineering-team.jpg` | Engineering team collaboration | Enterprise (`HomePage.tsx`, `EnterprisePage.tsx`) | 252,028 bytes |
| `client/public/images/technology-research.jpg` | Technology research hardware lab | Documentation (`HomePage.tsx`) | 319,309 bytes |

## Rules Observed

- Developer Console account management pages (`/console/overview`, `/console/api-keys`, `/console/logs`, etc.) avoid background photography behind code, logs, or data tables to preserve high contrast and scanability.
