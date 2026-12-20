import React, { useEffect, useState } from "react";
const buttons = [
  ["AC", "action"], ["DEL", "action"], ["%", "action"], ["÷", "operator"],
  ["7", "number"], ["8", "number"], ["9", "number"], ["×", "operator"],
  ["4", "number"], ["5", "number"], ["6", "number"], ["-", "operator"],
  ["1", "number"], ["2", "number"], ["3", "number"], ["+", "operator"],
  ["±", "action"], ["0", "number"], [".", "number"], ["=", "equals"]
];

function formatNumber(value) {
  if (!Number.isFinite(value)) return "Error";
  return String(Number(value.toPrecision(12)));
}

export default function App() {
  const [display, setDisplay] = useState("0");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("calculator-history")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("calculator-history", JSON.stringify(history));
  }, [history]);

  function inputNumber(number) {
    if (display === "Error" || waitingForNumber) {
      setDisplay(number === "." ? "0." : number);
      setWaitingForNumber(false);
      return;
    }
    if (number === "." && display.includes(".")) return;
    setDisplay(display === "0" && number !== "." ? number : display + number);
  }

  function chooseOperator(nextOperator) {
    if (display === "Error") return;
    const current = Number(display);
    if (operator && !waitingForNumber) {
      const result = calculate(storedValue, current, operator);
      const formatted = formatNumber(result);
      setDisplay(formatted);
      setStoredValue(result);
    } else {
      setStoredValue(current);
    }
    setOperator(nextOperator);
    setWaitingForNumber(true);
  }

  function calculate(first, second, selectedOperator) {
    if (selectedOperator === "+") return first + second;
    if (selectedOperator === "-") return first - second;
    if (selectedOperator === "×") return first * second;
    if (selectedOperator === "÷") return second === 0 ? NaN : first / second;
    return second;
  }

  function showResult() {
    if (operator === null || storedValue === null || display === "Error") return;
    const second = Number(display);
    const result = calculate(storedValue, second, operator);
    const answer = formatNumber(result);
    const entry = `${formatNumber(storedValue)} ${operator} ${formatNumber(second)} = ${answer}`;
    setDisplay(answer);
    if (answer !== "Error") setHistory((oldHistory) => [entry, ...oldHistory].slice(0, 8));
    setStoredValue(null);
    setOperator(null);
    setWaitingForNumber(true);
  }

  function clearAll() {
    setDisplay("0");
    setStoredValue(null);
    setOperator(null);
    setWaitingForNumber(false);
  }

  function deleteLast() {
    if (display === "Error" || waitingForNumber) {
      setDisplay("0");
      setWaitingForNumber(false);
      return;
    }
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  }

  function handleAction(value) {
    if (value === "AC") clearAll();
    if (value === "DEL") deleteLast();
    if (value === "%") {
      if (display !== "Error") setDisplay(formatNumber(Number(display) / 100));
    }
    if (value === "±" && display !== "Error") {
      setDisplay(formatNumber(Number(display) * -1));
    }
  }

  function handleButton(value) {
    if (/^[0-9]$/.test(value) || value === ".") inputNumber(value);
    else if (["+", "-", "×", "÷"].includes(value)) chooseOperator(value);
    else if (value === "=") showResult();
    else handleAction(value);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key;
      if (/^[0-9.]$/.test(key)) inputNumber(key);
      else if (key === "+") chooseOperator("+");
      else if (key === "-") chooseOperator("-");
      else if (key === "*") chooseOperator("×");
      else if (key === "/") {
        event.preventDefault();
        chooseOperator("÷");
      } else if (key === "Enter" || key === "=") showResult();
      else if (key === "Backspace") deleteLast();
      else if (key === "Escape") clearAll();
      else if (key === "%") handleAction("%");
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function clearHistory() {
    setHistory([]);
  }

  return (
    <main className="page">
      <section className="app-shell">
        <div className="calculator">
          <header className="topbar">
            <div>
              <p className="eyebrow">REACT.JS PROJECT</p>
              <h1>Smart Calculator</h1>
            </div>
            <span className="status-dot" title="Ready" />
          </header>

          <div className="display-panel">
            <div className="display-label">{operator ? `Operation ${operator}` : "Ready"}</div>
            <div className="display-value" aria-live="polite">{display}</div>
          </div>

          <div className="keypad">
            {buttons.map(([value, type]) => (
              <button
                key={value}
                className={`key ${type} ${value === "0" ? "zero" : ""}`}
                onClick={() => handleButton(value)}
                aria-label={value}
              >
                {value}
              </button>
            ))}
          </div>
          <p className="keyboard-hint">Keyboard supported · Esc to clear · Enter to calculate</p>
        </div>

        <aside className="history-panel">
          <div className="history-heading">
            <div>
              <p className="eyebrow">YOUR ACTIVITY</p>
              <h2>History</h2>
            </div>
            <button className="clear-history" onClick={clearHistory}>Clear</button>
          </div>
          {history.length === 0 ? (
            <div className="empty-history">
              <span className="history-icon">↗</span>
              <p>No calculations yet</p>
              <small>Your recent results will appear here.</small>
            </div>
          ) : (
            <ul className="history-list">
              {history.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          )}
          <div className="project-note">
            <strong>Built with React</strong>
            <span>useState · useEffect · JavaScript</span>
          </div>
        </aside>
      </section>
      <footer>Designed as a simple, responsive portfolio project.</footer>
    </main>
  );
}
