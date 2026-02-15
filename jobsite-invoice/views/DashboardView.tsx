
import React from 'react';
import { Visit, Customer, VisitTask } from '../types';
import { ChevronRight, DollarSign, Clock, Users, Plus } from 'lucide-react';

interface DashboardViewProps {
  visits: Visit[];
  customers: Customer[];
  tasks: VisitTask[];
  onVisitSelect: (id: string) => void;
  onCreateVisit: () => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ visits, customers, onVisitSelect, onCreateVisit, tasks }) => {
  const recentVisits = visits.slice(0, 3);
  
  // Calculate simple stats
  const pendingTotal = visits
    .filter(v => v.status !== 'invoiced')
    .reduce((acc, v) => {
        const visitTasks = tasks.filter(t => t.visit_id === v.id);
        const taskTotal = visitTasks.reduce((sum, t) => sum + t.price, 0);
        return acc + taskTotal;
    }, 0);

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Overview</h2>
          <p className="text-slate-500 text-sm">Welcome back, tech.</p>
        </div>
        <button 
          onClick={onCreateVisit}
          className="bg-indigo-600 text-white p-3 rounded-full shadow-lg shadow-indigo-200 active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-emerald-50 w-10 h-10 rounded-xl flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Estimated Revenue</p>
          <p className="text-xl font-bold text-slate-900 mt-1">${pendingTotal.toFixed(2)}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-indigo-50 w-10 h-10 rounded-xl flex items-center justify-center mb-3">
            <Clock className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Active Visits</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{visits.filter(v => v.status !== 'completed' && v.status !== 'invoiced').length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <section>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Quick Actions</h3>
        <div className="space-y-2">
            <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between border border-slate-100 active:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg"><Users className="w-5 h-5 text-slate-600" /></div>
                    <span className="font-semibold text-slate-700">Add New Customer</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>
        </div>
      </section>

      {/* Recent Visits */}
      <section>
        <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recent Visits</h3>
            <button className="text-xs font-bold text-indigo-600">View All</button>
        </div>
        <div className="space-y-3">
          {recentVisits.map((visit) => {
            const customer = customers.find(c => c.id === visit.customer_id);
            return (
              <div 
                key={visit.id}
                onClick={() => onVisitSelect(visit.id)}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-10 rounded-full ${
                    visit.status === 'completed' ? 'bg-emerald-400' : 'bg-amber-400'
                  }`} />
                  <div>
                    <p className="font-bold text-slate-800">{customer?.name || 'Unknown'}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      {visit.date} • <span className="capitalize">{visit.status}</span>
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300" />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default DashboardView;
