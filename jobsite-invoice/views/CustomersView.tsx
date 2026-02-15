
import React from 'react';
import { Customer } from '../types';
import { Phone, Mail, Search, UserPlus } from 'lucide-react';

interface CustomersViewProps {
  customers: Customer[];
}

const CustomersView: React.FC<CustomersViewProps> = ({ customers }) => {
  return (
    <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Clients</h2>
            <button className="bg-indigo-600 text-white p-2 rounded-xl">
                <UserPlus className="w-5 h-5" />
            </button>
        </div>

        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
                type="text" 
                placeholder="Search by name or address..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
        </div>

        <div className="space-y-3">
            {customers.map(customer => (
                <div key={customer.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                        <div>
                            <h4 className="font-bold text-slate-900">{customer.name}</h4>
                            <p className="text-xs text-slate-500">{customer.address}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <a href={`tel:${customer.phone}`} className="flex-1 flex items-center justify-center gap-2 bg-slate-100 py-3 rounded-xl text-slate-700 font-bold text-sm tap-target">
                            <Phone className="w-4 h-4" /> Call
                        </a>
                        <a href={`mailto:${customer.email}`} className="flex-1 flex items-center justify-center gap-2 bg-slate-100 py-3 rounded-xl text-slate-700 font-bold text-sm tap-target">
                            <Mail className="w-4 h-4" /> Email
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default CustomersView;
