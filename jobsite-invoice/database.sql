
-- JobSite Invoice: Full SQL Schema

-- 1. Companies Table
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  plan TEXT DEFAULT 'free',
  payment_link_url TEXT,
  settings JSONB DEFAULT '{
    "hourly_rate": 75,
    "callout_fee_amount": 50,
    "tax_rate": 0,
    "supplies_tiers": {
      "small": 15,
      "medium": 40,
      "large": 100
    }
  }'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  full_name TEXT,
  email TEXT UNIQUE,
  role TEXT DEFAULT 'technician',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Visits Table
CREATE TABLE IF NOT EXISTS visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id),
  date DATE DEFAULT CURRENT_DATE,
  status TEXT DEFAULT 'draft',
  include_callout_fee BOOLEAN DEFAULT true,
  supplies_tier TEXT DEFAULT 'none',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Visit Tasks Table
CREATE TABLE IF NOT EXISTS visit_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id UUID REFERENCES visits(id) ON DELETE CASCADE,
  room TEXT NOT NULL,
  task_type TEXT,
  description TEXT,
  price DECIMAL(10,2) DEFAULT 0.00,
  is_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profile Creation Function (Supabase RPC)
CREATE OR REPLACE FUNCTION create_owner_profile(
  profile_full_name TEXT,
  profile_email TEXT,
  business_name TEXT,
  business_phone TEXT,
  hourly_rate DECIMAL
) 
RETURNS UUID AS $$
DECLARE
  new_company_id UUID;
  new_user_id UUID;
BEGIN
  -- 1. Create the Company
  INSERT INTO companies (
    name, 
    phone, 
    plan, 
    settings
  ) VALUES (
    business_name,
    business_phone,
    'free',
    jsonb_build_object(
      'hourly_rate', hourly_rate,
      'callout_fee_amount', 50,
      'tax_rate', 0,
      'supplies_tiers', jsonb_build_object(
        'small', 15,
        'medium', 40,
        'large', 100
      )
    )
  ) RETURNING id INTO new_company_id;

  -- 2. Create the Owner User
  INSERT INTO users (
    company_id,
    full_name,
    email,
    role
  ) VALUES (
    new_company_id,
    profile_full_name,
    profile_email,
    'owner'
  ) RETURNING id INTO new_user_id;

  RETURN new_company_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
