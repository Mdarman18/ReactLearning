import React, { useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);
  // dummy expensive oper.......
  function Double(num) {
    console.log("run......");
    for (let i = 0; i < 1000000000; i++) {}
    return num * 2;
  }
  let doubleFunction = useMemo(() => Double(input), [input]);
  return (
    <div>
      <div>
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          increment
        </button>
        <h1>{count}</h1>
      </div>
      <br />
      <h2>{doubleFunction}</h2>
      <br />
      <input
        onChange={(e) => setInput(e.target.value)}
        type="text"
        placeholder="Enter The Number"
      />
    </div>
  );
}

export default App;
