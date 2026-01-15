import React, { useState } from "react";
import Chlid from "./Components/Chlid";
import { useCallback } from "react";

function App() {
  const [count, setCount] = useState(0);
  const Click = useCallback(() => {
    setCount(count + 1);
  }, [count]);
  return (
    <div>
      <div>
        COUNT:{count}
        <br />
        <div>
          <button onClick={Click}>Increment</button>
        </div>
        <br />
        <br />
        <Chlid buttonClick="click me2" Click={Click} />
      </div>
    </div>
  );
}

export default App;
