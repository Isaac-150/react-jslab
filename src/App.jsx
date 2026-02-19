import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState("")

  const addTask = () => {
    if (text.trim() === "") return
    setTasks([...tasks, { name: text, complete: false }])
    setText("")
  }

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
  }

  const toggleComplete = (index) => {
    const newTasks = tasks.map((task, i) =>
      i === index ? { ...task, complete: !task.complete } : task
    )
    setTasks(newTasks)
  }

  return (
    <div className="card">
      <h1>To‑Do List</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add Task</button>
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            <input
              type="checkbox"
              checked={task.complete}
              onChange={() => toggleComplete(index)}
            />
            <span className={task.complete ? "completed" : ""}>
              {task.name}
            </span>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
