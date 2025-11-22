
import React, { useState } from 'react';
import { templates } from '../data/content';
import { Copy, Check, FileText } from 'lucide-react';

const Templates: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Templates & SOPs</h1>
        <p className="text-slate-600">Ready-to-use scripts and checklists to speed up your workflow.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
            <div className="p-6 border-b border-slate-100">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <FileText className="text-slate-400" size={20} />
                    <h3 className="text-lg font-bold text-slate-900">{template.title}</h3>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded font-medium">
                    {template.category}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-500">{template.description}</p>
            </div>

            <div className="flex-1 bg-slate-50 p-4 font-mono text-sm text-slate-700 whitespace-pre-wrap overflow-x-auto relative group">
                {template.content}
            </div>

            <div className="p-4 border-t border-slate-100 bg-white rounded-b-2xl flex justify-end">
              <button
                onClick={() => handleCopy(template.content, template.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  copiedId === template.id
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {copiedId === template.id ? (
                  <>
                    <Check size={16} /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy to Clipboard
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templates;
