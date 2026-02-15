
import React from 'react';
import { 
  Wrench, 
  CheckCircle2, 
  XCircle, 
  Smartphone, 
  Package, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  Zap,
  Clock,
  Layout
} from 'lucide-react';
import { ViewType } from '../types';

interface LandingPageProps {
  onStart: () => void;
  onNavigate?: (view: ViewType) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, onNavigate }) => {
  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-y-auto h-full">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tight uppercase">JobSite</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate?.('about')}
            className="hidden md:block text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            Our Story
          </button>
          <button 
            onClick={onStart}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="px-6 pt-12 pb-24 max-w-7xl mx-auto text-center md:text-left md:flex md:items-center md:gap-12">
        <div className="md:flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest">
            <Zap className="w-3 h-3 fill-indigo-600" />
            Built for Solo Pros
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter text-slate-900">
            The Invoice App for Handymen Who <span className="text-indigo-600 italic">Hate</span> Paperwork.
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xl mx-auto md:mx-0">
            Send room-grouped invoices in 30 seconds from your phone. No complex CRM, no monthly headaches. Just get paid faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={onStart}
              className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col justify-center items-center md:items-start text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>No Credit Card Required</span>
              <div className="flex items-center gap-1 mt-1 text-emerald-500">
                <ShieldCheck className="w-3 h-3" />
                <span>Certified Secure</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hidden lg:block md:flex-1 relative">
            <div className="absolute -inset-4 bg-indigo-100/50 rounded-[3rem] blur-3xl"></div>
            <div className="relative bg-slate-900 rounded-[3rem] p-8 shadow-2xl border-8 border-slate-800">
                <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-700 pb-4">
                        <span className="text-indigo-400 font-black text-xs uppercase tracking-widest">Live Invoice Preview</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                        </div>
                    </div>
                    <div className="space-y-4 pt-4">
                        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Kitchen</span>
                            <div className="flex justify-between mt-2">
                                <span className="text-white font-bold">Fix Leaky Faucet</span>
                                <span className="text-white font-black">$120.00</span>
                            </div>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Master Bath</span>
                            <div className="flex justify-between mt-2">
                                <span className="text-white font-bold">Re-caulk Tub</span>
                                <span className="text-white font-black">$85.00</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-8 border-t border-slate-700">
                            <span className="text-slate-400 font-black uppercase tracking-widest text-xs">Total Due</span>
                            <span className="text-3xl font-black text-white">$205.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* Features Grid */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em]">The JobSite Way</h2>
            <p className="text-4xl font-black text-slate-900 tracking-tight">Everything you need to look like a pro while staying in the field.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Layout className="w-8 h-8" />}
              title="Room-Based Grouping"
              description="Keep line items organized by room. It looks better to the client and helps you track every single small fix."
            />
            <FeatureCard 
              icon={<Package className="w-8 h-8" />}
              title="Supplies Tiers"
              description="Stop wasting time looking for receipts. Charge flat-rate supply tiers (S, M, L) in a single tap."
            />
            <FeatureCard 
              icon={<MessageSquare className="w-8 h-8" />}
              title="One-Tap Sending"
              description="Send beautiful, mobile-optimized invoices via SMS or WhatsApp instantly after finishing the work."
            />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
            <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Zap key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
            </div>
            <blockquote className="text-3xl font-black text-slate-900 leading-tight tracking-tight">
                "I used to spend my Sunday evenings wrestling with Excel. Now I'm usually paid before I even pull my truck out of the customer's driveway."
            </blockquote>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-black">JW</div>
                <div>
                    <p className="font-black text-slate-900 leading-none">Jim Wilson</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Owner, Wilson's Repairs</p>
                </div>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-600 rounded-[2rem] p-8 text-white space-y-2">
                <p className="text-4xl font-black">30m</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Saved per job</p>
            </div>
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-2">
                <p className="text-4xl font-black">2x</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Faster payments</p>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-4 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                    <Wrench className="w-6 h-6 text-indigo-600" />
                    <span className="text-xl font-black tracking-tight uppercase">JobSite</span>
                </div>
                <p className="text-slate-400 text-sm font-medium">Built for the work-worn hands that build the world.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
                <FooterLink onClick={() => onNavigate?.('about')}>About Us</FooterLink>
                <FooterLink onClick={() => onNavigate?.('terms')}>Terms</FooterLink>
                <FooterLink onClick={() => alert('Contact: support@jobsite.com')}>Support</FooterLink>
                <FooterLink onClick={() => onStart()}>Sign In</FooterLink>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-50 text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">© 2026 JobSite Invoice — All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow space-y-6">
    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
      {icon}
    </div>
    <div className="space-y-2">
      <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
      <p className="text-slate-500 font-medium leading-relaxed">{description}</p>
    </div>
  </div>
);

const FooterLink: React.FC<{ children: React.ReactNode, onClick: () => void }> = ({ children, onClick }) => (
  <button 
    onClick={onClick}
    className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors"
  >
    {children}
  </button>
);

export default LandingPage;
