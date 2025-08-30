import React, { useState } from 'react';
import { Plus, Check, Trash2, Star, Target, Zap } from 'lucide-react';

// Placeholder task data for now
const initialTasks = [
  { id: 1, title: "Finish the UI for the home page", credits: 25 },
  { id: 2, title: "Read one chapter of a book", credits: 15 },
];

export default function TodoSection() {
  const [tasks, setTasks] = useState(initialTasks);

  const getTaskPriorityIcon = (credits) => {
    if (credits >= 25) return <Star className="w-4 h-4 text-purple-500" />;
    if (credits >= 20) return <Target className="w-4 h-4 text-orange-500" />;
    return <Zap className="w-4 h-4 text-indigo-500" />;
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-900">Today's Missions</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">{tasks.length} active</span>
          <button className="flex items-center gap-1 text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700">
            <Plus className="w-4 h-4" />
            Add Mission
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="p-4 rounded-lg border border-slate-200 bg-slate-50/50"
          >
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full text-emerald-500 hover:bg-emerald-100">
                <Check className="w-5 h-5" />
              </button>
              <div className="flex-1">
                <h3 className="text-slate-800 font-medium">{task.title}</h3>
              </div>
              <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                {getTaskPriorityIcon(task.credits)}
                <div className="flex items-center gap-1 text-amber-600">
                  <span className="text-sm">💰</span>
                  <span className="text-sm font-bold">{task.credits}</span>
                </div>
              </div>
              <button className="p-2 rounded-full text-red-500/70 hover:text-red-600 hover:bg-red-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}