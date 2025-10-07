import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const fullName = "Alexie Sunga";
  const surname = "Sunga";
  const section = "IT3B";

  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    if (value === 'C') {
      setDisplay('');
    } else if (value === '=') {
      try {
        const expression = display.replace(/÷/g, '/');
        const result = eval(expression);
        setDisplay(result.toString());
      } catch {
        setDisplay('Error');
      }
    } else if (value === surname) {
      setDisplay(fullName);
    } else {
      setDisplay(prev => prev + value);
    }
  };

  // Optional: handle keyboard input
  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key;
      if (/\d/.test(key) || ['+', '-', '*', '/'].includes(key)) {
        setDisplay(prev => prev + key);
      } else if (key === 'Enter') {
        handleClick('=');
      } else if (key === 'Backspace') {
        setDisplay(prev => prev.slice(0, -1));
      } else if (key.toLowerCase() === 'c') {
        handleClick('C');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const buttons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', 'C', '=', '+',
  ];

  return (
    <div className="calculator-container">
      <h1>Calculator of {fullName} - {section}</h1>
      <div className="calculator">
        <div className="display">{display || '0'}</div>
        <div className="buttons">
          {buttons.map((btn) => (
            <button key={btn} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          ))}
        </div>
        <button className="surname-button" onClick={() => handleClick(surname)}>
          {surname}
        </button>
      </div>
    </div>
  );
}

export default App;