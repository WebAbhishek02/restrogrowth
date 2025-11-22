import React from 'react';
import { ContentBlock } from '../types';
import { CheckCircle, Info, ChevronRight } from 'lucide-react';

const ContentRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'heading':
      return (
        <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4 flex items-center">
          <div className="w-2 h-6 bg-emerald-500 rounded-full mr-3"></div>
          {block.content}
        </h3>
      );
    case 'paragraph':
      return <p className="text-slate-600 leading-relaxed mb-4">{block.content}</p>;
    case 'highlight':
      return (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-6 rounded-r-lg">
          <div className="flex items-start gap-3">
            <Info className="text-emerald-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-emerald-900 font-medium text-sm">{block.content}</p>
          </div>
        </div>
      );
    case 'list':
      return (
        <ul className="space-y-2 mb-6">
          {block.items?.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-slate-700">
              <ChevronRight className="text-emerald-500 flex-shrink-0 mt-1" size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'checklist':
      return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Checklist</h4>
          <div className="space-y-3">
            {block.items?.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle className="text-slate-300 flex-shrink-0 mt-0.5" size={18} />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'table':
      return (
        <div className="overflow-x-auto mb-6 border rounded-lg border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-700 font-semibold uppercase">
              <tr>
                {block.headers?.map((h, i) => (
                  <th key={i} className="px-4 py-3 border-b">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows?.map((row, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-slate-50">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-slate-600">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
};

export default ContentRenderer;
