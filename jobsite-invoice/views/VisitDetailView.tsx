
import React, { useState, useMemo } from 'react';
import { 
  Visit, 
  Customer, 
  VisitTask, 
  Company, 
  SuppliesTier 
} from '../types';
import { 
  ChevronLeft, 
  Plus, 
  CheckCircle, 
  Circle, 
  Truck, 
  Package, 
  Receipt,
  Trash2,
  Share2,
  // Fix: Added ClipboardList to imports
  ClipboardList
} from 'lucide-react';

interface VisitDetailViewProps {
  visit: Visit;
  customer: Customer;
  tasks: VisitTask[];
  company: Company;
  onUpdateVisit: (visit: Visit) => void;
  onUpdateTasks: (tasks: VisitTask[]) => void;
  onBack: () => void;
}

const VisitDetailView: React.FC<VisitDetailViewProps> = ({ 
  visit, 
  customer, 
  tasks, 
  company, 
  onUpdateVisit, 
  onUpdateTasks, 
  onBack 
}) => {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState({ room: '', description: '', price: '' });

  // Group tasks by room
  const groupedTasks = useMemo(() => {
    return tasks.reduce((acc, task) => {
      const room = task.room || 'General';
      if (!acc[room]) acc[room] = [];
      acc[room].push(task);
      return acc;
    }, {} as Record<string, VisitTask[]>);
  }, [tasks]);

  // Calculations
  const subtotal = tasks.reduce((sum, t) => sum + t.price, 0);
  const calloutFee = visit.include_callout_fee ? company.settings.callout_fee_amount : 0;
  const suppliesFee = visit.supplies_tier !== 'none' 
    ? company.settings.supplies_tiers[visit.supplies_tier as keyof typeof company.settings.supplies_tiers] 
    : 0;
  const total = subtotal + calloutFee + suppliesFee;

  const handleAddTask = () => {
    if (!newTask.room || !newTask.description || !newTask.price) return;
    const task: VisitTask = {
      id: `t${Date.now()}`,
      visit_id: visit.id,
      room: newTask.room,
      description: newTask.description,
      price: parseFloat(newTask.price),
      is_completed: false
    };
    onUpdateTasks([...tasks, task]);
    setNewTask({ room: '', description: '', price: '' });
    setIsAddingTask(false);
  };

  const toggleTask = (taskId: string) => {
    onUpdateTasks(tasks.map(t => t.id === taskId ? { ...t, is_completed: !t.is_completed } : t));
  };

  const removeTask = (taskId: string) => {
      onUpdateTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleUpsellToggle = () => {
    onUpdateVisit({ ...visit, include_callout_fee: !visit.include_callout_fee });
  };

  const setSuppliesTier = (tier: SuppliesTier) => {
    onUpdateVisit({ ...visit, supplies_tier: tier });
  };

  return (
    <div className="pb-12">
      {/* Sticky Top Bar */}
      <div className="sticky top-0 bg-slate-50/80 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-b border-slate-200 z-30">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600 active:bg-slate-200 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="font-extrabold text-slate-900 truncate max-w-[200px]">{customer.name}</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Visit Ticket #{visit.id.slice(-4)}</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Customer Mini Card */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Property Address</span>
                <span className="text-sm font-semibold text-slate-700">{customer.address}</span>
            </div>
            <button className="text-indigo-600 bg-indigo-50 p-2 rounded-xl">
                <Share2 className="w-5 h-5" />
            </button>
        </section>

        {/* Room-Based Tasks */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Job List (By Room)</h3>
            <button 
              onClick={() => setIsAddingTask(true)}
              className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full"
            >
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>

          {/* Fix: Explicitly cast Object.entries to handle environment where it might return unknown[] */}
          {(Object.entries(groupedTasks) as [string, VisitTask[]][]).map(([room, roomTasks]) => (
            <div key={room} className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 bg-slate-200/50 px-3 py-1 rounded-md inline-block uppercase tracking-wider">{room}</h4>
              <div className="space-y-3">
                {roomTasks.map(task => (
                  <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-start gap-3 relative group">
                    <button onClick={() => toggleTask(task.id)} className="mt-0.5">
                      {task.is_completed ? (
                        <CheckCircle className="w-6 h-6 text-emerald-500" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300" />
                      )}
                    </button>
                    <div className="flex-1">
                      <p className={`font-semibold text-sm ${task.is_completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {task.description}
                      </p>
                      <p className="text-xs font-bold text-slate-500 mt-1">${task.price.toFixed(2)}</p>
                    </div>
                    <button onClick={() => removeTask(task.id)} className="text-slate-300 active:text-rose-500 p-1">
                        <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {tasks.length === 0 && !isAddingTask && (
            <div className="bg-white border-2 border-dashed border-slate-200 p-8 rounded-2xl text-center space-y-2">
                <ClipboardList className="w-10 h-10 mx-auto text-slate-200" />
                <p className="text-slate-400 text-sm font-medium">No tasks added yet. Start by adding a task by room.</p>
            </div>
          )}
        </section>

        {/* Frictionless Upselling */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Visit Extras</h3>
          <div className="grid grid-cols-1 gap-3">
            {/* Callout Fee Toggle */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-orange-50 p-2 rounded-xl text-orange-600"><Truck className="w-5 h-5" /></div>
                    <div>
                        <p className="font-bold text-slate-800">Callout Fee</p>
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">${company.settings.callout_fee_amount} flat rate</p>
                    </div>
                </div>
                <button 
                  onClick={handleUpsellToggle}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                    visit.include_callout_fee ? 'bg-indigo-600' : 'bg-slate-200'
                  }`}
                >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${
                        visit.include_callout_fee ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                </button>
            </div>

            {/* Supplies Tier Buttons */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-50 p-2 rounded-xl text-blue-600"><Package className="w-5 h-5" /></div>
                    <p className="font-bold text-slate-800">Supplies & Materials</p>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {['none', 'small', 'medium', 'large'].map((tier) => {
                        const amount = tier === 'none' ? 0 : company.settings.supplies_tiers[tier as keyof typeof company.settings.supplies_tiers];
                        return (
                            <button
                                key={tier}
                                onClick={() => setSuppliesTier(tier as SuppliesTier)}
                                className={`flex flex-col items-center py-2 rounded-xl border-2 transition-all ${
                                    visit.supplies_tier === tier 
                                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700' 
                                        : 'bg-slate-50 border-transparent text-slate-400'
                                }`}
                            >
                                <span className="text-[10px] uppercase font-bold tracking-tighter">{tier}</span>
                                <span className="text-xs font-extrabold">${amount}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
          </div>
        </section>

        {/* Invoice Summary */}
        <section className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-indigo-400" />
                    <span className="font-bold">Total Quote</span>
                </div>
                <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>
            <div className="space-y-2 text-sm text-slate-400 font-medium">
                <div className="flex justify-between"><span>Task Subtotal</span> <span>${subtotal.toFixed(2)}</span></div>
                {visit.include_callout_fee && <div className="flex justify-between"><span>Callout Fee</span> <span>${calloutFee.toFixed(2)}</span></div>}
                {visit.supplies_tier !== 'none' && <div className="flex justify-between"><span>Supplies ({visit.supplies_tier})</span> <span>${suppliesFee.toFixed(2)}</span></div>}
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-2xl font-black text-lg uppercase tracking-wider shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
                Send Invoice Now
            </button>
        </section>
      </div>

      {/* Add Task Modal-ish */}
      {isAddingTask && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 space-y-4 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-900">Add Line Item</h3>
                <button onClick={() => setIsAddingTask(false)} className="text-slate-400 text-sm font-bold">Cancel</button>
            </div>
            <div className="space-y-4">
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Room / Area</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Master Bath" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none"
                        value={newTask.room}
                        onChange={(e) => setNewTask({...newTask, room: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Description</label>
                    <textarea 
                        placeholder="What needs to be done?" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none h-24 resize-none"
                        value={newTask.description}
                        onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Labor Price ($)</label>
                    <input 
                        type="number" 
                        placeholder="0.00" 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-xl"
                        value={newTask.price}
                        onChange={(e) => setNewTask({...newTask, price: e.target.value})}
                    />
                </div>
                <button 
                  onClick={handleAddTask}
                  className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold active:scale-95 transition-transform"
                >
                    Add to Ticket
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitDetailView;
