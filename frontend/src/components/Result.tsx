import React from 'react';

interface ResultProps {
  result: number | null;
  error: string | null;
}

const Result: React.FC<ResultProps> = ({ result, error }) => {
  return (
    <div className="result">
      {error ? (
        <div className="error">{error}</div>
      ) : result !== null ? (
        <div className="result-value">Result: {result}</div>
      ) : (
        <div className="placeholder">Enter values and press =</div>
      )}
    </div>
  );
};

export default Result;