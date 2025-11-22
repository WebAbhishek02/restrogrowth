import React, { useState, useEffect } from 'react';
import { initialTasks } from '../data/content';
import { TrackerTask } from '../types';
import { CheckCircle2, Circle, Loader2, RotateCcw } from 'lucide-react';

const ProcessTracker: React.FC = () => {
  const [tasks, setTasks] = useState<TrackerTask[]>(() => {
    const saved = localStorage.getItem('restoGrowthTasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('restoGrowthTasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      if (t.status === 'pending') return { ...t, status: 'in-progress' };
      if (t.status === 'in-progress') return { ...t, status: 'completed' };
      return { ...t, status: 'pending' };
    }));
  };

  const resetTracker = () => {
    if(window.confirm("Are you sure you want to reset all progress?")) {
      setTasks(initialTasks);
    }
  };

  // Group tasks by phase
  const phases = Array.from(new Set(tasks.map(t => t.phase)));
  
  const calculateProgress = () => {
    const completed = tasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / tasks.length) * 100);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Process Tracker</h1>
          <p className="text-slate-500">Track your agency's execution for a new client.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-2xl font-bold text-emerald-600">{calculateProgress()}%</p>
            <p className="text-xs text-slate-400 uppercase">Completion</p>
          </div>
          <button 
            onClick={resetTracker}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Reset Tracker"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full mb-10 overflow-hidden">
        <div 
          className="bg-emerald-500 h-full transition-all duration-500 ease-out"
          style={{ width: `${calculateProgress()}%` }}
        ></div>
      </div>

      <div className="space-y-8">
        {phases.map(phase => (
          <div key={phase} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-800">{phase}</h3>
            </div>
            <div className="divide-y divide-slate-50">
              {tasks.filter(t => t.phase === phase).map(task => (
                <div 
                  key={task.id} 
                  onClick={() => toggleStatus(task.id)}
                  className="flex items-center p-4 hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                  <div className="mr-4 flex-shrink-0">
                    {task.status === 'completed' && <CheckCircle2 className="text-emerald-500" size={24} />}
                    {task.status === 'in-progress' && <Loader2 className="text-blue-500 animate-spin-slow" size={24} />}
                    {task.status === 'pending' && <Circle className="text-slate-300 group-hover:text-slate-400" size={24} />}
                  </div>
                  
                  <div className="flex-1">
                    <p className={`font-medium ${task.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                      {task.task}
                    </p>
                  </div>

                  {task.kpi && (
                    <div className="hidden sm:block px-3 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                      KPI: {task.kpi}
                    </div>
                  )}
                  
                  <div className="ml-4 w-24 text-right text-xs font-bold uppercase tracking-wider">
                    {task.status === 'completed' && <span className="text-emerald-600">Done</span>}
                    {task.status === 'in-progress' && <span className="text-blue-600">Active</span>}
                    {task.status === 'pending' && <span className="text-slate-300">Todo</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessTracker;
