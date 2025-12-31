import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AddTask from "./components/AddTask";
import ShowTask from "./components/ShowTask";

import "./App.css";

export default function App() {
  const [taskList, setTaskList] = useState(JSON.parse(localStorage.getItem("taskList")) || []);
  const [task, setTask] = useState("");
  
  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList));
  }, [taskList]); 

  function handleEdit(id) {
    const taskToEdit = taskList.find((task) => task.id === id);
    setTask(taskToEdit);
  }

  function handleDelete(id) {
    const updatedList = taskList.filter((task) => task.id !== id);
    setTaskList(updatedList);
  }

  function handleAdd(task) {
    const time = new Date().toLocaleTimeString();
    const date = new Date().toLocaleDateString();
    //edit task
    if (task.id) {
      const updatedTask = { id: task.id, name: task.name, time: `${time} ${date}` };
      const updatedList = taskList.map((t) => (t.id === task.id ? updatedTask : t));
      setTaskList(updatedList);
    } else {
      //add task
      const id = Date.now();
      const newTask = { id, name: task.name, time: `${time} ${date}` };
      setTaskList([...taskList, newTask]);
    }
    setTask({});
  }

  return (
    <div className="App">
      <Header />
      <AddTask taskList={taskList} setTaskList={setTaskList} task={task} setTask={setTask} handleAdd={handleAdd}/>
      <ShowTask taskList={taskList} setTaskList={setTaskList} handleDelete={handleDelete} handleEdit={handleEdit}/>
      <Footer />
    </div>
  );
}
