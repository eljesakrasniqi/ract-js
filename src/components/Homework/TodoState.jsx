import React, { useState } from "react";

function TodoState() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [show, setShow] = useState(false);

  const addTask = () => {
    if (task.trim() === "") {
      return;
    }
    
    setTasks(tasks.concat(task));
    setTask("");
  };

  return (
    <>
      <input
        onChange={(event) => {
          setTask(event.target.value);
        }}
        type="text"
        value={task}
      />
      <button onClick={addTask}>Add new task</button>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
        </button>
      {show && (
        <ul>
          {tasks.map((item, index) => {
            return <li key={index}>{item}</li>;
          })}
        </ul>
      )}
    </>
  );
}

export default TodoState;
