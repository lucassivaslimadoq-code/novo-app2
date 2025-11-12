import { createClient } from '@supabase/supabase-js';

// Verifica se as variáveis de ambiente estão configuradas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Cria cliente apenas se as credenciais existirem
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const isSupabaseConfigured = () => {
  return supabaseUrl && supabaseAnonKey && supabase !== null;
};

export type User = {
  id: string;
  email: string;
  name: string;
  weight_current?: number;
  weight_goal?: number;
  height?: number;
  surgery_date?: string;
  subscription_plan?: 'free' | 'essencial' | 'avancado' | 'vip';
  created_at: string;
};

export type Progress = {
  id: string;
  user_id: string;
  weight: number;
  date: string;
  notes?: string;
};
