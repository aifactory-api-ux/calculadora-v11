# SPEC.md

## 1. TECHNOLOGY STACK

- **Node.js**: v20.0.0
- **Express.js**: v4.18.2
- **PostgreSQL**: v15.0 (not used for calculation, but included for future extensibility)
- **React**: v18.2.0
- **Docker**: 24.x
- **Docker Compose**: v2.x
- **Frontend Build Tool**: None (vanilla React with no external dependencies)
- **CSS**: Plain CSS (no frameworks)
- **JavaScript/TypeScript**: TypeScript v5.2.2 (for both backend and frontend)
- **Testing**: Jest v29.6.1 (unit tests for backend and frontend)
- **Linting**: ESLint v8.48.0 (TypeScript config)
- **Environment Management**: dotenv v16.3.1

## 2. DATA CONTRACTS

### TypeScript Interfaces (Backend & Frontend)

```typescript
// Calculation request payload
export interface CalculationRequest {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
}

// Calculation response payload
export interface CalculationResponse {
  result: number;
  error?: string;
}
```

### Python Pydantic Models

_Not applicable: No Python backend in this project._

## 3. API ENDPOINTS

### 1. Calculate

- **Method**: POST
- **Path**: `/api/calculate`
- **Request Body Schema**: `CalculationRequest`
- **Response Schema**: `CalculationResponse`

#### Request Example

```json
{
  "operand1": 5,
  "operand2": 3,
  "operation": "add"
}
```

#### Response Example

```json
{
  "result": 8
}
```

#### Error Response Example

```json
{
  "result": 0,
  "error": "Invalid operation"
}
```

#### Details

- Only accepts `operation` values `"add"` or `"subtract"`.
- Returns HTTP 400 with error message if input is invalid.

## 4. FILE STRUCTURE

```
calculadora-v11/
├── backend/
│   ├── src/
│   │   ├── app.ts                # Express app entry point, API routes
│   │   ├── routes/
│   │   │   └── calculate.ts      # /api/calculate route handler
│   │   ├── models/
│   │   │   └── calculation.ts    # TypeScript interfaces for CalculationRequest/Response
│   │   └── utils/
│   │       └── calculator.ts     # Core calculation logic (add, subtract)
│   ├── tests/
│   │   └── calculator.test.ts    # Unit tests for calculator logic
│   ├── Dockerfile                # Backend Dockerfile
│   ├── .env.example              # Backend environment variables template
│   └── README.md                 # Backend documentation
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML entry point
│   ├── src/
│   │   ├── App.tsx               # Main React component
│   │   ├── components/
│   │   │   ├── Calculator.tsx    # Calculator UI component
│   │   │   └── Result.tsx        # Result display component
│   │   ├── hooks/
│   │   │   └── useCalculator.ts  # React hook for calculation logic and API calls
│   │   ├── types/
│   │   │   └── calculation.ts    # TypeScript interfaces for CalculationRequest/Response
│   │   ├── styles/
│   │   │   └── calculator.css    # Calculator component styles
│   │   └── main.tsx              # React entry point
│   ├── Dockerfile                # Frontend Dockerfile
│   ├── .env.example              # Frontend environment variables template
│   └── README.md                 # Frontend documentation
├── docker-compose.yml            # Multi-service orchestration
├── run.sh                        # Startup script for local development
├── .gitignore                    # Git ignore rules
└── README.md                     # Project overview and instructions
```

### PORT TABLE

| Service   | Listening Port | Path            |
|-----------|---------------|-----------------|
| backend   | 4000          | backend/        |

### SHARED MODULES

| Shared path         | Imported by services |
|---------------------|---------------------|
| backend/src/models/ | backend             |
| frontend/src/types/ | frontend            |

## 5. ENVIRONMENT VARIABLES

### Backend (`backend/.env.example`)

| Name                | Type   | Description                                  | Example Value      |
|---------------------|--------|----------------------------------------------|-------------------|
| PORT                | number | Port for Express server                      | 4000              |
| ALLOWED_ORIGIN      | string | CORS allowed origin for frontend             | http://localhost:3000 |
| NODE_ENV            | string | Node environment                             | development       |

### Frontend (`frontend/.env.example`)

| Name                | Type   | Description                                  | Example Value      |
|---------------------|--------|----------------------------------------------|-------------------|
| REACT_APP_API_URL   | string | Base URL for backend API                     | http://localhost:4000/api |

## 6. IMPORT CONTRACTS

### Backend

- `from ./models/calculation import CalculationRequest, CalculationResponse`
- `from ./utils/calculator import add, subtract`
- `from ./routes/calculate import calculateRouter`
- `from express import Express, Request, Response, Router`
- `from dotenv import config`

### Frontend

- `import { CalculationRequest, CalculationResponse } from '../types/calculation'`
- `import { useCalculator } from '../hooks/useCalculator'`
- `import Calculator from './Calculator'`
- `import Result from './Result'`
- `import './styles/calculator.css'`

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### React Hook

```typescript
useCalculator() → {
  operand1: number,
  operand2: number,
  operation: 'add' | 'subtract',
  result: number | null,
  error: string | null,
  loading: boolean,
  setOperand1: (value: number) => void,
  setOperand2: (value: number) => void,
  setOperation: (op: 'add' | 'subtract') => void,
  calculate: () => Promise<void>
}
```

### Components

#### Calculator

```typescript
Calculator props: {
  operand1: number,
  operand2: number,
  operation: 'add' | 'subtract',
  setOperand1: (value: number) => void,
  setOperand2: (value: number) => void,
  setOperation: (op: 'add' | 'subtract') => void,
  onCalculate: () => void,
  loading: boolean
}
```

#### Result

```typescript
Result props: {
  result: number | null,
  error: string | null
}
```

## 8. FILE EXTENSION CONVENTION

- **Frontend files**: `.tsx` (TypeScript React)
- **Backend files**: `.ts` (TypeScript)
- **Project language**: TypeScript (all files use `.ts`/`.tsx`)
- **Entry point**: `/src/main.tsx` (as referenced in `public/index.html`)

---

**All field names, interface names, and exported function names must match exactly as specified above. No synonyms or alternate spellings are permitted. All API request and response payloads must conform exactly to the `CalculationRequest` and `CalculationResponse` interfaces.**