import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [inputTime, setInputTime] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && secondsLeft > 0) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    }

    if (secondsLeft === 0) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, secondsLeft]);

  const handleStart = () => {
    const time = parseInt(inputTime);
    if (!isNaN(time) && time > 0) {
      setSecondsLeft(time);
      setHasStarted(true);
      setIsRunning(true);
    }
  };

  const handlePauseResume = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setSecondsLeft(0);
    setInputTime("");
    setIsRunning(false);
    setHasStarted(false);
  };

  return (
    <div className="App">
      <h1>Custom Countdown Timer</h1>
      {!hasStarted && (
        <div>
          <input
            type="number"
            placeholder="Enter time in seconds"
            value={inputTime}
            onChange={(e) => setInputTime(e.target.value)}
          />
          <button onClick={handleStart}>Start</button>
        </div>
      )}

      {hasStarted && (
        <div>
          <h2>{secondsLeft} seconds left</h2>
          <button onClick={handlePauseResume}>
            {isRunning ? "Pause" : "Resume"}
          </button>
          <button onClick={handleReset}>Reset</button>
        </div>
      )}
    </div>
  );
}

export default App;
