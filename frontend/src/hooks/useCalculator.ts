/// <reference types="vite/client" />

import { useState, useCallback } from 'react';
import { CalculationRequest, CalculationResponse } from '../types/calculation';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

interface UseCalculatorReturn {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  result: number | null;
  error: string | null;
  loading: boolean;
  setOperand1: (value: number) => void;
  setOperand2: (value: number) => void;
  setOperation: (op: 'add' | 'subtract') => void;
  calculate: () => Promise<void>;
}

export function useCalculator(): UseCalculatorReturn {
  const [operand1, setOperand1] = useState<number>(0);
  const [operand2, setOperand2] = useState<number>(0);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const calculate = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const request: CalculationRequest = {
        operand1,
        operand2,
        operation
      };

      const response = await fetch(`${API_URL}/calculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      });

      const data: CalculationResponse = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result);
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  }, [operand1, operand2, operation]);

  return {
    operand1,
    operand2,
    operation,
    result,
    error,
    loading,
    setOperand1,
    setOperand2,
    setOperation,
    calculate
  };
}