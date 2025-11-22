
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import KnowledgeBase from './pages/KnowledgeBase';
import Templates from './pages/Templates';

// Agency OS Pages
import Clients from './pages/app/Clients';
import Projects from './pages/app/Projects';
import AdminSetup from './pages/app/AdminSetup';

import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <HashRouter>
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
        {/* Sidebar Navigation */}
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
          {/* Mobile Header */}
          <div className="lg:hidden bg-white h-16 border-b border-slate-200 flex items-center px-4 justify-between flex-shrink-0 z-10">
            <div className="font-bold text-slate-900 text-lg">RestoGrowth</div>
            <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-600">
              <Menu size={24} />
            </button>
          </div>

          {/* Page Content Scrollable Area */}
          <main className="flex-1 overflow-auto p-4 md:p-8 w-full relative">
            <Routes>
              {/* Public Hub */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/knowledge" element={<KnowledgeBase />} />
              <Route path="/templates" element={<Templates />} />
              
              {/* Internal App / Agency OS */}
              <Route path="/tracker" element={<Navigate to="/app/projects" replace />} /> {/* Redirect old link */}
              <Route path="/app/clients" element={<Clients />} />
              <Route path="/app/projects" element={<Projects />} />
              <Route path="/app/admin" element={<AdminSetup />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
