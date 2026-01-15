import React, { useEffect, useState } from "react";

const Debouncing = () => {
  const [input, setInput] = useState("");
  useEffect(() => {
    const Timer = setTimeout(() => {
      if (input) {
        console.log("Searching.....");
      }
    }, 1000);
    return () => clearTimeout(Timer);
  }, [input]);
  return (
    <div>
      <input
        value={input}
        type="text"
        onChange={(e) => setInput(e.target.value)}
      />
      <h1>{input}</h1>
    </div>
  );
};

export default Debouncing;
