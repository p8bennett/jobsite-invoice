
import React, { useState } from 'react';
import { Wrench, ArrowRight, DollarSign, Building2, Phone } from 'lucide-react';
import { Company } from '../types';

interface OnboardingFormProps {
  onComplete: (companyData: Partial<Company>) => void;
}

const OnboardingForm: React.FC<OnboardingFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [hourlyRate, setHourlyRate] = useState('75');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate the "Magic" Logic: 
    // In a real app, this would be a Supabase RPC or multi-table insert
    const companyData: Partial<Company> = {
      name: businessName,
      phone: phone,
      plan: 'free',
      settings: {
        hourly_rate: parseFloat(hourlyRate),
        callout_fee_amount: 50, // SaaS Secret Sauce Default
        tax_rate: 0,
        supplies_tiers: {
          small: 15, // Recommended defaults
          medium: 40,
          large: 100
        }
      }
    };

    // Simulate network delay
    setTimeout(() => {
      onComplete(companyData);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 p-8 space-y-8 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500" 
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-100 mb-4">
            <Wrench className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Setup your Business</h2>
          <p className="text-slate-500 font-medium">Let's get the essentials ready so you can get paid.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-4 animate-in slide-in-from-right-8 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Building2 className="w-3 h-3" /> Business Name
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Hammer & Nails Co."
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Phone className="w-3 h-3" /> Business Phone
                </label>
                <input 
                  type="tel" 
                  required
                  placeholder="555-012-3456"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <button 
                type="button"
                onClick={() => businessName && phone && setStep(2)}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-tight flex items-center justify-center gap-3 active:scale-95 transition-all"
              >
                Next Step
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in slide-in-from-right-8 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <DollarSign className="w-3 h-3" /> Default Hourly Rate
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400 text-xl">$</span>
                  <input 
                    type="number" 
                    required
                    className="w-full p-4 pl-10 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-black text-2xl text-slate-900"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-bold italic text-center">We'll pre-fill your callout and supplies fees for you.</p>
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-tight flex items-center justify-center gap-3 shadow-2xl shadow-indigo-100 active:scale-95 transition-all"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Finish Setup
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="w-full text-slate-400 text-xs font-bold uppercase tracking-widest"
              >
                Go Back
              </button>
            </div>
          )}
        </form>
      </div>
      
      <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Step 1 of the Pro Journey</p>
    </div>
  );
};

export default OnboardingForm;
