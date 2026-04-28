import React, { useState } from 'react';

interface CalculatorProps {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  setOperand1: (value: number) => void;
  setOperand2: (value: number) => void;
  setOperation: (op: 'add' | 'subtract') => void;
  onCalculate: () => void;
  loading: boolean;
}

const Calculator: React.FC<CalculatorProps> = ({
  operand1,
  operand2,
  operation,
  setOperand1,
  setOperand2,
  setOperation,
  onCalculate,
  loading
}) => {
  const [input1, setInput1] = useState<string>(String(operand1));
  const [input2, setInput2] = useState<string>(String(operand2));

  const handleInput1Change = (value: string) => {
    setInput1(value);
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setOperand1(num);
    }
  };

  const handleInput2Change = (value: string) => {
    setInput2(value);
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setOperand2(num);
    }
  };

  const handleDigit = (digit: string, isFirst: boolean) => {
    if (isFirst) {
      const newValue = input1 === '0' ? digit : input1 + digit;
      handleInput1Change(newValue);
    } else {
      const newValue = input2 === '0' ? digit : input2 + digit;
      handleInput2Change(newValue);
    }
  };

  const handleDecimal = (isFirst: boolean) => {
    if (isFirst) {
      if (!input1.includes('.')) {
        handleInput1Change(input1 + '.');
      }
    } else {
      if (!input2.includes('.')) {
        handleInput2Change(input2 + '.');
      }
    }
  };

  const handleClear = () => {
    setInput1('0');
    setInput2('0');
    setOperand1(0);
    setOperand2(0);
    setOperation('add');
  };

  const handleOperation = (op: 'add' | 'subtract') => {
    setOperation(op);
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="display-row">
          <span className="operand">{input1}</span>
          <span className="operation-symbol">{operation === 'add' ? '+' : '-'}</span>
          <span className="operand">{input2}</span>
        </div>
      </div>

      <div className="input-group">
        <label>Operand 1:</label>
        <input
          type="text"
          value={input1}
          onChange={(e) => handleInput1Change(e.target.value)}
          placeholder="Enter first number"
        />
      </div>

      <div className="input-group">
        <label>Operand 2:</label>
        <input
          type="text"
          value={input2}
          onChange={(e) => handleInput2Change(e.target.value)}
          placeholder="Enter second number"
        />
      </div>

      <div className="keypad">
        <div className="keypad-row">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit => (
            <button key={digit} onClick={() => handleDigit(String(digit), true)} disabled={loading}>
              {digit}
            </button>
          ))}
        </div>
        <div className="keypad-row">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit => (
            <button key={`sec-${digit}`} onClick={() => handleDigit(String(digit), false)} disabled={loading}>
              {digit}
            </button>
          ))}
        </div>
      </div>

      <div className="operations">
        <button
          className={operation === 'add' ? 'active' : ''}
          onClick={() => handleOperation('add')}
          disabled={loading}
        >
          +
        </button>
        <button
          className={operation === 'subtract' ? 'active' : ''}
          onClick={() => handleOperation('subtract')}
          disabled={loading}
        >
          -
        </button>
        <button onClick={() => handleDecimal(true)} disabled={loading}>.</button>
        <button onClick={() => handleDigit('0', true)} disabled={loading}>0</button>
        <button onClick={handleClear} disabled={loading}>C</button>
        <button onClick={onCalculate} disabled={loading} className="equals">=</button>
      </div>
    </div>
  );
};

export default Calculator;