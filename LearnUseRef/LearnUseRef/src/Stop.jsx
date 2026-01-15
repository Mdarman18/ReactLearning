import React, { useRef, useState } from "react";

function Stop() {
  const [time, setTime] = useState(0);
  let timerRef = useRef(null);
  function Start() {
    timerRef.current = setInterval(() => {
      setTime((time) => time + 1);
    }, 1000);
  }
  function Stop() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }
  function Reset() {
    setTime(0);
  }
  return (
    <div>
      <h1>Stopwatch:{time}</h1>
      <button onClick={Start}>Start</button>
      <br />
      <br />
      <button onClick={Stop}>Stop</button>
      <br />
      <br />
      <button onClick={Reset}>Reset</button>
    </div>
  );
}

export default Stop;
