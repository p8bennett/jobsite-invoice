
import React from 'react';
import { Company, PlanType } from '../types';
import { CreditCard, Shield, ExternalLink, Cog, ChevronRight, Zap } from 'lucide-react';

interface SettingsViewProps {
  company: Company;
  onUpdateCompany: (company: Company) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ company, onUpdateCompany }) => {
  const updateSettings = (key: string, value: any) => {
    onUpdateCompany({
        ...company,
        settings: {
            ...company.settings,
            [key]: value
        }
    });
  };

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Settings</h2>

      {/* Profile Section */}
      <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl">
            {company.name.charAt(0)}
        </div>
        <div>
            <h3 className="font-bold text-lg text-slate-900">{company.name}</h3>
            <p className="text-sm text-slate-500 capitalize">{company.plan} Subscription</p>
        </div>
      </section>

      {/* Upgrade Banner */}
      {company.plan === 'free' && (
        <section className="bg-indigo-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200">
            <div className="flex items-start gap-3">
                <div className="bg-white/20 p-2 rounded-xl"><Zap className="w-5 h-5" /></div>
                <div>
                    <h4 className="font-bold">Upgrade to Pro</h4>
                    <p className="text-xs text-indigo-100 mt-1">Unlimited invoices, custom branding, and CSV exports.</p>
                </div>
            </div>
            <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl mt-4 active:scale-[0.98] transition-transform">
                Start 14-Day Free Trial
            </button>
        </section>
      )}

      {/* Business Controls */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Pricing Defaults</h3>
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
            <div className="p-4 flex items-center justify-between">
                <div>
                    <p className="font-semibold text-slate-700">Callout Fee</p>
                    <p className="text-xs text-slate-400">Flat rate added to every visit</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-bold">$</span>
                    <input 
                        type="number" 
                        value={company.settings.callout_fee_amount}
                        onChange={(e) => updateSettings('callout_fee_amount', parseInt(e.target.value))}
                        className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-lg text-right font-bold focus:ring-1 focus:ring-indigo-600 outline-none"
                    />
                </div>
            </div>
            <div className="p-4 flex flex-col gap-3">
                <div>
                    <p className="font-semibold text-slate-700">Supplies Tier Pricing</p>
                    <p className="text-xs text-slate-400">Fixed tiers for quick materials billing</p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {Object.entries(company.settings.supplies_tiers).map(([tier, price]) => (
                        <div key={tier} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center">
                            <span className="text-[10px] uppercase font-bold text-slate-400">{tier}</span>
                            <div className="flex items-center gap-1 mt-1">
                                <span className="text-xs text-slate-400">$</span>
                                <input 
                                    type="number" 
                                    value={price}
                                    onChange={(e) => {
                                        const newTiers = {...company.settings.supplies_tiers, [tier]: parseInt(e.target.value)};
                                        updateSettings('supplies_tiers', newTiers);
                                    }}
                                    className="w-full bg-transparent font-bold text-slate-700 text-center focus:outline-none"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Billing & Integrations */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Integrations</h3>
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <button className="w-full p-4 flex items-center justify-between active:bg-slate-50 transition-colors text-left">
                <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-slate-400" />
                    <div>
                        <p className="font-semibold text-slate-700">Payment Link</p>
                        <p className="text-xs text-slate-400 truncate max-w-[200px]">{company.payment_link_url || 'Not set'}</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>
        </div>
      </section>

      <button className="w-full py-4 text-rose-600 font-bold bg-white rounded-2xl border border-rose-50 shadow-sm active:scale-95 transition-transform">
        Log Out
      </button>

      <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-widest">JobSite Invoice v1.0.4</p>
    </div>
  );
};

export default SettingsView;
