
import React, { useState } from 'react';
import { Invoice, Customer, Company } from '../types';
import { 
  Copy, 
  Check, 
  Share2, 
  MessageSquare, 
  CreditCard, 
  CheckCircle2,
  ExternalLink 
} from 'lucide-react';

interface InvoiceActionButtonsProps {
  invoice: Invoice;
  customer: Customer;
  company: Company;
  onStatusUpdate: (status: Invoice['status']) => void;
}

const InvoiceActionButtons: React.FC<InvoiceActionButtonsProps> = ({ 
  invoice, 
  customer, 
  company, 
  onStatusUpdate 
}) => {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Simulate a public URL for the invoice
  const publicUrl = `${window.location.origin}/invoice/${invoice.id}`;
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setShowToast(true);
      setTimeout(() => {
        setCopied(false);
        setShowToast(false);
      }, 3000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const handleWhatsAppShare = () => {
    const message = encodeURIComponent(`Hi ${customer.name}, here is the invoice for today's visit: ${publicUrl}. Thank you!`);
    window.open(`https://wa.me/${customer.phone.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  const handleSmsShare = () => {
    const message = encodeURIComponent(`Hi ${customer.name}, here is the invoice for today's visit: ${publicUrl}. Thank you!`);
    window.location.href = `sms:${customer.phone}?body=${message}`;
  };

  return (
    <>
      {/* Success Toast Notification */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-10 duration-300">
          <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-800">
            <div className="bg-emerald-500 p-1 rounded-full">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm">Link copied to clipboard!</span>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 pb-8 z-[60] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] print:hidden">
        <div className="max-w-2xl mx-auto space-y-4">
          
          {/* Main Action Group */}
          <div className="flex gap-3">
            {/* Copy Link Button */}
            <button 
              onClick={handleCopyLink}
              className={`flex-1 flex flex-col items-center justify-center py-3 rounded-2xl border-2 transition-all tap-target ${
                copied ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-slate-50 border-slate-100 text-slate-600'
              }`}
            >
              {copied ? <Check className="w-5 h-5 mb-1" /> : <Copy className="w-5 h-5 mb-1" />}
              <span className="text-[10px] font-black uppercase tracking-widest">{copied ? 'Copied' : 'Copy Link'}</span>
            </button>

            {/* WhatsApp Button */}
            <button 
              onClick={handleWhatsAppShare}
              className="flex-1 flex flex-col items-center justify-center py-3 rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-100 transition-all active:scale-95 tap-target"
            >
              <MessageSquare className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-black uppercase tracking-widest">WhatsApp</span>
            </button>

            {/* SMS Button */}
            <button 
              onClick={handleSmsShare}
              className="flex-1 flex flex-col items-center justify-center py-3 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100 transition-all active:scale-95 tap-target"
            >
              <Share2 className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-black uppercase tracking-widest">Send SMS</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Mark as Paid Toggle */}
            <button 
              onClick={() => onStatusUpdate(invoice.status === 'paid' ? 'sent' : 'paid')}
              className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all tap-target ${
                invoice.status === 'paid' 
                ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-200' 
                : 'bg-white text-slate-400 border-2 border-slate-100'
              }`}
            >
              <CheckCircle2 className={`w-5 h-5 ${invoice.status === 'paid' ? 'text-emerald-600' : 'text-slate-200'}`} />
              {invoice.status === 'paid' ? 'Paid' : 'Mark Paid'}
            </button>

            {/* Pay Online Redirect (External Test) */}
            {company.payment_link_url && (
              <a 
                href={company.payment_link_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-200 active:scale-95 transition-all tap-target"
              >
                <CreditCard className="w-5 h-5" />
                Pay Link
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default InvoiceActionButtons;
