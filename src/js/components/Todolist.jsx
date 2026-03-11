import React, { useEffect, useState } from "react";

const Todolist = () => {
  const [tasks, setTasks] = useState([""]);

  const [newTask, setNewTask] = useState("");

  function getTask () {
    fetch("https://playground.4geeks.com/todo/users/akristhiam93", {headers:
        {"Content-Type": "application/json"}
    }
).then(response=>{
    console.log("Get user info: ",response.ok);
    console.log("Get user info: ",response.status);
    return response.json()
}).then(data=>{
    setTasks(data.todos);
    console.log(data.todos)
})

  }

  useEffect(()=>{
      getTask()
  },[])


  const insert = (e) => {
  if (e.key === "Enter" && newTask.trim() !== "") {

    const task = {
      label: newTask,
      is_done: false
    };

    fetch("https://playground.4geeks.com/todo/todos/akristhiam93", {
      method: "POST",
      body: JSON.stringify(task),
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then(response => response.json())
    .then(data=> {
      getTask();
      setNewTask("");
      console.log("se esta insertando texto")
    })
  }
};

  const deleteTask = (id) => {

  fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
  method: "DELETE"
})
.then(() => {
  getTask();
})
.catch(error => console.log(error));
  }

  return (
    <div className="container">
      <h1 className="title">todos</h1>

      <input type="text" className="task-input" placeholder="What needs to be done?" value={newTask} onChange={(e) => setNewTask(e.target.value)} onKeyDown={insert}/>

      {tasks.length === 0 ? (
        <p className="empty">No hay tareas, añadir tareas</p>
      ) : (
        <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            {task.label}

            <button
              onClick={() => deleteTask(task.id)}
              className="delete-btn"
            >
              ✕
            </button>
          </li>
))}
        </ul>
      )}
      {tasks.length > 0 && (
    <div className="footer">
      <span>{tasks.length} item{tasks.length !== 1 && "s"} left</span>
    </div>
)}
    </div>
  );
};

export default Todolist;