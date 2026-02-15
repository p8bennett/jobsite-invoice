
export type PlanType = 'free' | 'pro' | 'team';
export type UserRole = 'owner' | 'technician';

export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: PlanType;
  payment_link_url?: string;
  settings: {
    hourly_rate: number;
    callout_fee_amount: number;
    tax_rate: number;
    supplies_tiers: {
      small: number;
      medium: number;
      large: number;
    };
  };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type TaskType = 'Assemble' | 'Patch' | 'Fix' | 'Install';

export interface VisitTask {
  id: string;
  visit_id: string;
  room: string;
  task_type?: TaskType;
  description: string;
  price: number;
  is_completed: boolean;
}

export type SuppliesTier = 'none' | 'small' | 'medium' | 'large';

export interface Visit {
  id: string;
  customer_id: string;
  date: string;
  status: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'invoiced';
  include_callout_fee: boolean;
  supplies_tier: SuppliesTier;
  notes?: string;
}

export interface Invoice {
  id: string;
  visit_id: string;
  invoice_number: string;
  created_at: string;
  total_amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

export type ViewType = 'landing' | 'onboarding' | 'dashboard' | 'visits' | 'visit_detail' | 'customers' | 'settings' | 'invoice_preview' | 'owner_dashboard' | 'terms' | 'technician_home' | 'about';
