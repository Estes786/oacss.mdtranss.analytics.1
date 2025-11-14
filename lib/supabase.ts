import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ebextcxcefkqvfctkndu.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key-for-build';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description: string;
  target_revenue: number;
  deadline: string;
  status: 'planning' | 'in_progress' | 'completed';
  created_at: string;
}

export interface Asset {
  id: string;
  user_id: string;
  goal_id: string;
  title: string;
  type: 'digital_product' | 'service' | 'content' | 'course';
  description: string;
  price: number;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  asset_id: string;
  amount: number;
  status: 'pending' | 'success' | 'failed';
  payment_method: string;
  midtrans_order_id: string;
  created_at: string;
}

export interface Analytics {
  id: string;
  user_id: string;
  metric_name: string;
  metric_value: number;
  date: string;
  metadata: Record<string, any>;
}
