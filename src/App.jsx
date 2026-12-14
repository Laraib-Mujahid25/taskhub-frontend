
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('taskhub-tasks') || '[]')
  })

  const [task, setTask] = useState('')

  useEffect(() => {
    localStorage.setItem('taskhub-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()

    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id))
  }

  const completedTasks = tasks.filter(item => item.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>TaskHub</h1>
        <span>Task Management Dashboard</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Manage Your Tasks</h2>
          <p>Stay organized and get your work done.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{completedTasks}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h3>{tasks.length - completedTasks}</h3>
            <p>Pending</p>
          </div>
        </section>

        <section className="task-section">
          <h2>Add New Task</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="Enter your task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />

            <button type="submit">Add Task</button>
          </form>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            <ul className="task-list">
              {tasks.map(item => (
                <li key={item.id} className="task-item">
                  <span className={item.completed ? 'completed' : ''}>
                    {item.title}
                  </span>

                  <div className="actions">
                    <button
                      className="complete-btn"
                      onClick={() => toggleTask(item.id)}
                    >
                      {item.completed ? 'Undo' : 'Complete'}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer>
          <p>TaskHub | Frontend built with React and Vite</p>
          <p>Storage: Browser Local Storage</p>
        </footer>
      </main>
    </div>
  )
}

export default App
