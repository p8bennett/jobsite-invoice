
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

/**
 * JobSite Supabase Client
 * 
 * We use process.env to access environment variables.
 * We provide placeholder strings to prevent the '@supabase/supabase-js' 
 * library from throwing a hard error during initialization if the 
 * environment is not yet configured. This ensures the UI can still 
 * render for demo purposes.
 */
const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
