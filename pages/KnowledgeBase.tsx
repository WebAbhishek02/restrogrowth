
import React, { useState, useEffect } from 'react';
import { knowledgeBaseSections } from '../data/content';
import ContentRenderer from '../components/ContentRenderer';
import { Menu } from 'lucide-react';

const KnowledgeBase: React.FC = () => {
  const [activeSection, setActiveSection] = useState(knowledgeBaseSections[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll to top when section changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [activeSection]);

  const currentSection = knowledgeBaseSections.find(s => s.id === activeSection);

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-auto flex-col md:flex-row">
      {/* Table of Contents (Desktop) */}
      <aside className="hidden md:block w-64 flex-shrink-0 pr-8 border-r border-slate-200 sticky top-6 h-fit max-h-[calc(100vh-4rem)] overflow-y-auto">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Contents</h3>
        <div className="space-y-1">
          {knowledgeBaseSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>
      </aside>

      {/* Mobile TOC Toggle */}
      <div className="md:hidden mb-6">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex items-center gap-2 w-full p-3 bg-white border border-slate-200 rounded-lg shadow-sm text-slate-700 font-medium"
        >
          <Menu size={18} />
          {currentSection?.title || 'Select Topic'}
        </button>
        
        {mobileMenuOpen && (
          <div className="mt-2 bg-white border border-slate-200 rounded-lg shadow-lg p-2 absolute z-10 w-[calc(100%-3rem)]">
            {knowledgeBaseSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium border-b last:border-0 border-slate-50 ${
                  activeSection === section.id
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      <main className="flex-1 md:pl-8 min-w-0">
        {currentSection ? (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 animate-fade-in">
            <div className="border-b border-slate-100 pb-6 mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide mb-3">
                {currentSection.category}
              </span>
              <h1 className="text-3xl font-bold text-slate-900">{currentSection.title}</h1>
            </div>
            
            <div className="prose max-w-none">
              {currentSection.blocks.map((block, idx) => (
                <ContentRenderer key={idx} block={block} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center text-slate-400 mt-20">Select a topic to begin learning.</div>
        )}
      </main>
    </div>
  );
};

export default KnowledgeBase;
