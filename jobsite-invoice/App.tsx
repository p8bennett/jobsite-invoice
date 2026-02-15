
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  Plus, 
  ChevronRight,
  ClipboardList,
  Wrench,
  Receipt,
  LogOut
} from 'lucide-react';
import { ViewType, Visit, Customer, Company, VisitTask, Invoice, UserRole } from './types';
import DashboardView from './views/DashboardView';
import VisitsView from './views/VisitsView';
import VisitForm from './views/VisitForm'; 
import CustomersView from './views/CustomersView';
import SettingsPage from './views/SettingsPage';
import PublicInvoiceView from './views/PublicInvoiceView';
import OwnerDashboard from './views/OwnerDashboard';
import LandingPage from './views/LandingPage';
import OnboardingForm from './views/OnboardingForm';
import TermsOfService from './views/TermsOfService';
import TechnicianHome from './views/TechnicianHome';
import AboutUs from './views/AboutUs';

// --- Mock Initial Data ---
const MOCK_COMPANY: Company = {
  id: 'c1',
  name: 'QuickFix Handyman',
  email: 'pro@quickfix.com',
  phone: '555-456-7890',
  plan: 'free',
  payment_link_url: 'https://stripe.com/pay/quickfix',
  settings: {
    hourly_rate: 75,
    callout_fee_amount: 50,
    tax_rate: 8.0,
    supplies_tiers: {
      small: 15,
      medium: 40,
      large: 100
    }
  }
};

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'cust1', name: 'John Smith', email: 'john@example.com', phone: '555-0123', address: '123 Maple St' },
  { id: 'cust2', name: 'Sarah Wilson', email: 'sarah@example.com', phone: '555-0124', address: '456 Oak Ave' },
];

const MOCK_INVOICES: Invoice[] = [
  { id: 'i1', visit_id: 'v1', invoice_number: 'INV-A001', total_amount: 320, status: 'paid', created_at: '2023-11-01' },
  { id: 'i2', visit_id: 'v2', invoice_number: 'INV-A002', total_amount: 150, status: 'sent', created_at: '2023-11-05' },
];

const MOCK_VISITS: Visit[] = [
  { id: 'v1', customer_id: 'cust1', date: '2023-11-20', status: 'in_progress', include_callout_fee: true, supplies_tier: 'small', notes: 'Patch drywall in bedroom and hang spice rack in kitchen.' },
  { id: 'v2', customer_id: 'cust2', date: '2023-11-21', status: 'scheduled', include_callout_fee: true, supplies_tier: 'none', notes: 'Leaky faucet in upstairs master bath.' },
];

