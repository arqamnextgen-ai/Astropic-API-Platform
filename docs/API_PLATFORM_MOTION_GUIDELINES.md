# API PLATFORM MOTION GUIDELINES

Implemented in [`client/src/styles/index.css`](../client/src/styles/index.css) and [`client/src/components/InfrastructureVisualizer.tsx`](../client/src/components/InfrastructureVisualizer.tsx).

## Principles

1. **Functional State Feedback Only:** Motion communicates active transitions (request execution trace, modal/panel reveal via `.animate-fade-in`, active stage ring via `.active-stage-pulse`, button press feedback).
2. **No Fabricated Service Activity:** The `InfrastructureVisualizer` only highlights lifecycle stages (`Developer Client -> API Gateway -> Authentication -> Model Routing -> Model Execution -> Response & Ledger`) when the user clicks **Execute Live Lifecycle Trace**, which dispatches an actual `POST /api/playground/execute` request and displays the real `requestId`, `statusCode`, `latencyMs`, and `total_tokens`.
3. **3D Perspective Exploration:** CSS 3D isometric perspective (`perspective: 900px`, `rotateX(12deg) rotateY(-4deg)`) is reserved for the Gateway Regions & Edge PoPs topology panel, never obstructing routine forms or logs.
4. **Status Indicators:** `.status-dot.operational` (`#12A594`), `.status-dot.degraded` (`#D9A441`), and `.status-dot.error` (`#C75B5B`) map directly to `/api/status` and HTTP response codes.
