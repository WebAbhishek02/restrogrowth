
import React from 'react';
import { sqlSchema } from '../../data/sqlSchema';
import { Database, Copy, Terminal } from 'lucide-react';

const AdminSetup: React.FC = () => {
  const handleCopy = () => {
    navigator.clipboard.writeText(sqlSchema);
    alert("SQL Schema copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <Database size={24} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Database & Setup</h1>
        </div>
        <p className="text-slate-600">
            Currently running in <strong className="text-emerald-600">Demo Mode</strong> (Browser Storage). 
            To go production, follow the steps below.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-700">
                <Terminal size={16} /> backend_schema.sql
            </div>
            <button 
                onClick={handleCopy}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
                <Copy size={14} /> COPY SQL
            </button>
        </div>
        <pre className="p-6 bg-slate-900 text-slate-300 font-mono text-xs overflow-x-auto leading-relaxed">
            {sqlSchema}
        </pre>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-lg mb-4">Deployment Plan</h3>
            <ol className="list-decimal list-inside space-y-3 text-sm text-slate-600">
                <li>Provision a <strong>Supabase</strong> project (Free Tier).</li>
                <li>Go to the <strong>SQL Editor</strong> in Supabase dashboard.</li>
                <li>Paste the schema above and run it to create tables.</li>
                <li>Enable <strong>Row Level Security (RLS)</strong> policies.</li>
                <li>Connect this frontend using <code>@supabase/supabase-js</code>.</li>
            </ol>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-lg mb-4">API Integration</h3>
            <ul className="space-y-3 text-sm text-slate-600">
                <li><strong>Auth:</strong> Use Supabase Auth (Email/Password).</li>
                <li><strong>Storage:</strong> Create an S3 bucket named <code>project-files</code> for image uploads.</li>
                <li><strong>Functions:</strong> Use Edge Functions for the PDF generation and Weekly Email Digest.</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminSetup;
