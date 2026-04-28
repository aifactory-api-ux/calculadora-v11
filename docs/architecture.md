# Architecture

## Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Client                               │
│                     (Browser)                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                         │
│                    Port: 3000 (Nginx)                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Backend (Express)                        │
│                    Port: 4000                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   PostgreSQL Database                        │
│                    Port: 5432                                │
│              (For future extensibility)                      │
└─────────────────────────────────────────────────────────────┘
```

## Components

### Frontend (React 18 + TypeScript)
- Single page application
- Calculator UI with digit buttons, operations, and result display
- Responsive design for mobile and desktop
- Custom `useCalculator` hook for state management
- Communicates with backend via REST API

### Backend (Node.js + Express + TypeScript)
- REST API endpoint `/api/calculate`
- Health check endpoint `/health`
- Input validation against `CalculationRequest` contract
- Core calculation logic in separate utility module
- Structured JSON logging
- CORS support

### Database (PostgreSQL 15)
- Included for future extensibility
- Not used in current calculation logic

## Data Flow

1. User enters operands and selects operation in UI
2. Frontend sends POST request to `/api/calculate`
3. Backend validates input
4. Backend executes calculation (add/subtract)
5. Backend returns result in `CalculationResponse` format
6. Frontend displays result or error

## API Contract

### POST /api/calculate

**Request:**
```json
{
  "operand1": number,
  "operand2": number,
  "operation": "add" | "subtract"
}
```

**Response:**
```json
{
  "result": number,
  "error"?: string
}
```

## Environment

- Development: `NODE_ENV=development`
- Production: `NODE_ENV=production`