import React, { useContext, useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { TaskContext } from '../context/TaskContext';
import Column from './Column';

function Home() {

  const { tasks, addTask, deleteTask, updateTask, moveTask } = useContext(TaskContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [descriptionInput, setDescriptionInput] = useState('');
  const [priorityInput, setPriorityInput] = useState('Medium');
  const [editingTask, setEditingTask] = useState(null);

  // Configures drag activation buffer.
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    })
  );

  //adding.
  const handleOpenAddModal = () => {
    setEditingTask(null);
    setTitleInput('');
    setDescriptionInput('');
    setPriorityInput('Medium');
    setIsModalOpen(true);
  };

  // editing.
  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setTitleInput(task.title);
    setDescriptionInput(task.description);
    setPriorityInput(task.priority || 'Medium');
    setIsModalOpen(true);
  };

  // submission 
  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!titleInput.trim()) return alert("Please enter a task title!");

    if (editingTask) {
      updateTask(editingTask.id, {
        title: titleInput,
        description: descriptionInput,
        priority: priorityInput
      });
    } else {
      addTask(titleInput, descriptionInput, priorityInput);
    }

    setIsModalOpen(false);
    setTitleInput('');
    setDescriptionInput('');
    setPriorityInput('Medium');
    setEditingTask(null);
  };

  // Updates column in drop.
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const targetStatus = over.id;

    moveTask(taskId, targetStatus);
  };

  // Filters tasks by status.
  const todoTasks = tasks.filter(task => task.status === 'todo');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const doneTasks = tasks.filter(task => task.status === 'done');

  return (
    <div className="min-h-screen font-serif text-slate-800 relative bg-[linear-gradient(to_bottom,#D3A29D,#E8B298,#EECC8C,#BDD1C5,#9EABA2)]">
      {/* Header */}
      <header className="bg-white/40 backdrop-blur-md border-b border-white/20 py-5 px-8 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-zinc-800 tracking-wide">My Kanban Board</h1>
          <p className="text-sm text-slate-800 mt-0.5">Add, update, and manage your custom assignments.</p>
        </div>

        <button
          onClick={handleOpenAddModal}
          style={{ backgroundColor: '#159e8e' }}
          className="hover:brightness-95 active:scale-95 text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md transition-all ease-in-out"
        >
          + Add New Task
        </button>
      </header>

      {/* columns - Transparent Background */}
      <main className="max-w-7xl mx-auto p-8">
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Column
              title="To Do"
              headingColor="text-[#b02112]"
              circleColor="bg-[#b02112]"
              statusType="todo"
              tasksInThisColumn={todoTasks}
              onDeleteTask={deleteTask}
              onEditTask={handleOpenEditModal}
            />
            <Column
              title="In Progress"
              headingColor="text-amber-600"
              circleColor="bg-amber-600"
              statusType="in-progress"
              tasksInThisColumn={inProgressTasks}
              onDeleteTask={deleteTask}
              onEditTask={handleOpenEditModal}
            />
            <Column
              title="Done"
              headingColor="text-[#159e8e]"
              circleColor="bg-[#159e8e]"
              statusType="done"
              tasksInThisColumn={doneTasks}
              onDeleteTask={deleteTask}
              onEditTask={handleOpenEditModal}
            />
          </div>
        </DndContext>
      </main>

      {/* Form Input Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-[3px] flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-200 rounded-xl shadow-xl max-w-lg w-full border-2 border-[#A36361] overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 ">
              <h3 className="font-bold text-[#A36361]  text-lg">
                {editingTask ? 'Edit Task Details' : 'Create Your Task'}
              </h3>
            </div>

            <form onSubmit={handleSaveTask} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-[#A36361] mb-1">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g., Clean code assignment"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full px-3 py-2 border border-[#A36361] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#A36361] transition-all duration-150"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest  text-[#A36361]  mb-1">Priority Level</label>
                <select
                  value={priorityInput}
                  onChange={(e) => setPriorityInput(e.target.value)}
                  className="w-full px-3 py-2 border border-[#A36361] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#A36361] transition-all duration-150 cursor-pointer"
                >
                  <option value="Low">🟢 Low Priority</option>
                  <option value="Medium">🟡 Medium Priority</option>
                  <option value="High">🔴 High Priority</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest  text-[#A36361]  mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="Provide an explanation of what needs to be done..."
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                  className="w-full px-3 py-2 border border-[#A36361] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#A36361]  resize-none"
                />
              </div>

              <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium shadow-md  text-[#A36361] border border-[#A36361] rounded-lg hover:border-2  transition-all duration-100 ease-in"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#A36361]/80 hover:bg-[#A36361] active:scale-90 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-md transition-all duration-200 "
                >
                  {editingTask ? 'Save Changes' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Home;