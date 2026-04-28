# DEVELOPMENT PLAN: calculadora-v11

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Backend (Node.js + Express.js):**
  - Exposes a single API endpoint: `POST /api/calculate` for addition and subtraction.
  - Strictly validates input against `CalculationRequest` interface.
  - Returns result or error in `CalculationResponse` format.
  - Core calculation logic (add, subtract) is isolated in a utility module.
  - Health check endpoint for service monitoring.
  - Structured logging and environment validation on startup.
  - Dockerized with multi-stage build and non-root user.

- **Frontend (React 18, TypeScript):**
  - Minimal calculator UI with buttons for digits (0-9), decimal point, operations (+, -), equals (=), and clear (C).
  - Responsive design for mobile and desktop.
  - State managed via a custom `useCalculator` hook.
  - API calls to backend using the shared `CalculationRequest`/`CalculationResponse` types.
  - Error handling and input validation per requirements.
  - Dockerized for static hosting.

- **Database (PostgreSQL 15):**
  - Included for future extensibility; not used for calculation logic.

- **Infrastructure:**
  - Docker Compose orchestrates backend, frontend, and database.
  - Healthchecks and startup dependencies.
  - Environment variables managed via `.env.example`.
  - One-click startup via `run.sh`.
  - Documentation and architecture diagrams included.

**Folder Structure:**
```
calculadora-v11/
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── routes/
│   │   │   └── calculate.ts
│   │   ├── models/
│   │   │   └── calculation.ts
│   │   └── utils/
│   │       └── calculator.ts
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── Calculator.tsx
│   │   │   └── Result.tsx
│   │   ├── hooks/
│   │   │   └── useCalculator.ts
│   │   ├── types/
│   │   │   └── calculation.ts
│   │   ├── styles/
│   │   │   └── calculator.css
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
├── docker-compose.yml
├── run.sh
├── .gitignore
├── .dockerignore
├── README.md
└── docs/
    └── architecture.md
```

## 2. ACCEPTANCE CRITERIA

1. Users can perform addition and subtraction of integers and decimals via the web UI, with results displayed instantly and accurately (e.g., 0.1 + 0.2 = 0.3).
2. The calculator UI is fully responsive, with all buttons (0-9, ., +, -, =, C) accessible and providing visual feedback, and the display updates in real time.
3. Invalid inputs (letters, double decimal, empty fields) are handled gracefully with clear error messages, and the calculator never enters an inconsistent state.
4. The backend API strictly enforces the `CalculationRequest`/`CalculationResponse` contracts, returns errors for invalid operations, and is accessible at `/api/calculate`.
5. The entire system (frontend, backend, database) can be started with `./run.sh`, passes all healthchecks, and is accessible at the documented URLs.

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-tl (technical_lead)
- **Role:** role-be (backend_developer)
- **Role:** role-fe (frontend_developer)
- **Role:** role-devops (devops_support)

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, DB schemas, config

**Goal:**  
Create all shared code and contracts required by backend and frontend, including TypeScript interfaces for calculation requests/responses, environment variable validation, and utility functions for calculation precision.

**Files to create:**
- backend/src/models/calculation.ts (create) — TypeScript interfaces: `CalculationRequest`, `CalculationResponse` (for backend)
- frontend/src/types/calculation.ts (create) — TypeScript interfaces: `CalculationRequest`, `CalculationResponse` (for frontend)
- backend/src/utils/calculator.ts (create) — Core calculation logic: `add`, `subtract` functions with decimal precision handling
- backend/.env.example (create) — Backend environment variables template with descriptions and example values
- frontend/.env.example (create) — Frontend environment variables template with descriptions and example values

**Dependencies:** None

**Validation:**  
- Confirm that both backend and frontend can import their respective calculation interfaces without duplication or type mismatch.
- Confirm that calculator utility functions handle decimal precision correctly (e.g., 0.1 + 0.2 = 0.3).

**Role:** role-tl (technical_lead)

---

### ITEM 2: Backend Service — Express API, calculation endpoint, healthcheck

**Goal:**  
Implement the backend Express service with:
- API endpoint `POST /api/calculate` (validates input, uses calculator utils, returns result/error per contract)
- Healthcheck endpoint `GET /health`
- Structured logging, environment validation, CORS, error handling
- Dockerfile for backend service

**Files to create:**
- backend/src/app.ts (create) — Express app entry point, registers routes, CORS, logging, error handling, healthcheck
- backend/src/routes/calculate.ts (create) — `/api/calculate` route handler, input validation, uses calculator utils
- backend/Dockerfile (create) — Multi-stage build, non-root user, exposes port 4000, CMD: `node dist/src/app.js` (after build)
- backend/README.md (create) — Backend documentation: setup, env vars, endpoints, usage

**Dependencies:** Item 1

**Validation:**  
- Start backend container; verify `/api/calculate` returns correct results and errors per contract.
- Healthcheck endpoint `/health` returns status, service, version.
- Logs are structured (JSON).
- Service fails to start if required env vars are missing.

**Role:** role-be (backend_developer)

---

### ITEM 3: Frontend App — React UI, calculator logic, responsive design

**Goal:**  
Implement the frontend React application with:
- Main app and calculator UI components
- Custom hook for calculator state and API calls
- Result display component
- Responsive CSS for mobile/desktop
- Dockerfile for frontend static build

**Files to create:**
- frontend/public/index.html (create) — HTML entry point
- frontend/src/main.tsx (create) — React entry point
- frontend/src/App.tsx (create) — Main React component
- frontend/src/components/Calculator.tsx (create) — Calculator UI component (buttons, display, handlers)
- frontend/src/components/Result.tsx (create) — Result/error display component
- frontend/src/hooks/useCalculator.ts (create) — Custom hook for calculator state, input validation, API calls
- frontend/src/styles/calculator.css (create) — Calculator component styles, responsive layout
- frontend/Dockerfile (create) — Multi-stage build for static frontend, non-root user, serves build output
- frontend/README.md (create) — Frontend documentation: setup, env vars, usage

**Dependencies:** Item 1

**Validation:**  
- Start frontend container; verify calculator UI is functional, responsive, and interacts with backend API.
- All buttons work as specified; invalid input is handled gracefully.
- App loads and displays correctly on mobile and desktop.

**Role:** role-fe (frontend_developer)

---

### ITEM 4: Infrastructure & Deployment

**Goal:**  
Provide complete orchestration and documentation for local development and deployment:
- Docker Compose for backend, frontend, and PostgreSQL (future use)
- Healthchecks and startup dependencies
- Environment variable templates
- One-click startup script
- Project-level documentation and architecture diagram

**Files to create:**
- docker-compose.yml (create) — Orchestrates backend, frontend, postgres; healthchecks; depends_on; correct build contexts
- run.sh (create) — Validates Docker, builds, starts, waits for healthy, prints access URLs
- .gitignore (create) — Excludes node_modules, dist, .env, logs, etc.
- .dockerignore (create) — Excludes node_modules, .git, dist, logs, etc.
- README.md (create) — Project overview, setup, run instructions, endpoints, troubleshooting
- docs/architecture.md (create) — System/component diagram and descriptions

**Dependencies:** Items 1, 2, 3

**Validation:**  
- Run `./run.sh` from project root; all services start, healthchecks pass, app accessible at documented URLs.
- All environment variables are documented and required for startup.
- Documentation and diagrams are present and accurate.

**Role:** role-devops (devops_support)

---