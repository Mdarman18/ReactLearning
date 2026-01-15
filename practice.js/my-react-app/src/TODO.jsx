import { useState } from "react";
function TODO() {
  const [task, setTask] = useState("");
  return (
    <>
      <input
        value={task}
        onChange={(e) => {
          setTask(e.target.value);
        }}
        type="text"
        placeholder="enter your tsk"
      />
      <button
        onClick={() => {
          alert(task);
        }}
      >
        Add task
      </button>
      <button
        onClick={() => {
          setTask("");
        }}
      >
        Clear
      </button>
      <h2>{task}</h2>
    </>
  );
}
export default TODO;
