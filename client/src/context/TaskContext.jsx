import { createContext, useState } from "react";
import axios from "axios";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get("/api/tasks");
    setTasks(res.data.tasks);
  };

  const createTask = async (taskData) => {
    const res = await axios.post("/api/tasks", taskData);
    setTasks((prev) => [...prev, res.data.task]);
  };

  return (
    <TaskContext.Provider value={{ tasks, fetchTasks, createTask }}>
      {children}
    </TaskContext.Provider>
  );
};