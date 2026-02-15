import React, { useState } from 'react';
import { Company, PlanType } from '../types';
import { 
  Building2, 
  Phone, 
  Mail, 
  Link as LinkIcon, 
  DollarSign, 
  Percent, 
  Package, 
  HelpCircle, 
  Image as ImageIcon,
  Lock,
  Save,
  Zap,
  ArrowRight
} from 'lucide-react';

interface SettingsPageProps {
  company: Company;
  onUpdateCompany: (company: Company) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ company, onUpdateCompany }) => {
  const [formData, setFormData] = useState<Company>({ ...company });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      onUpdateCompany(formData);
      setIsSaving(false);
      alert('Settings saved successfully!');
    }, 800);
  };

  const updateSetting = (key: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: value
      }
    }));
  };

  return (
    <div className="p-4 space-y-8 pb-32 max-w-2xl mx-auto">
      <header className="space-y-1">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Business Profile</h2>
        <p className="text-sm text-slate-500 font-medium">Control how your business appears on invoices.</p>
      </header>

      {/* Business Profile Section */}
      <section className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 space-y-4">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Building2 className="w-3 h-3" /> Company Name
          </label>
          <input 
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Phone className="w-3 h-3" /> Phone
            </label>
            <input 
              type="tel" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Mail className="w-3 h-3" /> Email
            </label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <LinkIcon className="w-3 h-3" /> Payment Link (Stripe/Square)
          </label>
          <input 
            type="url" 
            placeholder="https://stripe.com/..."
            value={formData.payment_link_url}
            onChange={(e) => setFormData({...formData, payment_link_url: e.target.value})}
            className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
          />
        </div>
      </section>

      {/* Financial Defaults Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Financial Defaults</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Hourly Rate</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900">$</span>
              <input 
                type="number" 
                value={formData.settings.hourly_rate}
                onChange={(e) => updateSetting('hourly_rate', parseFloat(e.target.value))}
                className="w-full text-4xl font-black text-slate-900 bg-transparent border-none outline-none p-0 focus:ring-0"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-bold italic">Reference for complex estimates</p>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Callout Fee</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900">$</span>
              <input 
                type="number" 
                value={formData.settings.callout_fee_amount}
                onChange={(e) => updateSetting('callout_fee_amount', parseFloat(e.target.value))}
                className="w-full text-4xl font-black text-slate-900 bg-transparent border-none outline-none p-0 focus:ring-0"
              />
            </div>
            <p className="text-[10px] text-slate-400 font-bold italic">Standard base rate per visit</p>
          </div>
        </div>
      </section>

      {/* Supplies Tiers */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Supplies Tiers</h3>
          <HelpCircle className="w-4 h-4 text-slate-300" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { key: 'small', label: 'Small', help: 'Screws/Tape' },
            { key: 'medium', label: 'Medium', help: 'Paint/Caulk' },
            { key: 'large', label: 'Large', help: 'Lumber/Drywall' }
          ].map(tier => (
            <div key={tier.key} className="bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">{tier.label}</span>
                <div className="group relative">
                  <HelpCircle className="w-3 h-3 text-slate-300 cursor-help" />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-slate-800 text-white text-[9px] p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {tier.help}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-slate-400">$</span>
                <input 
                  type="number" 
                  value={formData.settings.supplies_tiers[tier.key as keyof typeof formData.settings.supplies_tiers]}
                  onChange={(e) => {
                    const newTiers = { ...formData.settings.supplies_tiers, [tier.key]: parseFloat(e.target.value) };
                    updateSetting('supplies_tiers', newTiers);
                  }}
                  className="w-full font-black text-slate-900 focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tax Rate */}
      <section className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-none">Tax Rate</h4>
            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Automatic Calculation</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
          <input 
            type="number" 
            value={formData.settings.tax_rate}
            onChange={(e) => updateSetting('tax_rate', parseFloat(e.target.value))}
            className="w-12 bg-transparent font-black text-xl text-slate-900 outline-none text-right"
          />
          <span className="font-black text-slate-300">%</span>
        </div>
      </section>

      {/* Monetization: Logo Upload */}
      <section className="bg-slate-50 p-8 rounded-[2rem] border border-dashed border-slate-200 relative overflow-hidden group">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm group-hover:scale-110 transition-transform">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Upload Company Logo</h4>
            <p className="text-xs text-slate-400 font-medium">PNG, JPG up to 5MB</p>
          </div>
          
          {formData.plan === 'free' && (
            <div className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100 animate-pulse">
              <Zap className="w-3 h-3 fill-white" />
              Upgrade to Pro to add logo
            </div>
          )}
        </div>
        {formData.plan === 'free' && (
          <div className="absolute inset-0 bg-slate-50/60 backdrop-blur-[1px] flex items-center justify-center">
            <Lock className="w-8 h-8 text-slate-300 opacity-20" />
          </div>
        )}
      </section>

      {/* Upgrade Call to Action if Free */}
      {formData.plan === 'free' && (
        <section className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-[2rem] p-8 text-white space-y-6 shadow-2xl shadow-indigo-200">
          <div className="space-y-2 text-center">
            <h3 className="text-2xl font-black tracking-tight">Level up your Business</h3>
            <p className="text-sm text-indigo-100 font-medium">Unlock PDF Exports, Team Management, and branded invoices.</p>
          </div>
          <button className="w-full bg-white text-indigo-600 py-5 rounded-2xl font-black text-lg uppercase tracking-tight shadow-xl shadow-indigo-800/20 active:scale-95 transition-all flex items-center justify-center gap-3">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
        </section>
      )}

      {/* Sticky Save Button */}
      <div className="fixed bottom-24 left-0 right-0 p-4 z-40 flex justify-center pointer-events-none">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="max-w-md w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-xl uppercase tracking-tighter shadow-2xl shadow-slate-300 active:scale-95 transition-all pointer-events-auto flex items-center justify-center gap-3"
        >
          {isSaving ? (
            <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save className="w-6 h-6" />
              Save Settings
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
