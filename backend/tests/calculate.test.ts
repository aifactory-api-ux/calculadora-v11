import request from 'supertest';
import app from '../src/app';

describe('GET /health', () => {
  it('returns 200 with healthy status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: 'healthy',
      service: 'calculator-backend',
      version: '1.0.0'
    });
  });
});

describe('POST /api/calculate', () => {
  it('adds two positive numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 5, operand2: 3, operation: 'add' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(8);
  });

  it('subtracts two positive numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 10, operand2: 4, operation: 'subtract' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(6);
  });

  it('handles decimal numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 2.5, operand2: 1.3, operation: 'add' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(3.8);
  });

  it('handles negative results', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 3, operand2: 7, operation: 'subtract' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(-4);
  });

  it('returns 400 for invalid operand1', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 'abc', operand2: 3, operation: 'add' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid operands');
  });

  it('returns 400 for invalid operand2', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 3, operand2: 'xyz', operation: 'add' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid operands');
  });

  it('returns 400 for invalid operation', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operand1: 3, operand2: 4, operation: 'multiply' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid operation');
  });

  it('returns 400 for missing operands', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ operation: 'add' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Invalid operands');
  });
});