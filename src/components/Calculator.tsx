'use client';

import { useState } from 'react';
import styles from './Calculator.module.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [hasCalculated, setHasCalculated] = useState(false);

  const handleNumberClick = (num: string) => {
    if (display === '0' || hasCalculated) {
      setDisplay(num);
      setHasCalculated(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperatorClick = (operator: string) => {
    if (display !== 'Error') {
      setEquation(display + ' ' + operator + ' ');
      setDisplay('0');
      setHasCalculated(false);
    }
  };

  const handleCalculate = () => {
    try {
      if (equation && display !== 'Error') {
        const fullEquation = equation + display;
        // Replace × with * and ÷ with /
        const calculableEquation = fullEquation
          .replace(/×/g, '*')
          .replace(/÷/g, '/');
        
        // eslint-disable-next-line no-eval
        const result = eval(calculableEquation);
        
        // Handle division by zero and other errors
        if (!isFinite(result)) {
          setDisplay('Error');
        } else {
          // Format result to avoid long decimals
          const formattedResult = parseFloat(result.toFixed(10)).toString();
          setDisplay(formattedResult);
        }
        
        setEquation('');
        setHasCalculated(true);
      }
    } catch (error) {
      setDisplay('Error');
      setEquation('');
      setHasCalculated(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setHasCalculated(false);
  };

  const handleDecimal = () => {
    if (hasCalculated) {
      setDisplay('0.');
      setHasCalculated(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handlePlusMinus = () => {
    if (display !== '0' && display !== 'Error') {
      setDisplay((parseFloat(display) * -1).toString());
    }
  };

  const handlePercent = () => {
    if (display !== 'Error') {
      setDisplay((parseFloat(display) / 100).toString());
    }
  };

  return (
    <div className={styles.calculator}>
      <div className={styles.screen}>
        <div className={styles.equation}>{equation}</div>
        <div className={styles.display}>{display}</div>
      </div>
      <div className={styles.buttons}>
        <button className={`${styles.button} ${styles.function}`} onClick={handleClear}>
          C
        </button>
        <button className={`${styles.button} ${styles.function}`} onClick={handlePlusMinus}>
          +/-
        </button>
        <button className={`${styles.button} ${styles.function}`} onClick={handlePercent}>
          %
        </button>
        <button className={`${styles.button} ${styles.operator}`} onClick={() => handleOperatorClick('÷')}>
          ÷
        </button>
        
        <button className={styles.button} onClick={() => handleNumberClick('7')}>
          7
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('8')}>
          8
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('9')}>
          9
        </button>
        <button className={`${styles.button} ${styles.operator}`} onClick={() => handleOperatorClick('×')}>
          ×
        </button>
        
        <button className={styles.button} onClick={() => handleNumberClick('4')}>
          4
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('5')}>
          5
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('6')}>
          6
        </button>
        <button className={`${styles.button} ${styles.operator}`} onClick={() => handleOperatorClick('-')}>
          -
        </button>
        
        <button className={styles.button} onClick={() => handleNumberClick('1')}>
          1
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('2')}>
          2
        </button>
        <button className={styles.button} onClick={() => handleNumberClick('3')}>
          3
        </button>
        <button className={`${styles.button} ${styles.operator}`} onClick={() => handleOperatorClick('+')}>
          +
        </button>
        
        <button className={`${styles.button} ${styles.zero}`} onClick={() => handleNumberClick('0')}>
          0
        </button>
        <button className={styles.button} onClick={handleDecimal}>
          .
        </button>
        <button className={`${styles.button} ${styles.equals}`} onClick={handleCalculate}>
          =
        </button>
      </div>
    </div>
  );
}