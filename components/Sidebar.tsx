
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Users, 
  Briefcase, 
  Settings, 
  X, 
  TrendingUp,
  Database
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  
  const closeMobileMenu = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <NavLink
      to={to}
      onClick={closeMobileMenu}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
          isActive
            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/20'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`
      }
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-300 transition-transform duration-300 ease-in-out flex flex-col border-r border-slate-800
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 bg-slate-950 flex-shrink-0">
          <div className="flex items-center gap-2 font-bold text-white text-lg">
            <div className="bg-emerald-500 p-1.5 rounded-lg text-slate-950">
              <TrendingUp size={16} strokeWidth={3} />
            </div>
            <span>RestoGrowth</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar space-y-8">
          
          {/* Section 1: Public Hub */}
          <div>
            <h4 className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Knowledge Hub</h4>
            <div className="space-y-1">
              <NavItem to="/" icon={LayoutDashboard} label="Hub Home" />
              <NavItem to="/knowledge" icon={BookOpen} label="Guidebook" />
              <NavItem to="/templates" icon={FileText} label="Templates" />
            </div>
          </div>

          {/* Section 2: Internal App */}
          <div>
            <h4 className="px-4 text-xs font-bold text-emerald-500 uppercase tracking-wider mb-3">Agency OS (Admin)</h4>
            <div className="space-y-1">
              <NavItem to="/app/clients" icon={Users} label="Clients" />
              <NavItem to="/app/projects" icon={Briefcase} label="Projects" />
              <NavItem to="/app/admin" icon={Database} label="DB & Setup" />
            </div>
          </div>

        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
              AG
            </div>
            <div>
              <p className="text-xs font-bold text-white">Agency Admin</p>
              <p className="text-[10px] text-slate-500">Pro Plan Active</p>
            </div>
            <Settings size={14} className="ml-auto text-slate-600 hover:text-slate-400 cursor-pointer" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
