import React from 'react';
import Calculator from './components/Calculator';
import Result from './components/Result';
import { useCalculator } from './hooks/useCalculator';

const App: React.FC = () => {
  const {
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
  } = useCalculator();

  return (
    <div className="app">
      <h1>Calculator</h1>
      <Calculator
        operand1={operand1}
        operand2={operand2}
        operation={operation}
        setOperand1={setOperand1}
        setOperand2={setOperand2}
        setOperation={setOperation}
        onCalculate={calculate}
        loading={loading}
      />
      <Result result={result} error={error} />
    </div>
  );
};

export default App;