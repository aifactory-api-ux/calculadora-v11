# Frontend

React frontend for the calculator application.

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env` file based on `.env.example`:

| Variable       | Description          | Default                     |
|----------------|---------------------|-----------------------------|
| VITE_API_URL   | Backend API URL     | http://localhost:4000/api   |

## Docker

```bash
docker build -t calculator-frontend .
docker run -p 3000:3000 calculator-frontend
```