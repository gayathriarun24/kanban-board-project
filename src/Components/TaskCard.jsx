import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

function TaskCard({ task, onDelete, onEdit }) {
  // Sets up drag hooks.
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  // Applies drag styles dynamically.
  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  // Maps priority badge colors.
  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 text-[#b02112] border-rose-200';
      case 'Low':
        return 'bg-emerald-50 text-[#159e8e] border-emerald-200';
      case 'Medium':
      default:
        return 'bg-amber-50 text-amber-600 border-amber-200';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-zinc-100 p-4 rounded-lg border border-[#159e8e]  shadow-lg flex flex-col justify-between gap-3 cursor-grab active:cursor-grabbing ring-1 ring-[#159e8e]/20 hover:border-[#159e8e] transition-all"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-slate-900 text-base">{task.title}</h3>
          
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wide uppercase ${getPriorityStyles(task.priority)}`}>
            {task.priority || 'Medium'}
          </span>
        </div>
        <p className="text-sm text-slate-600 mt-1">{task.description}</p>
      </div>
      
      <div className="flex gap-2 justify-end border-t border-slate-200 pt-2 mt-2">
        <button
          onClick={(e) => {
            e.stopPropagation(); 
            onEdit(task);
          }}
          className="text-xs bg-[#EECC8C]/30 hover:bg-[#EECC8C]/50 text-[#D4A857] font-semibold px-2.5 py-1.5 rounded transition-colors"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation(); 
            onDelete(task.id);
          }}
          className="text-xs text-[#e85343]/90 bg-[#D3A29D]/20 hover:bg-[#e85343]/30 font-semibold px-2.5 py-1.5 rounded transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;