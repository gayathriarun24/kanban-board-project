import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';

function Column({ 
  title,
  headingColor,
  circleColor,
  listBoxColor,
  tasksInThisColumn,
  onDeleteTask,
  onEditTask,
  statusType
}) {
  // Registers drop target area.
  const { setNodeRef, isOver } = useDroppable({
    id: statusType, 
  });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl border p-4 min-h-[90vh] transition-all duration-500 bg-white/30 backdrop-blur-md ${
        isOver ? 'border-[#159e8e] ring-3 ring-[#159e8e]/30' : 'border-white/20 shadow-md'
      }`}
    
    >
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-300">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${circleColor}`}/>
          <h2 className={`font-bold text-base ${headingColor}`}>{title}</h2>
        </div>
        <span className="bg-white border border-[#A36361] text-xs text-slate-700 font-bold px-2 py-0.5 rounded">
          {tasksInThisColumn.length}
        </span>
      </div>

      <div className="space-y-3">
        {tasksInThisColumn.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center h-32 border border-dashed border-slate-300 rounded-lg text-slate-400 text-sm bg-white/50 select-none">
            <span>No tasks here yet</span>
          </div>
        ) : (
          tasksInThisColumn.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Column;