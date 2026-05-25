// Loads saved tasks from storage.
export const loadTasks = () => {
  const savedTasks = localStorage.getItem('kanban-tasks');
  return savedTasks ? JSON.parse(savedTasks) : [];
};

// Saves tasks to storage.
export const saveTasks = (tasks) => {
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
};

// Creates new To Do task.
export const createNewTask = (prevTasks, title, description, priority) => {
  const newTask = {
    id: `task-${Date.now()}`,
    title,
    description,
    priority: priority || 'Medium',
    status: 'todo', 
  };
  return [...prevTasks, newTask];
};

// Deletes task by ID.
export const removeTask = (prevTasks, taskId) => {
  return prevTasks.filter((task) => task.id !== taskId);
};

// Updates modified task details.
export const modifyTask = (prevTasks, taskId, updatedFields) => {
  return prevTasks.map((task) =>
    task.id === taskId ? { ...task, ...updatedFields } : task
  );
};