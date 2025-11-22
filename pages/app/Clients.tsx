
import React, { useState, useEffect } from 'react';
import { db } from '../../services/mockDb';
import { Client } from '../../types';
import { Search, Plus, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Clients: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClient, setNewClient] = useState<Partial<Client>>({ name: '', businessName: '', city: '', status: 'lead' });

  useEffect(() => {
    setClients(db.getClients());
  }, []);

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    const client: Client = {
      id: 'c' + Date.now(),
      name: newClient.name || 'Unknown',
      businessName: newClient.businessName || 'New Business',
      city: newClient.city || 'TBD',
      email: '',
      phone: '',
      status: newClient.status as any,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    db.addClient(client);
    setClients(db.getClients());
    setIsModalOpen(false);
    setNewClient({ name: '', businessName: '', city: '', status: 'lead' });
  };

  const filteredClients = clients.filter(c => 
    c.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clients</h1>
          <p className="text-slate-500">Manage your restaurant portfolio.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={18} /> Add Client
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Search clients by name or business..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Client Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map(client => (
          <div key={client.id} className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition-shadow group relative">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                client.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {client.businessName.substring(0, 2).toUpperCase()}
              </div>
              <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                client.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 
                client.status === 'lead' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {client.status}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-1">{client.businessName}</h3>
            <p className="text-slate-500 text-sm mb-4">{client.name}</p>
            
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-6">
              <MapPin size={14} />
              {client.city}
            </div>

            <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
              <span className="text-xs text-slate-400">Joined {client.joinedDate}</span>
              <Link to="/app/projects" className="text-emerald-600 text-sm font-medium hover:underline flex items-center gap-1">
                View Projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Add Client Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Add New Client</h2>
            <form onSubmit={handleAddClient} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business Name</label>
                <input required className="w-full border p-2 rounded" value={newClient.businessName} onChange={e => setNewClient({...newClient, businessName: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Owner Name</label>
                <input required className="w-full border p-2 rounded" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input required className="w-full border p-2 rounded" value={newClient.city} onChange={e => setNewClient({...newClient, city: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select className="w-full border p-2 rounded" value={newClient.status} onChange={e => setNewClient({...newClient, status: e.target.value as any})}>
                        <option value="lead">Lead</option>
                        <option value="onboarding">Onboarding</option>
                        <option value="active">Active</option>
                    </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700">Cancel</button>
                <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700">Create Client</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;
