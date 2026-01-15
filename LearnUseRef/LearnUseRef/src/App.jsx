import React, { useRef, useState } from "react";
import { useEffect } from "react";
import Stop from "./Stop";

function App() {
  // Case A
  const [count, setCount] = useState(0);
  let num = useRef(0);
  function Click() {
    num.current = num.current + 1;
    console.log("the num is ", num.current);

    setCount(count + 1);
  }
  useEffect(() => {
    console.log("hello");
  });

  // Case B:-
  let btnRef = useRef();
  function newClick() {
    btnRef.current.style.backgroundColor = "green";
  }

  return (
    <div>
      <button ref={btnRef} onClick={Click}>
        increment
      </button>
      <h1>{count}</h1>
      <br />
      <button onClick={newClick}>color changed hoga on 1st button k</button>
      <Stop />
    </div>
  );
}

export default App;
