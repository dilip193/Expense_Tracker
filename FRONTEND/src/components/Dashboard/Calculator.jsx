import React, { useState } from 'react';
import './Dashboard.css';

const Calculator = () => {
  const [display,          setDisplay]          = useState('0');
  const [previousValue,    setPreviousValue]    = useState(null);
  const [operation,        setOperation]        = useState(null);
  const [waitingForOperand,setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit)); setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) { setDisplay('0.'); setWaitingForOperand(false); return; }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const clear = () => {
    setDisplay('0'); setPreviousValue(null);
    setOperation(null); setWaitingForOperand(false);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default:  return b;
    }
  };

  const performOperation = (nextOp) => {
    const input = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(input);
    } else if (operation) {
      const result = calculate(previousValue, input, operation);
      setDisplay(String(parseFloat(result.toFixed(10))));
      setPreviousValue(result);
    }
    setWaitingForOperand(true);
    setOperation(nextOp);
  };

  const handleEquals = () => {
    if (previousValue === null || !operation) return;
    const input  = parseFloat(display);
    const result = calculate(previousValue, input, operation);
    setDisplay(String(parseFloat(result.toFixed(10))));
    setPreviousValue(null); setOperation(null); setWaitingForOperand(true);
  };

  const handlePercent = () => setDisplay(String(parseFloat(display) / 100));
  const handleToggle  = () => setDisplay(String(parseFloat(display) * -1));

  return (
    <div className="section-container">
      <div className="section-header">
        <div><h2>🔢 Calculator</h2><p>Quick calculations for your expenses</p></div>
      </div>

      <div className="calculator">
        <div className="calculator-display">
          <div className="display-operation">
            {previousValue !== null ? `${previousValue} ${operation}` : ''}
          </div>
          <div className="display-value">{display}</div>
        </div>

        <div className="calculator-keypad">
          <div className="calculator-row">
            <button onClick={clear}          className="calc-btn function">AC</button>
            <button onClick={handleToggle}   className="calc-btn function">±</button>
            <button onClick={handlePercent}  className="calc-btn function">%</button>
            <button onClick={() => performOperation('÷')} className="calc-btn operator">÷</button>
          </div>
          <div className="calculator-row">
            <button onClick={() => inputDigit(7)} className="calc-btn">7</button>
            <button onClick={() => inputDigit(8)} className="calc-btn">8</button>
            <button onClick={() => inputDigit(9)} className="calc-btn">9</button>
            <button onClick={() => performOperation('×')} className="calc-btn operator">×</button>
          </div>
          <div className="calculator-row">
            <button onClick={() => inputDigit(4)} className="calc-btn">4</button>
            <button onClick={() => inputDigit(5)} className="calc-btn">5</button>
            <button onClick={() => inputDigit(6)} className="calc-btn">6</button>
            <button onClick={() => performOperation('-')} className="calc-btn operator">−</button>
          </div>
          <div className="calculator-row">
            <button onClick={() => inputDigit(1)} className="calc-btn">1</button>
            <button onClick={() => inputDigit(2)} className="calc-btn">2</button>
            <button onClick={() => inputDigit(3)} className="calc-btn">3</button>
            <button onClick={() => performOperation('+')} className="calc-btn operator">+</button>
          </div>
          <div className="calculator-row">
            <button onClick={() => inputDigit(0)} className="calc-btn zero">0</button>
            <button onClick={inputDecimal}         className="calc-btn">.</button>
            <button onClick={handleEquals}         className="calc-btn operator">=</button>
          </div>
        </div>

        <div className="calculator-info">
          <p>💡 Use this for quick expense calculations</p>
        </div>
      </div>
    </div>
  );
};

export default Calculator;