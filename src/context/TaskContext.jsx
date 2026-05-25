import React, { createContext, useState, useEffect } from 'react';

import { loadTasks, saveTasks, createNewTask, removeTask, modifyTask } from '../base/taskcontext';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // Sets initial state from storage on page load
  const [tasks, setTasks] = useState(() => loadTasks());

  // Automatically saves data whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (title, description, priority) => {
    setTasks((prevTasks) => createNewTask(prevTasks, title, description, priority));
  };
  
  const deleteTask = (taskId) => {
    setTasks((prevTasks) => removeTask(prevTasks, taskId));
  };

  const updateTask = (taskId, updatedFields) => {
    setTasks((prevTasks) => modifyTask(prevTasks, taskId, updatedFields));
  };

  const moveTask = (taskId, newStatus) => {
    setTasks((prevTasks) => modifyTask(prevTasks, taskId, { status: newStatus }));
  };

  return (
    // Makes state accessible globally to all nested components
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
};