const MOCK_TASKS: VisitTask[] = [
  { id: 't1', visit_id: 'v1', room: 'Kitchen', task_type: 'Fix', description: 'Fix leaky faucet', price: 120, is_completed: true },
  { id: 't2', visit_id: 'v1', room: 'Kitchen', task_type: 'Install', description: 'Install garbage disposal', price: 200, is_completed: true },
  { id: 't3', visit_id: 'v1', room: 'Bathroom', task_type: 'Patch', description: 'Replace tile grout', price: 75, is_completed: true },
  { id: 't4', visit_id: 'v2', room: 'Living Room', task_type: 'Install', description: 'Mount TV', price: 150, is_completed: false },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('landing'); 
  const [userRole, setUserRole] = useState<UserRole>('owner'); // Default to owner for demo
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null);
  const [visits, setVisits] = useState<Visit[]>(MOCK_VISITS);
  const [tasks, setTasks] = useState<VisitTask[]>(MOCK_TASKS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [customers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [company, setCompany] = useState<Company>(MOCK_COMPANY);

  // App Level Handlers
  const handleVisitClick = (id: string) => {
    setSelectedVisitId(id);
    setCurrentView('visit_detail');
  };

  const handleCreateVisit = () => {
    const newVisit: Visit = {
      id: `v${Date.now()}`,
      customer_id: customers[0].id,
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
      include_callout_fee: true,
      supplies_tier: 'none'
    };
    setVisits([newVisit, ...visits]);
    handleVisitClick(newVisit.id);
  };

  const updateVisit = (updatedVisit: Visit) => {
    setVisits(visits.map(v => v.id === updatedVisit.id ? updatedVisit : v));
  };

  const updateTasks = (updatedTasks: VisitTask[]) => {
    if (updatedTasks.length === 0 && tasks.filter(t => t.visit_id === selectedVisitId).length === 0) return;
    
    setTasks(prev => {
      const otherTasks = prev.filter(t => t.visit_id !== selectedVisitId);
      return [...otherTasks, ...updatedTasks];
    });
  };

  const updateInvoiceStatus = (invoiceId: string, status: Invoice['status']) => {
    setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status } : inv));
  };

  const handleLogout = () => {
    setCurrentView('landing');
  };

  const renderView = () => {
    const visit = visits.find(v => v.id === selectedVisitId);
    const visitTasks = tasks.filter(t => t.visit_id === selectedVisitId);
    const customer = customers.find(c => c?.id === visit?.customer_id);
    const invoice = invoices.find(inv => inv.visit_id === selectedVisitId);

    switch (currentView) {
      case 'landing':
        return (
          <LandingPage 
            onStart={() => {
              // Simulated role selection for demo
              const role = confirm("Login as Technician? (Cancel for Owner)") ? 'technician' : 'owner';
              setUserRole(role);
              setCurrentView(role === 'technician' ? 'technician_home' : 'onboarding');
            }} 
            onNavigate={setCurrentView} 
          />
        );
      case 'onboarding':
        return (
          <OnboardingForm 
            onComplete={(data) => {
              setCompany({ ...company, ...data });
              setCurrentView('owner_dashboard');
            }}
          />
        );
      case 'technician_home':
        return (
          <TechnicianHome 
            visits={visits} 
            customers={customers} 
            onVisitSelect={handleVisitClick}
            onLogout={handleLogout}
            technicianName="Alex"
          />
        );
      case 'owner_dashboard':
        return (
          <OwnerDashboard 
            company={company}
            invoices={invoices}
            customers={customers}
            onNavigate={setCurrentView}
            onAddCustomer={() => setCurrentView('customers')}
          />
        );
      case 'dashboard':
        return <DashboardView visits={visits} customers={customers} onVisitSelect={handleVisitClick} onCreateVisit={handleCreateVisit} tasks={tasks} />;
      case 'visits':
        return <VisitsView visits={visits} customers={customers} onVisitSelect={handleVisitClick} />;
      case 'visit_detail':
        if (!visit || !customer) return <div>Error: Visit not found</div>;
        return (
          <VisitForm 
            visit={visit} 
            customer={customer} 
            tasks={visitTasks} 
            company={company}
            onUpdateVisit={updateVisit}
            onUpdateTasks={updateTasks}
            onBack={() => setCurrentView(userRole === 'technician' ? 'technician_home' : 'visits')}
            onCreateInvoice={() => {
                if (userRole === 'technician') {
                  alert("Technicians cannot create invoices. Ticket submitted for review.");
                  setCurrentView('technician_home');
                  return;
                }
                const updatedVisit = {...visit, status: 'invoiced' as const};
                updateVisit(updatedVisit);
                
                if (!invoice) {
                  const subtotal = visitTasks.reduce((s,t) => s+t.price, 0);
                  const calloutFee = visit.include_callout_fee ? company.settings.callout_fee_amount : 0;
                  const suppliesFee = company.settings.supplies_tiers[visit.supplies_tier as keyof typeof company.settings.supplies_tiers] || 0;
                  const beforeTax = subtotal + calloutFee + suppliesFee;
                  const total = beforeTax * (1 + (company.settings.tax_rate / 100));

                  const newInv: Invoice = {
                    id: `inv-${Date.now()}`,
                    visit_id: visit.id,
                    invoice_number: `INV-${Date.now().toString().slice(-4)}`,
                    total_amount: total,
                    status: 'sent',
                    created_at: new Date().toISOString()
                  };
                  setInvoices([newInv, ...invoices]);
                }
                setCurrentView('invoice_preview');
            }}
          />
        );
      case 'invoice_preview':
        if (!visit || !customer) return <div>Error: Visit not found</div>;
        return (
            <PublicInvoiceView 
                visit={visit} 
                customer={customer} 
                tasks={visitTasks} 
                company={company} 
                invoice={invoice}
                onBack={() => setCurrentView('visit_detail')}
                onStatusUpdate={(status) => {
                  if (invoice) updateInvoiceStatus(invoice.id, status);
                }}
            />
        );
      case 'customers':
        return <CustomersView customers={customers} />;
      case 'settings':
        return <SettingsPage company={company} onUpdateCompany={setCompany} />;
      case 'terms':
        return <TermsOfService onBack={() => setCurrentView('landing')} />;
      case 'about':
        return <AboutUs onBack={() => setCurrentView('landing')} />;
      default:
        return <OwnerDashboard company={company} invoices={invoices} customers={customers} onNavigate={setCurrentView} onAddCustomer={() => setCurrentView('customers')} />;
    }
  };

  const hideGlobalUI = currentView === 'visit_detail' || 
                       currentView === 'invoice_preview' || 
                       currentView === 'landing' || 
                       currentView === 'onboarding' || 
                       currentView === 'terms' ||
                       currentView === 'about' ||
                       currentView === 'technician_home';

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {!hideGlobalUI && (
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg" onClick={() => setCurrentView('landing')}>
                <Wrench className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-black text-slate-800 tracking-tight uppercase">JobSite</h1>
            </div>
            {company.plan === 'free' && (
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-black uppercase tracking-widest">Free</span>
            )}
        </header>
      )}

      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        {renderView()}
      </main>

      {!hideGlobalUI && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-1 flex items-center justify-around z-20 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
            <NavButton 
            active={currentView === 'owner_dashboard'} 
            icon={<LayoutDashboard />} 
            label="Home" 
            onClick={() => setCurrentView('owner_dashboard')} 
            />
            <NavButton 
            active={currentView === 'visits'} 
            icon={<Calendar />} 
            label="Visits" 
            onClick={() => setCurrentView('visits')} 
            />
            <NavButton 
            active={currentView === 'customers'} 
            icon={<Users />} 
            label="Clients" 
            onClick={() => setCurrentView('customers')} 
            />
            <NavButton 
            active={currentView === 'settings'} 
            icon={<Settings />} 
            label="Settings" 
            onClick={() => setCurrentView('settings')} 
            />
        </nav>
      )}
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  icon: React.ReactElement;
  label: string;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center pt-2 pb-1 px-4 tap-target transition-colors ${
      active ? 'text-indigo-600' : 'text-slate-400'
    }`}
  >
    {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-6 h-6' })}
    <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">{label}</span>
  </button>
);

export default App;
