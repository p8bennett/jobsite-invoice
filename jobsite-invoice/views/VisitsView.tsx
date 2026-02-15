
import React, { useState } from 'react';
import { Visit, Customer } from '../types';
import { Search, Filter, Calendar as CalendarIcon, MapPin, ChevronRight } from 'lucide-react';

interface VisitsViewProps {
  visits: Visit[];
  customers: Customer[];
  onVisitSelect: (id: string) => void;
}

const VisitsView: React.FC<VisitsViewProps> = ({ visits, customers, onVisitSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVisits = visits.filter(v => {
    const customer = customers.find(c => c.id === v.customer_id);
    return customer?.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           customer?.address.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Visits</h2>
      
      {/* Search & Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
                type="text" 
                placeholder="Search visits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
            />
        </div>
        <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600">
            <Filter className="w-6 h-6" />
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredVisits.length > 0 ? filteredVisits.map((visit) => {
          // Fix: Use 'visit' instead of 'v'
          const customer = customers.find(c => c.id === visit.customer_id);
          return (
            <div 
              key={visit.id}
              onClick={() => onVisitSelect(visit.id)}
              className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-900">{customer?.name}</h4>
                <StatusBadge status={visit.status} />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center text-sm text-slate-500 gap-2">
                    <CalendarIcon className="w-4 h-4 text-slate-400" />
                    {visit.date}
                </div>
                <div className="flex items-center text-sm text-slate-500 gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {customer?.address}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-indigo-600 uppercase tracking-wider">
                View Visit Details
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          );
        }) : (
            <div className="py-12 text-center text-slate-400">
                <CalendarIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>No visits found</p>
            </div>
        )}
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: Visit['status'] }> = ({ status }) => {
    const colors = {
        draft: 'bg-slate-100 text-slate-600',
        scheduled: 'bg-blue-50 text-blue-600',
        in_progress: 'bg-indigo-50 text-indigo-600',
        completed: 'bg-emerald-50 text-emerald-600',
        invoiced: 'bg-purple-50 text-purple-600',
    };
    return (
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${colors[status]}`}>
            {status.replace('_', ' ')}
        </span>
    );
};

export default VisitsView;
