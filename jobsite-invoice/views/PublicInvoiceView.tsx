import React, { useMemo } from 'react';
import { Visit, Customer, VisitTask, Company, Invoice } from '../types';
import { ChevronLeft, Share, Download, ShieldCheck, ExternalLink, Printer, Percent } from 'lucide-react';
import InvoiceActionButtons from './InvoiceActionButtons';

interface PublicInvoiceViewProps {
  visit: Visit;
  customer: Customer;
  tasks: VisitTask[];
  company: Company;
  invoice?: Invoice;
  onBack: () => void;
  onStatusUpdate?: (status: Invoice['status']) => void;
}

const PublicInvoiceView: React.FC<PublicInvoiceViewProps> = ({ 
  visit, 
  customer, 
  tasks, 
  company, 
  invoice,
  onBack,
  onStatusUpdate
}) => {
  const calloutFeeValue = company.settings.callout_fee_amount;
  const supplyPrices = company.settings.supplies_tiers;
  
  const calloutFee = visit.include_callout_fee ? calloutFeeValue : 0;
  const suppliesFee = supplyPrices[visit.supplies_tier as keyof typeof supplyPrices] || 0;

  const groupedTasks = useMemo(() => {
    return tasks.reduce((acc, task) => {
      const roomKey = task.room?.trim() || 'General Repairs';
      if (!acc[roomKey]) acc[roomKey] = [];
      acc[roomKey].push(task);
      return acc;
    }, {} as Record<string, VisitTask[]>);
  }, [tasks]);

  const subtotal = tasks.reduce((sum, t) => sum + t.price, 0);
  const totalBeforeTax = subtotal + calloutFee + suppliesFee;
  const taxAmount = totalBeforeTax * (company.settings.tax_rate / 100);
  const total = totalBeforeTax + taxAmount;

  const invoiceNumber = invoice?.invoice_number || `INV-${visit.id.slice(-6).toUpperCase()}`;

  return (
    <div className="min-h-full bg-slate-50 font-serif overflow-y-auto pb-64">
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-50 sm:px-8 print:hidden">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 font-sans font-bold text-sm tap-target">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 tap-target"><Printer className="w-5 h-5" /></button>
            <button className="p-2 text-slate-400 tap-target"><Share className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10 sm:px-12 sm:py-16 bg-white shadow-2xl shadow-slate-200/50 my-0 sm:my-8 sm:rounded-3xl print:shadow-none print:my-0">
        
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-8 border-b border-slate-100 pb-12">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg">
                {company.name.charAt(0)}
            </div>
            <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight font-sans">{company.name}</h1>
                <p className="text-sm text-slate-400 font-sans font-medium uppercase tracking-widest">Premium Service Invoice</p>
            </div>
          </div>
          <div className="text-left sm:text-right space-y-1">
            <h2 className="text-4xl font-light text-slate-300 italic">Invoice</h2>
            <p className="font-sans font-bold text-slate-900">{invoiceNumber}</p>
            <p className="font-sans text-xs text-slate-400 uppercase tracking-widest font-bold">{visit.date}</p>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 py-12 border-b border-slate-100">
            <div className="space-y-3">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] font-sans">Billed To</p>
                <div>
                    <p className="text-lg font-bold text-slate-900 font-sans">{customer.name}</p>
                    <p className="text-sm text-slate-500 leading-relaxed italic">{customer.address}</p>
                    <p className="text-sm text-slate-400 font-sans mt-1">{customer.email}</p>
                </div>
            </div>
            <div className="space-y-3">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] font-sans">Project Status</p>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm ${
                  invoice?.status === 'paid' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                  : 'bg-amber-50 text-amber-700 border-amber-100'
                }`}>
                    {invoice?.status === 'paid' ? <ShieldCheck className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                    <span className="text-xs font-black font-sans uppercase tracking-tight">
                      {invoice?.status === 'paid' ? 'Payment Received' : 'Work Certified Complete'}
                    </span>
                </div>
            </div>
        </div>

        <div className="py-12 space-y-12">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] font-sans text-center mb-8">Detailed Service Summary</h3>
            
            {Object.entries(groupedTasks).map(([room, roomTasks]) => (
                <div key={room} className="space-y-6">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-black text-slate-900 font-sans uppercase tracking-widest bg-slate-50 px-3 py-1 rounded border border-slate-100">{room}</span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>
                    <div className="space-y-4">
                        {roomTasks.map(task => (
                            <div key={task.id} className="flex justify-between items-baseline gap-4 group">
                                <div className="space-y-1">
                                    <p className="text-slate-800 font-medium leading-tight">{task.description}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">{task.task_type || 'Repair'}</p>
                                </div>
                                <div className="flex-1 border-b border-dotted border-slate-100 mb-1"></div>
                                <p className="font-bold text-slate-900 font-sans text-right min-w-[80px]">${task.price.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="space-y-6 pt-6">
                <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-slate-900 font-sans uppercase tracking-widest bg-slate-50 px-3 py-1 rounded border border-slate-100">Project Overhead</span>
                    <div className="flex-1 h-px bg-slate-100" />
                </div>
                <div className="space-y-4">
                    {visit.include_callout_fee && (
                        <div className="flex justify-between items-baseline gap-4">
                            <div>
                                <p className="text-slate-800 font-medium leading-tight">Professional Service Call</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">Travel & Tools</p>
                            </div>
                            <div className="flex-1 border-b border-dotted border-slate-100 mb-1"></div>
                            <p className="font-bold text-slate-900 font-sans text-right min-w-[80px]">${calloutFee.toFixed(2)}</p>
                        </div>
                    )}
                    {visit.supplies_tier !== 'none' && (
                        <div className="flex justify-between items-baseline gap-4">
                            <div>
                                <p className="text-slate-800 font-medium leading-tight">Shop Materials & Hardware</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">{visit.supplies_tier} Tier Inventory</p>
                            </div>
                            <div className="flex-1 border-b border-dotted border-slate-100 mb-1"></div>
                            <p className="font-bold text-slate-900 font-sans text-right min-w-[80px]">${suppliesFee.toFixed(2)}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 space-y-3">
            <div className="flex justify-between items-center text-slate-500 font-sans font-medium">
                <span className="text-xs uppercase tracking-widest">Subtotal</span>
                <span>${totalBeforeTax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-500 font-sans font-medium">
                <span className="text-xs uppercase tracking-widest flex items-center gap-1">Tax ({company.settings.tax_rate}%)</span>
                <span>${taxAmount.toFixed(2)}</span>
            </div>
        </div>

        <div className="mt-12 pt-12 border-t-4 border-slate-900 flex flex-col items-end gap-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-sans">Total Balance Due</p>
            <p className="text-6xl font-black text-slate-900 tracking-tighter font-sans">${total.toFixed(2)}</p>
            <p className="text-xs text-slate-400 font-medium italic mt-2">Thank you for trusting us with your home.</p>
        </div>

        <div className="mt-16 print:hidden">
            {invoice?.status === 'paid' ? (
              <div className="bg-emerald-50 border-2 border-emerald-100 p-8 rounded-3xl text-center">
                  <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <p className="font-black text-emerald-800 font-sans text-xl">Payment Received</p>
                  <p className="text-sm text-emerald-600 mt-1 italic uppercase tracking-widest font-bold">Thank You!</p>
              </div>
            ) : company.payment_link_url ? (
                <a 
                    href={company.payment_link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full bg-slate-900 text-white flex items-center justify-center gap-4 py-6 rounded-3xl font-black text-xl font-sans shadow-xl shadow-slate-200 transition-all active:scale-95"
                >
                    Pay Online Securely
                    <ExternalLink className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
            ) : (
                <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl text-center">
                    <p className="font-bold text-slate-800 font-sans">Payment via Check or Cash</p>
                    <p className="text-sm text-slate-400 mt-1 italic">Please reference invoice {invoiceNumber}</p>
                </div>
            )}
        </div>
      </div>
      
      {invoice && onStatusUpdate && (
        <InvoiceActionButtons 
          invoice={invoice} 
          customer={customer} 
          company={company} 
          onStatusUpdate={onStatusUpdate} 
        />
      )}

      <div className="max-w-2xl mx-auto px-6 py-8 text-center print:hidden opacity-50 grayscale hover:grayscale-0 transition-all">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] font-sans">Powered by JobSite – The organized pro's choice</p>
      </div>
    </div>
  );
};

export default PublicInvoiceView;
