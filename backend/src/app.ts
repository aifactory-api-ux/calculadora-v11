import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import calculateRouter from './routes/calculate';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:3000';

app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json());

console.log(JSON.stringify({
  level: 'info',
  message: 'Starting Express server',
  port: PORT,
  allowedOrigin: ALLOWED_ORIGIN,
  nodeEnv: process.env.NODE_ENV || 'development'
}));

app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'calculator-backend',
    version: '1.0.0'
  });
});

app.use('/api/calculate', calculateRouter);

app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  console.log(JSON.stringify({
    level: 'error',
    message: 'Unhandled error',
    error: err.message
  }));
  res.status(500).json({ result: 0, error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(JSON.stringify({
    level: 'info',
    message: `Server running on port ${PORT}`
  }));
});

export default app;