import { useEffect, useRef, useState } from "react";
import "./DigitalClock.css";


const DigitalClock = () => {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [text, setText] = useState("");
  const intervalRef = useRef();

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setText("The Clock is Pause.");
  };

  const handleResume = () => {
    setIsRunning(true);
    setText("");
  };

  return (
    <div className="container">
      <h1 className="main-heading">Digital Clock</h1>
      <h1>{time.toLocaleTimeString()}</h1>
      <p style={{color: "red"}}><strong>{text}</strong></p>
      <div className="btns">
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleResume}>Resume</button>
      </div>
    </div>
  );
};

export default DigitalClock;


