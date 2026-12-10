import { useState } from 'react';
import './App.css';

export default function App() {
  const [current, setCurrent] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);

  const handleNumber = (num) => {
    if (num === '.' && current.includes('.')) return;
    setCurrent(current === '0' && num !== '.' ? num : current + num);
  };

  const handleOperator = (op) => {
    if (previous !== null && operator) {
      calculate();
    } else {
      setPrevious(current);
    }
    setCurrent('0');
    setOperator(op);
  };

  const calculate = () => {
    if (previous === null || !operator) return;

    const prevNum = parseFloat(previous);
    const currNum = parseFloat(current);
    let result = 0;

    switch (operator) {
      case '+':
        result = prevNum + currNum;
        break;
      case '-':
        result = prevNum - currNum;
        break;
      case '×':
        result = prevNum * currNum;
        break;
      case '÷':
        if (currNum === 0) {
          setCurrent('Error');
          setPrevious(null);
          setOperator(null);
          return;
        }
        result = prevNum / currNum;
        break;
      default:
        return;
    }

    setCurrent(String(Math.round(result * 100000000) / 100000000));
    setPrevious(null);
    setOperator(null);
  };

  const handleClear = () => {
    setCurrent('0');
    setPrevious(null);
    setOperator(null);
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="previous">
          {previous} {operator}
        </div>
        <div className="current">{current}</div>
      </div>

      <div className="keypad">
        <button className="span-three clear" onClick={handleClear}>
          C
        </button>
        <button className="operator" onClick={() => handleOperator('÷')}>
          ÷
        </button>

        {['7', '8', '9'].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>
            {n}
          </button>
        ))}
        <button className="operator" onClick={() => handleOperator('×')}>
          ×
        </button>

        {['4', '5', '6'].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>
            {n}
          </button>
        ))}
        <button className="operator" onClick={() => handleOperator('-')}>
          -
        </button>

        {['1', '2', '3'].map((n) => (
          <button key={n} onClick={() => handleNumber(n)}>
            {n}
          </button>
        ))}
        <button className="operator" onClick={() => handleOperator('+')}>
          +
        </button>

        <button className="span-two" onClick={() => handleNumber('0')}>
          0
        </button>
        <button onClick={() => handleNumber('.')}>.</button>
        <button className="equals" onClick={calculate}>
          =
        </button>
      </div>
    </div>
  );
}