import { createClient } from '@supabase/supabase-js';

// Supabase client credentials injected at build/runtime via Vite env vars
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Backend base URL; falls back to local FastAPI dev server when unset
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
