
import React, { useState, useMemo } from 'react';
import { 
  Visit, 
  Customer, 
  VisitTask, 
  Company, 
  SuppliesTier,
  TaskType
} from '../types';
import { 
  ChevronLeft, 
  Plus, 
  Truck, 
  Package, 
  Receipt,
  Calendar,
  Trash2,
  X,
  Percent,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useVisit } from '../hooks/useVisit';

interface VisitFormProps {
  visit: Visit;
  customer: Customer;
  tasks: VisitTask[];
  company: Company;
  onUpdateVisit: (visit: Visit) => void;
  onUpdateTasks: (tasks: VisitTask[]) => void;
  onBack: () => void;
  onCreateInvoice: () => void;
}

const TASK_TYPES: TaskType[] = ['Assemble', 'Patch', 'Fix', 'Install'];

const VisitForm: React.FC<VisitFormProps> = ({ 
  visit, 
  customer, 
  tasks, 
  company, 
  onUpdateVisit, 
  onUpdateTasks, 
  onBack,
  onCreateInvoice
}) => {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState<{
    room: string;
    task_type: TaskType | null;
    price: string;
  }>({ room: '', task_type: null, price: '' });

  const { saveVisit, loading, error, clearError } = useVisit();

  const groupedTasks = useMemo(() => {
    return tasks.reduce((acc, task) => {
      const room = task.room || 'General';
      if (!acc[room]) acc[room] = [];
      acc[room].push(task);
      return acc;
    }, {} as Record<string, VisitTask[]>);
  }, [tasks]);

  const subtotal = tasks.reduce((sum, t) => sum + t.price, 0);
  const calloutFee = visit.include_callout_fee ? company.settings.callout_fee_amount : 0;
  const suppliesFee = company.settings.supplies_tiers[visit.supplies_tier as keyof typeof company.settings.supplies_tiers] || 0;
  
  const totalBeforeTax = subtotal + calloutFee + suppliesFee;
  const taxAmount = totalBeforeTax * (company.settings.tax_rate / 100);
  const liveTotal = totalBeforeTax + taxAmount;

  const handleAddTask = () => {
    if (!newTask.room || !newTask.task_type || !newTask.price) return;
    const task: VisitTask = {
      id: `t${Date.now()}`,
      visit_id: visit.id,
      room: newTask.room,
      task_type: newTask.task_type,
      description: `${newTask.task_type} in ${newTask.room}`,
      price: parseFloat(newTask.price),
      is_completed: true
    };
    onUpdateTasks([...tasks, task]);
    setNewTask({ room: '', task_type: null, price: '' });
    setIsAddingTask(false);
  };

  const removeTask = (taskId: string) => {
    onUpdateTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleInvoiceClick = async () => {
    // Attempt to save to the database first
    const result = await saveVisit({
      visit: {
        customer_id: visit.customer_id,
        date: visit.date,
        status: 'invoiced',
        include_callout_fee: visit.include_callout_fee,
        supplies_tier: visit.supplies_tier,
        notes: visit.notes
      },
      tasks: tasks.map(t => ({
        room: t.room,
        task_type: t.task_type,
        description: t.description,
        price: t.price,
        is_completed: t.is_completed
      }))
    });

    if (result.success) {
      alert('Visit Saved Successfully!');
      // Trigger the app-level invoice creation (which navigates to the preview)
      onCreateInvoice();
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-400 active:text-slate-900 tap-target">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-lg font-black text-slate-900 tracking-tight leading-none">{customer.name}</h2>
            <div className="flex items-center gap-1.5 mt-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{visit.date}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6 pb-48">
        {/* Error Messaging */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-bold text-rose-800 leading-tight">{error}</p>
              <button 
                onClick={clearError}
                className="text-[10px] font-black text-rose-400 uppercase tracking-widest mt-1 hover:text-rose-600"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Tasks</h3>
            {!isAddingTask && (
                <button 
                onClick={() => setIsAddingTask(true)}
                className="bg-indigo-600 text-white flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-indigo-200 active:scale-95 transition-all"
                >
                <Plus className="w-4 h-4" /> Add Task
                </button>
            )}
          </div>

          {isAddingTask && (
            <div className="bg-white p-5 rounded-2xl border-2 border-indigo-100 shadow-xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">New Task</span>
                    <button onClick={() => setIsAddingTask(false)} className="text-slate-300"><X className="w-5 h-5"/></button>
                </div>
                
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Room Name</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Kitchen, Master Bath" 
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                        value={newTask.room}
                        onChange={(e) => setNewTask({...newTask, room: e.target.value})}
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Task Type</label>
                    <div className="flex flex-wrap gap-2">
                        {TASK_TYPES.map(type => (
                            <button
                                key={type}
                                onClick={() => setNewTask({...newTask, task_type: type})}
                                className={`px-4 py-3 rounded-xl text-sm font-bold border-2 transition-all tap-target ${
                                    newTask.task_type === type 
                                    ? 'bg-indigo-600 border-indigo-600 text-white' 
                                    : 'bg-white border-slate-100 text-slate-600'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Amount ($)</label>
                    <input 
                        type="number" 
                        placeholder="0.00" 
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none font-black text-2xl text-slate-900"
                        value={newTask.price}
                        onChange={(e) => setNewTask({...newTask, price: e.target.value})}
                    />
                </div>

                <button 
                    onClick={handleAddTask}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-lg shadow-lg active:scale-95 transition-all"
                >
                    Add to Visit
                </button>
            </div>
          )}

          <div className="space-y-4">
            {Object.entries(groupedTasks).map(([room, roomTasks]) => (
                <div key={room} className="space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{room}</span>
                        <div className="flex-1 h-px bg-slate-200" />
                    </div>
                    {roomTasks.map(task => (
                        <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-8 rounded-full bg-indigo-100" />
                                <div>
                                    <p className="font-bold text-slate-800">{task.task_type}</p>
                                    <p className="text-xs font-bold text-slate-400">${task.price.toFixed(2)}</p>
                                </div>
                            </div>
                            <button onClick={() => removeTask(task.id)} className="p-2 text-slate-200 active:text-rose-500 transition-colors">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 pt-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Visit Charges</h3>
            
            <div className="space-y-3">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Supplies Tier</label>
                <div className="grid grid-cols-3 gap-3">
                    {[
                        { tier: 'small', label: 'Small', price: company.settings.supplies_tiers.small },
                        { tier: 'medium', label: 'Medium', price: company.settings.supplies_tiers.medium },
                        { tier: 'large', label: 'Large', price: company.settings.supplies_tiers.large }
                    ].map((item) => (
                        <button
                            key={item.tier}
                            onClick={() => onUpdateVisit({
                                ...visit, 
                                supplies_tier: visit.supplies_tier === item.tier ? 'none' : item.tier as SuppliesTier
                            })}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all tap-target ${
                                visit.supplies_tier === item.tier
                                ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                                : 'bg-white border-slate-100 text-slate-400'
                            }`}
                        >
                            <Package className={`w-6 h-6 mb-2 ${visit.supplies_tier === item.tier ? 'text-indigo-600' : 'text-slate-200'}`} />
                            <span className="text-xs font-black uppercase tracking-tighter">{item.label}</span>
                            <span className="text-sm font-black mt-1">${item.price}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-2">
                <button 
                    onClick={() => onUpdateVisit({...visit, include_callout_fee: !visit.include_callout_fee})}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all tap-target ${
                        visit.include_callout_fee 
                        ? 'bg-amber-50 border-amber-500 text-amber-900' 
                        : 'bg-white border-slate-100 text-slate-400'
                    }`}
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl ${visit.include_callout_fee ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-300'}`}>
                            <Truck className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <p className="font-black uppercase tracking-tight text-sm">Callout Fee</p>
                            <p className="text-xs font-bold opacity-60">Standard base rate</p>
                        </div>
                    </div>
                    <span className="text-xl font-black">${company.settings.callout_fee_amount.toFixed(2)}</span>
                </button>
            </div>
            
            {/* Live Tax Summary */}
            <div className="bg-slate-100/50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-indigo-600 text-white p-2 rounded-lg">
                    <Percent className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Tax ({company.settings.tax_rate}%)</p>
                    <p className="text-xs font-bold text-slate-600 mt-1 italic uppercase tracking-tighter">Applied to total balance</p>
                  </div>
                </div>
                <span className="font-black text-slate-900">+${taxAmount.toFixed(2)}</span>
            </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 pb-8 z-30 shadow-[0_-8px_20px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex items-center gap-4">
            <div className="flex-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Total Due</span>
                <span className="text-3xl font-black text-slate-900">${liveTotal.toFixed(2)}</span>
            </div>
            <button 
                onClick={handleInvoiceClick}
                disabled={loading}
                className={`bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 flex items-center gap-2 transition-all uppercase tracking-tight ${
                  loading ? 'opacity-70 scale-95 cursor-not-allowed' : 'active:scale-95'
                }`}
            >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <Receipt className="w-5 h-5" />
                )}
                {loading ? 'Saving...' : 'Invoice'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default VisitForm;
