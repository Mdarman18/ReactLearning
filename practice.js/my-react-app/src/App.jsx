import Exercise from "./Exercise";
import { useState } from "react";
import User from "./User";
import TODO from "./TODO";
import Hello from "./Loop";
import Loops from "./Loops2";
function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState([
    "new user",
    "new student",
    "hello ",
    "new things",
  ]);
  const Hndle = (index) => {
    user[user.length - 1] = index;
    setUser([...user]);
  };
  return (
    <div>
      <h1>Updating array in react</h1>
      <input
        type="text"
        placeholder="Enter the user"
        onChange={(e) => Hndle(e.target.value)}
      />
      {user.map((item, idex) => (
        <h3 key={idex}>{item}</h3>
      ))}
      <Loops />

      <Hello />
      <TODO />
      <User user="unknown person" />
      <User city="bangalore" />
      <User />

      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>click me</button>
      {count == 0 ? (
        <h1>condition 1</h1>
      ) : count == 17 ? (
        <h1>condition 2</h1>
      ) : count == 20 ? (
        <h1>condition 3</h1>
      ) : (
        <Exercise />
      )}
    </div>
  );
}
export default App;
