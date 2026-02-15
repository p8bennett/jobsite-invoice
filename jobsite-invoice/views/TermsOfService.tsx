
import React from 'react';
import { ChevronLeft, ShieldAlert, Gavel, Scale, CreditCard, UserCheck } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onBack }) => {
  const lastUpdated = "June 1, 2026";

  return (
    <div className="min-h-full bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-slate-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Legal Document</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12 md:py-20 space-y-12">
        {/* Title Section */}
        <section className="space-y-4">
          <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
            <Scale className="w-6 h-6" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">Terms of Service</h1>
          <p className="text-slate-400 font-medium">Last updated: {lastUpdated}</p>
        </section>

        {/* Introduction */}
        <p className="text-lg text-slate-600 font-medium leading-relaxed font-serif italic border-l-4 border-indigo-100 pl-6">
          Please read these Terms of Service carefully before using JobSite Invoice. By using our application, you agree to be bound by these terms.
        </p>

        {/* Terms Sections */}
        <div className="space-y-16">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Gavel className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Nature of Service</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              JobSite Invoice is a software-as-a-service (SaaS) tool intended exclusively for administrative purposes, including task organization and invoice generation. <strong>JobSite Invoice does not provide handyman, construction, or maintenance services.</strong> We are not a party to any work contracts or service agreements established between users of this app and their respective customers.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Liability Limitation</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              To the maximum extent permitted by law, JobSite Invoice and its operators shall not be held responsible for the quality, safety, timeliness, or legality of any repairs or physical labor performed by users of the application. Users assume all risk associated with their professional services. Our liability is strictly limited to the technical availability of the software tool itself.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Payment Processing</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              Payment facilitation within the app is provided through third-party integration links (e.g., Stripe, Square). JobSite Invoice does not process payments directly and is not responsible for transaction failures, merchant account disputes, frozen funds, or any financial discrepancies occurring on third-party platforms.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Account Responsibility</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              Users are solely responsible for ensuring the accuracy of all data entered into the system. This includes, but is not limited to, the accuracy of tax calculations, line item totals, and customer information. It is your responsibility to review every invoice for correctness before sending it to a customer.
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="pt-20 border-t border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
            Questions about our terms?
          </p>
          <a href="mailto:legal@jobsiteinvoice.com" className="text-indigo-600 font-bold hover:underline">
            legal@jobsiteinvoice.com
          </a>
        </div>
      </main>
    </div>
  );
};

export default TermsOfService;
