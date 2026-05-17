import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jkpoljgmfinfnsfckgci.supabase.co';
const supabaseKey = 'sb_publishable_QgAEVf8Q_KOxsHPEMAITng_lX9z5wdL';

export const supabase = createClient(supabaseUrl, supabaseKey);
