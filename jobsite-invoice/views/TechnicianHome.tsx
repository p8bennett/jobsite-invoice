import React from 'react';
import { Visit, Customer } from '../types';
import { 
  MapPin, 
  Navigation, 
  ChevronRight, 
  ClipboardCheck, 
  Clock, 
  Calendar,
  LogOut,
  User
} from 'lucide-react';

interface TechnicianHomeProps {
  visits: Visit[];
  customers: Customer[];
  onVisitSelect: (id: string) => void;
  onLogout: () => void;
  technicianName?: string;
}

const TechnicianHome: React.FC<TechnicianHomeProps> = ({ 
  visits, 
  customers, 
  onVisitSelect, 
  onLogout,
  technicianName = "Alex"
}) => {
  // Filter for today's visits (in this mock, we'll just show all active visits)
  const today = new Date().toISOString().split('T')[0];
  const todaysVisits = visits.filter(v => v.status !== 'invoiced' && v.status !== 'completed');

  const handleStartNavigation = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="min-h-full bg-slate-50 pb-32">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-6 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Today's Schedule</h1>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <User className="w-3 h-3" /> Tech: {technicianName}
            </p>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {todaysVisits.length > 0 ? (
          todaysVisits.map((visit) => {
            const customer = customers.find(c => c.id === visit.customer_id);
            if (!customer) return null;

            return (
              <div 
                key={visit.id} 
                className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden group"
              >
                <div className="p-6 space-y-6">
                  {/* Status & Date */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-indigo-600" />
                        <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{visit.date}</span>
                    </div>
                    <StatusBadge status={visit.status} />
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{customer.name}</h3>
                    <div className="flex items-start gap-2 text-slate-500">
                      <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                      <p className="font-medium text-lg leading-tight">{customer.address}</p>
                    </div>
                  </div>

                  {/* Scope Notes */}
                  {visit.notes && (
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <ClipboardCheck className="w-3 h-3" /> Scope Notes
                      </p>
                      <p className="text-slate-700 font-bold leading-relaxed">{visit.notes}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3 pt-2">
                    <button 
                      onClick={() => handleStartNavigation(customer.address)}
                      className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-tight flex items-center justify-center gap-3 shadow-xl shadow-slate-300 active:scale-95 transition-all"
                    >
                      <Navigation className="w-6 h-6 fill-white" />
                      Start Navigation
                    </button>

                    <button 
                      onClick={() => onVisitSelect(visit.id)}
                      className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-tight flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 active:scale-95 transition-all"
                    >
                      <ClipboardCheck className="w-6 h-6" />
                      Open Visit Ticket
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-24 text-center space-y-4 opacity-50">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto">
              <Clock className="w-10 h-10 text-slate-400" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-black text-slate-900">Clear Schedule</h4>
              <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">No visits assigned for today</p>
            </div>
          </div>
        )}
      </main>

      {/* Technician Support Banner */}
      <div className="px-6">
        <div className="bg-indigo-50 border-2 border-dashed border-indigo-100 p-6 rounded-[2rem] text-center">
          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-1">Issue on site?</p>
          <p className="text-sm font-bold text-indigo-700">Tap to call the office dispatcher</p>
        </div>
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: Visit['status'] }> = ({ status }) => {
  const configs = {
    scheduled: 'bg-amber-100 text-amber-700 border-amber-200',
    in_progress: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    draft: 'bg-slate-100 text-slate-400 border-slate-200',
    completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    invoiced: 'bg-purple-100 text-purple-700 border-purple-200'
  };

  return (
    <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${configs[status] || configs.draft}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export default TechnicianHome;
