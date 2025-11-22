import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckSquare, FileText, ArrowRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Guide Sections', value: '7', icon: BookOpen, color: 'bg-blue-100 text-blue-600' },
    { label: 'Process Steps', value: '13', icon: CheckSquare, color: 'bg-purple-100 text-purple-600' },
    { label: 'Templates', value: '4', icon: FileText, color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Tier-3 Restaurant Growth Hub</h1>
        <p className="text-slate-600 text-lg">Your complete agency operating system for managing restaurant clients in smaller cities.</p>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Actions */}
      <h2 className="text-xl font-bold text-slate-900 mb-6">What would you like to do?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Learning Card */}
        <div 
          onClick={() => navigate('/knowledge')}
          className="group bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-2xl cursor-pointer shadow-lg hover:shadow-xl transition-all relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Access Knowledge Base</h3>
            <p className="text-slate-300 mb-6">Master the psychology, marketing frameworks, and technical execution for Tier-3 markets.</p>
            <div className="flex items-center gap-2 text-emerald-400 font-medium group-hover:text-emerald-300">
              Start Reading <ArrowRight size={18} />
            </div>
          </div>
          <BookOpen className="absolute bottom-[-20px] right-[-20px] text-slate-700/30 w-48 h-48 transform -rotate-12" />
        </div>

        {/* Tracker Card */}
        <div className="grid gap-6">
          <div 
            onClick={() => navigate('/tracker')}
            className="bg-white p-6 rounded-2xl border border-slate-200 cursor-pointer hover:border-emerald-500 hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-lg">
                <CheckSquare size={24} />
              </div>
              <ArrowRight className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Client Process Tracker</h3>
            <p className="text-sm text-slate-500">Manage audits, setups, and campaigns step-by-step.</p>
          </div>

          <div 
            onClick={() => navigate('/templates')}
            className="bg-white p-6 rounded-2xl border border-slate-200 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                <FileText size={24} />
              </div>
              <ArrowRight className="text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Templates & Scripts</h3>
            <p className="text-sm text-slate-500">Copy-paste WhatsApp scripts, shot lists, and ad hooks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
