
import React, { useState, useEffect } from 'react';
import { db } from '../../services/mockDb';
import { Project } from '../../types';
import { Briefcase, Plus, CheckCircle2, Circle, Calendar, BarChart3, FileText, ChevronDown, ChevronUp, Upload, Save, StickyNote, List } from 'lucide-react';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState(db.getClients());
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  
  // UI State
  const [activeTab, setActiveTab] = useState<'tasks' | 'notes'>('tasks');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  
  // Task Edit State
  const [taskNote, setTaskNote] = useState('');
  const [fileUrl, setFileUrl] = useState('');

  // Project Note State
  const [newProjectNote, setNewProjectNote] = useState('');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectData, setNewProjectData] = useState({ clientId: '', name: '' });

  useEffect(() => {
    setProjects(db.getProjects());
    const projs = db.getProjects();
    if (projs.length > 0 && !activeProject) setActiveProject(projs[0]);
  }, []);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectData.clientId) {
      const newProj = db.createProject(newProjectData.clientId, newProjectData.name);
      setProjects(db.getProjects());
      setActiveProject(newProj);
      setIsModalOpen(false);
    }
  };

  const handleToggleTask = (phaseId: string, taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeProject) return;
    const updatedProject = db.toggleTask(activeProject.id, phaseId, taskId);
    if (updatedProject) {
      setActiveProject({ ...updatedProject });
      setProjects(db.getProjects());
    }
  };

  const handleExpandTask = (task: any) => {
    if (expandedTaskId === task.id) {
      setExpandedTaskId(null);
    } else {
      setExpandedTaskId(task.id);
      setTaskNote(task.notes || '');
      setFileUrl('');
    }
  };

  const handleSaveTaskDetails = (phaseId: string, taskId: string) => {
    if (!activeProject) return;
    const updatedProject = db.updateTaskDetails(activeProject.id, phaseId, taskId, taskNote, fileUrl || undefined);
    if (updatedProject) {
        setActiveProject({ ...updatedProject });
        setProjects(db.getProjects());
        alert('Task details saved!');
        setFileUrl('');
    }
  };

  const handleAddProjectNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject || !newProjectNote.trim()) return;
    const updatedProject = db.addProjectNote(activeProject.id, newProjectNote);
    if (updatedProject) {
        setActiveProject({ ...updatedProject });
        setProjects(db.getProjects());
        setNewProjectNote('');
    }
  };

  const progress = activeProject ? db.calculateProgress(activeProject) : 0;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col md:flex-row gap-6">
      
      {/* Sidebar List */}
      <div className="w-full md:w-72 bg-white border-r border-slate-200 flex flex-col h-full">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="font-bold text-slate-700">Projects</h2>
          <button onClick={() => setIsModalOpen(true)} className="p-1 hover:bg-slate-100 rounded text-emerald-600">
            <Plus size={20} />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          {projects.map(p => (
            <div 
              key={p.id}
              onClick={() => setActiveProject(p)}
              className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors ${activeProject?.id === p.id ? 'bg-emerald-50 border-l-4 border-l-emerald-500' : 'border-l-4 border-l-transparent'}`}
            >
              <h3 className="font-semibold text-slate-900 text-sm">{p.name}</h3>
              <p className="text-xs text-slate-500 mt-1">
                {clients.find(c => c.id === p.clientId)?.businessName}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${db.calculateProgress(p)}%` }}></div>
                </div>
                <span className="text-xs font-bold text-slate-400">{db.calculateProgress(p)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Detail View */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        {activeProject ? (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <header className="mb-6">
              <div className="flex justify-between items-start">
                <div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold uppercase tracking-wide">
                        {activeProject.status}
                    </span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-2">{activeProject.name}</h1>
                    <p className="text-slate-500 flex items-center gap-2 mt-1">
                        <Briefcase size={16} />
                        {clients.find(c => c.id === activeProject.clientId)?.businessName}
                        <span className="mx-2">•</span>
                        <Calendar size={16} />
                        Started {activeProject.startDate}
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-4xl font-bold text-emerald-600">{progress}%</div>
                    <div className="text-xs text-slate-400 uppercase font-medium">Weighted Progress</div>
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="mt-6 relative h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-700 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
              </div>
            </header>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-6">
                <button 
                    onClick={() => setActiveTab('tasks')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'tasks' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    <List size={16} /> Phases & Tasks
                </button>
                <button 
                    onClick={() => setActiveTab('notes')}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'notes' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    <StickyNote size={16} /> Project Notes ({activeProject.notes.length})
                </button>
            </div>

            {/* Phases & Tasks View */}
            {activeTab === 'tasks' && (
                <div className="space-y-6">
                    {activeProject.phases.map((phase) => {
                        const phaseCompleted = phase.tasks.filter(t => t.isCompleted).length;
                        const phaseTotal = phase.tasks.length;
                        
                        return (
                            <div key={phase.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-slate-800">{phase.name}</h3>
                                        <p className="text-xs text-slate-500 font-mono mt-1">Weight: {phase.weight}%</p>
                                    </div>
                                    <div className="text-sm font-medium text-slate-600">
                                        {phaseCompleted} / {phaseTotal}
                                    </div>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {phase.tasks.map(task => (
                                        <div key={task.id} className="group transition-colors">
                                            {/* Task Header */}
                                            <div 
                                                className={`p-4 flex items-start cursor-pointer hover:bg-slate-50 ${expandedTaskId === task.id ? 'bg-slate-50' : ''}`}
                                                onClick={() => handleExpandTask(task)}
                                            >
                                                <div 
                                                    className="mt-0.5 mr-3 text-slate-300 hover:text-emerald-500 transition-colors z-10"
                                                    onClick={(e) => handleToggleTask(phase.id, task.id, e)}
                                                >
                                                    {task.isCompleted ? (
                                                        <CheckCircle2 className="text-emerald-500" size={20} />
                                                    ) : (
                                                        <Circle size={20} />
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <div className={task.isCompleted ? "text-slate-400 line-through" : "text-slate-700 font-medium"}>
                                                        {task.title}
                                                    </div>
                                                    {(task.notes || (task.attachments && task.attachments.length > 0)) && (
                                                        <div className="flex gap-3 mt-1 text-xs text-slate-400">
                                                            {task.notes && <span className="flex items-center gap-1"><StickyNote size={10} /> Has Notes</span>}
                                                            {task.attachments && task.attachments.length > 0 && <span className="flex items-center gap-1"><FileText size={10} /> {task.attachments.length} File(s)</span>}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-2 text-slate-400">
                                                    {expandedTaskId === task.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                                </div>
                                            </div>

                                            {/* Expanded Details */}
                                            {expandedTaskId === task.id && (
                                                <div className="px-11 pb-4 bg-slate-50 border-t border-slate-100">
                                                    <div className="mb-3">
                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Notes</label>
                                                        <textarea 
                                                            className="w-full p-2 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                                                            rows={3}
                                                            placeholder="Add details about this task..."
                                                            value={taskNote}
                                                            onChange={(e) => setTaskNote(e.target.value)}
                                                        />
                                                    </div>
                                                    
                                                    <div className="mb-3">
                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Attachments</label>
                                                        <div className="flex gap-2">
                                                            <input 
                                                                type="text" 
                                                                className="flex-1 p-2 border border-slate-200 rounded text-sm"
                                                                placeholder="Paste file URL (e.g. Google Drive link)"
                                                                value={fileUrl}
                                                                onChange={(e) => setFileUrl(e.target.value)}
                                                            />
                                                        </div>
                                                        {task.attachments && task.attachments.length > 0 && (
                                                            <div className="mt-2 space-y-1">
                                                                {task.attachments.map((att, i) => (
                                                                    <a key={i} href={att} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs text-blue-600 hover:underline">
                                                                        <FileText size={12} /> Attachment {i + 1}
                                                                    </a>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex justify-end">
                                                        <button 
                                                            onClick={() => handleSaveTaskDetails(phase.id, task.id)}
                                                            className="bg-slate-900 text-white px-3 py-1.5 rounded text-xs font-medium flex items-center gap-1 hover:bg-slate-800"
                                                        >
                                                            <Save size={12} /> Save Details
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Project Notes Tab */}
            {activeTab === 'notes' && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Project Notes & Updates</h3>
                    
                    <div className="space-y-4 mb-6">
                        {activeProject.notes.length > 0 ? (
                            activeProject.notes.map((note, idx) => (
                                <div key={idx} className="p-4 bg-yellow-50 border border-yellow-100 rounded-lg text-slate-700 text-sm relative">
                                    <div className="absolute top-4 right-4 text-yellow-400">
                                        <StickyNote size={16} />
                                    </div>
                                    {note}
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-slate-400 italic">
                                No notes yet. Add one below.
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleAddProjectNote} className="mt-4 pt-4 border-t border-slate-100">
                        <textarea 
                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                            rows={3}
                            placeholder="Type a new note here..."
                            value={newProjectNote}
                            onChange={(e) => setNewProjectNote(e.target.value)}
                        />
                        <div className="flex justify-end mt-2">
                            <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700">
                                Add Note
                            </button>
                        </div>
                    </form>
                </div>
            )}
            
            {/* Actions Footer */}
            <div className="mt-12 flex gap-4">
                <button 
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 text-sm font-medium"
                    onClick={() => alert("Generating PDF Report... (Simulation)")}
                >
                    <FileText size={16} /> Generate Report
                </button>
                <button 
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 text-sm font-medium"
                    onClick={() => alert("Exporting KPI Data... (Simulation)")}
                >
                    <BarChart3 size={16} /> Export KPIs
                </button>
            </div>

          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400">
            Select a project or create one to get started.
          </div>
        )}
      </div>

      {/* New Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Create New Project</h2>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Client</label>
                <select 
                    className="w-full border p-2 rounded"
                    required
                    value={newProjectData.clientId}
                    onChange={e => setNewProjectData({...newProjectData, clientId: e.target.value})}
                >
                    <option value="">Select Client...</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                <input 
                    required 
                    className="w-full border p-2 rounded" 
                    placeholder="e.g. Winter Campaign"
                    value={newProjectData.name} 
                    onChange={e => setNewProjectData({...newProjectData, name: e.target.value})} 
                />
              </div>
              
              <div className="p-3 bg-slate-50 text-xs text-slate-500 rounded mb-2">
                This will apply the "Standard Tier-3 Restaurant Growth" template with default phases and weights.
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700">Cancel</button>
                <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Projects;
