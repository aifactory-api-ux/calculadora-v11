# Calculator App

A simple calculator application with a React frontend and Node.js/Express backend.

## Architecture

- **Frontend**: React 18 with TypeScript, served via Nginx
- **Backend**: Node.js with Express.js, TypeScript
- **Database**: PostgreSQL 15 (included for future extensibility)

## Quick Start

```bash
./run.sh
```

This will build and start all services. Access the app at http://localhost:3000

## Services

| Service   | Port | URL                      |
|-----------|------|--------------------------|
| Frontend  | 3000 | http://localhost:3000    |
| Backend   | 4000 | http://localhost:4000    |
| Health    | 4000 | http://localhost:4000/health |

## API Endpoints

### POST /api/calculate

Calculate two operands with add or subtract operation.

**Request:**
```json
{
  "operand1": 5,
  "operand2": 3,
  "operation": "add"
}
```

**Response:**
```json
{
  "result": 8
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "calculator-backend",
  "version": "1.0.0"
}
```

## Development with Docker Compose

```bash
# Build and start
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Environment Variables

### Backend (backend/.env.example)
- `PORT`: Server port (default: 4000)
- `ALLOWED_ORIGIN`: CORS origin (default: http://localhost:3000)
- `NODE_ENV`: Environment (default: development)

### Frontend (frontend/.env.example)
- `VITE_API_URL`: Backend API URL (default: http://localhost:4000/api)