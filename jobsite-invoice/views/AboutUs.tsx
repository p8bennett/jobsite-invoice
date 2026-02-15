
import React from 'react';
import { 
  ChevronLeft, 
  Heart, 
  Zap, 
  Users, 
  Home, 
  Wrench,
  Coffee,
  CheckCircle2
} from 'lucide-react';

interface AboutUsProps {
  onBack: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  return (
    <div className="min-h-full bg-white selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-slate-900 transition-colors tap-target"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-indigo-600" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Our Story</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-20">
        {/* Mission Hero */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest">
            <Heart className="w-3 h-3 fill-indigo-600" />
            Mission First
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-[0.95]">
            Professional paperwork <br/>
            <span className="text-indigo-600 italic">shouldn't</span> cost you dinner.
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            "We built JobSite Invoice because solo pros shouldn't have to choose between professional paperwork and getting home in time for dinner."
          </p>
        </section>

        {/* The Why Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-slate-50 rounded-[3rem] p-8 md:p-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">The "Why"</h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
              <p>
                After years in training and service industries, I saw how much time was wasted on "jargon-heavy" tools built for giant corporations. 
              </p>
              <p>
                I wanted to build something for the person doing the work—the honey-do list experts and small repair teams who are actually on the ground.
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black">JS</div>
              <div>
                <p className="font-black text-slate-900 leading-none uppercase tracking-tighter">Founder</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">JobSite Invoice</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1504148455328-4972fbb2d5c1?q=80&w=1000&auto=format&fit=crop" 
              alt="Workspace" 
              className="rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em]">Core Values</h2>
            <p className="text-2xl font-black text-slate-900 tracking-tight">The principles that guide us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow space-y-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Simplicity over Jargon</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                No complex CRMs. No hidden menus. Just tap, snap, and send. We speak the language of the job site, not the board room.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow space-y-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Respect for the Pro</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Tools built for work-worn hands, not office desks. 44px tap targets and thumb-first navigation are our signature.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow space-y-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Family First</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Our goal is to save you 30 minutes on every job so you can spend that time where it matters most: with your family.
              </p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-slate-900 rounded-[3rem] p-12 text-center text-white space-y-8 shadow-2xl shadow-indigo-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <Coffee className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h2 className="text-3xl font-black tracking-tight">Built for the work you do.</h2>
          <p className="text-indigo-200 font-medium max-w-md mx-auto">
            Ready to spend less time on your phone and more time on the tools?
          </p>
          <button 
            onClick={onBack}
            className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-lg uppercase tracking-tight shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            Get Started Now
          </button>
        </section>

        <footer className="text-center pt-20">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">© 2026 JobSite Invoice — The Pro's Choice</p>
        </footer>
      </main>
    </div>
  );
};

export default AboutUs;
