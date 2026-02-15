
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Visit, VisitTask } from '../types';

export interface SaveVisitParams {
  visit: Omit<Visit, 'id'>;
  tasks: Omit<VisitTask, 'id' | 'visit_id'>[];
}

export function useVisit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Saves a visit and its associated tasks in a sequential flow.
   * If the visit insert fails, it stops. If tasks fail, it reports the error.
   */
  const saveVisit = async ({ visit, tasks }: SaveVisitParams) => {
    setLoading(true);
    setError(null);

    try {
      // 1. Create the Visit Ticket
      // We use .select() to get the generated ID back for the tasks
      const { data: visitData, error: visitError } = await supabase
        .from('visits')
        .insert([{
          customer_id: visit.customer_id,
          date: visit.date,
          status: visit.status,
          include_callout_fee: visit.include_callout_fee,
          supplies_tier: visit.supplies_tier,
          notes: visit.notes
        }])
        .select('id')
        .single();

      if (visitError) throw visitError;
      if (!visitData) throw new Error("Ticket creation failed: No ID returned.");

      const visitId = visitData.id;

      // 2. Prepare the Task List
      // Map the room field and visit_id to every task
      const tasksToInsert = tasks.map(task => ({
        visit_id: visitId,
        room: task.room,
        task_type: task.task_type,
        description: task.description,
        price: task.price,
        is_completed: task.is_completed ?? true
      }));

      // 3. Bulk Insert Tasks
      const { error: tasksError } = await supabase
        .from('visit_tasks')
        .insert(tasksToInsert);

      if (tasksError) throw tasksError;

      return { success: true, visitId };
    } catch (err: any) {
      console.error('JobSite Sync Error:', err);
      
      // Handyman-friendly error handling
      let userMessage = "Could not save the visit.";
      
      if (err.code === 'PGRST116' || err.message?.includes('fetch')) {
        userMessage = "Sync Failed: Check your internet connection. Are you in a basement or a metal-roofed garage?";
      } else {
        userMessage = `Database Error: ${err.message || 'Unknown error'}`;
      }

      setError(userMessage);
      return { success: false, error: userMessage };
    } finally {
      setLoading(false);
    }
  };

  return { 
    saveVisit, 
    loading, 
    error,
    clearError: () => setError(null) 
  };
}
