import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task === "") return;
    setTasks([...tasks, { name: task, completed: false }]);
    setTask("");
  };

  const changeStatus = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>+</button>

      {tasks.map((t, i) => (
        <div key={i}>
          <span>{t.name}</span>
          <span> - {t.completed ? "Completed" : "Pending"}</span>
          <button onClick={() => changeStatus(i)}>
            Change
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
