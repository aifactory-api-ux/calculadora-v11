# Backend

Express.js backend for the calculator application.

## Setup

```bash
npm install
npm run build
npm start
```

## Environment Variables

Create a `.env` file based on `.env.example`:

| Variable       | Description                    | Default                |
|----------------|--------------------------------|------------------------|
| PORT           | Server port                    | 4000                   |
| ALLOWED_ORIGIN | CORS allowed origin            | http://localhost:3000  |
| NODE_ENV       | Node environment               | development            |

## Endpoints

### GET /health

Health check endpoint.

### POST /api/calculate

Calculate two operands.

**Request body:**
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

## Docker

```bash
docker build -t calculator-backend .
docker run -p 4000:4000 calculator-backend
```