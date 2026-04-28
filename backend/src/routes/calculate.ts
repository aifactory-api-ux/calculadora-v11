import { Router, Request, Response } from 'express';
import { CalculationRequest, CalculationResponse } from '../models/calculation';
import { add, subtract } from '../utils/calculator';

const calculateRouter = Router();

calculateRouter.post('/', (req: Request, res: Response) => {
  const { operand1, operand2, operation } = req.body as CalculationRequest;

  if (typeof operand1 !== 'number' || typeof operand2 !== 'number') {
    const response: CalculationResponse = { result: 0, error: 'Invalid operands' };
    return res.status(400).json(response);
  }

  if (operation !== 'add' && operation !== 'subtract') {
    const response: CalculationResponse = { result: 0, error: 'Invalid operation' };
    return res.status(400).json(response);
  }

  let result: number;
  if (operation === 'add') {
    result = add(operand1, operand2);
  } else {
    result = subtract(operand1, operand2);
  }

  const response: CalculationResponse = { result };
  res.json(response);
});

export default calculateRouter;