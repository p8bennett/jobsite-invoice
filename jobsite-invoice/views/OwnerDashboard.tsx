
import React from 'react';
import { Company, Invoice, Customer, ViewType } from '../types';
import { 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  UserPlus, 
  Settings, 
  ChevronRight,
  Zap,
  DollarSign
} from 'lucide-react';

interface OwnerDashboardProps {
  company: Company;
  invoices: Invoice[];
  customers: Customer[];
  onNavigate: (view: ViewType) => void;
  onAddCustomer: () => void;
}

const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ 
  company, 
  invoices, 
  customers, 
  onNavigate,
  onAddCustomer
}) => {
  // KPI Calculations (Mocking for current month)
  const totalInvoiced = invoices
    .filter(i => i.status !== 'draft')
    .reduce((sum, i) => sum + i.total_amount, 0);

  const paidTotal = invoices
    .filter(i => i.status === 'paid')
    .reduce((sum, i) => sum + i.total_amount, 0);

  const outstandingTotal = invoices
    .filter(i => i.status === 'sent' || i.status === 'overdue')
    .reduce((sum, i) => sum + i.total_amount, 0);

  const isOverdue = invoices.some(i => i.status === 'overdue');

  const handleExportCSV = () => {
    if (company.plan === 'free') {
      alert("CSV Export is a Pro feature! Upgrade now to download your data.");
      return;
    }
    alert("Exporting current month's data to CSV...");
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Business Hub</h2>
          <p className="text-sm text-slate-500 font-medium">Tracking your $10k month goal</p>
        </div>
        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg">
          <TrendingUp className="w-5 h-5" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Invoiced</p>
              <p className="text-xl font-black text-slate-900 mt-1">${totalInvoiced.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2">
            <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Paid</p>
              <p className="text-xl font-black text-slate-900 mt-1">${paidTotal.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-3xl border flex items-center justify-between shadow-sm transition-colors ${
          isOverdue ? 'bg-rose-50 border-rose-100' : 'bg-amber-50 border-amber-100'
        }`}>
          <div className="space-y-1">
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${
              isOverdue ? 'text-rose-400' : 'text-amber-500'
            }`}>Outstanding Balance</p>
            <p className={`text-3xl font-black ${
              isOverdue ? 'text-rose-600' : 'text-amber-700'
            }`}>${outstandingTotal.toLocaleString()}</p>
          </div>
          <div className={`p-3 rounded-2xl ${
            isOverdue ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' : 'bg-amber-500 text-white shadow-lg shadow-amber-200'
          }`}>
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="space-y-3">
        <div className="flex gap-3">
          <button 
            onClick={onAddCustomer}
            className="flex-1 bg-slate-900 text-white p-5 rounded-3xl flex items-center justify-center gap-3 font-black uppercase tracking-tight text-sm active:scale-95 transition-transform shadow-xl shadow-slate-200"
          >
            <UserPlus className="w-5 h-5" />
            New Client
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center justify-center shadow-sm active:scale-95 transition-transform"
          >
            <Settings className="w-6 h-6 text-slate-400" />
          </button>
        </div>
      </section>

      {/* Recent Invoices Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Recent Invoices</h3>
          <button 
            onClick={handleExportCSV}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              company.plan === 'free' ? 'bg-slate-100 text-slate-400' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoice</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Client</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Total</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {invoices.length > 0 ? invoices.slice(0, 5).map((inv) => {
                  const customer = customers.find(c => c.id === inv.visit_id); // Simplified lookup
                  return (
                    <tr key={inv.invoice_number} className="active:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-black text-xs text-slate-400">{inv.invoice_number}</td>
                      <td className="px-6 py-4 font-bold text-sm text-slate-800">{customer?.name || 'Quick Job'}</td>
                      <td className="px-6 py-4 font-black text-sm text-slate-900 text-right">${inv.total_amount.toFixed(2)}</td>
                      <td className="px-6 py-4 text-center">
                        <StatusChip status={inv.status} />
                      </td>
                    </tr>
                  );
                }) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-300 font-medium italic">No recent invoices found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Monetization Teaser */}
      {company.plan === 'free' && (
        <div className="bg-indigo-600 rounded-3xl p-6 text-white flex items-center gap-4 shadow-xl shadow-indigo-100">
          <div className="p-3 bg-white/20 rounded-2xl">
            <Zap className="w-6 h-6 fill-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-black uppercase tracking-tight">Upgrade to Pro</h4>
            <p className="text-xs text-indigo-100 font-medium leading-relaxed">Unlock CSV Exports, Team features, and remove invoice limits.</p>
          </div>
          <ChevronRight className="w-5 h-5 text-indigo-300" />
        </div>
      )}
    </div>
  );
};

const StatusChip: React.FC<{ status: Invoice['status'] }> = ({ status }) => {
  const configs = {
    paid: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    sent: 'bg-blue-50 text-blue-600 border-blue-100',
    overdue: 'bg-rose-50 text-rose-600 border-rose-100',
    draft: 'bg-slate-50 text-slate-400 border-slate-100'
  };
  
  return (
    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md border ${configs[status]}`}>
      {status}
    </span>
  );
};

export default OwnerDashboard;
