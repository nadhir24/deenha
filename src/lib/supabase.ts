import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey);

if (!hasSupabase) {
    console.warn('Supabase credentials are missing — running in offline mode.');
}

// In-memory fallback if localStorage is blocked
const memoryStorage: Record<string, string> = {};

const safeStorage = {
    getItem: (key: string): string | null => {
        try { return localStorage.getItem(key); } catch { return memoryStorage[key] || null; }
    },
    setItem: (key: string, value: string): void => {
        try { localStorage.setItem(key, value); } catch { memoryStorage[key] = value; }
    },
    removeItem: (key: string): void => {
        try { localStorage.removeItem(key); } catch { delete memoryStorage[key]; }
    },
};

// Mock client for offline mode — returns safe empty results, never throws
const mockQuery = () => {
    const q: any = {
        select: () => q, insert: () => q, update: () => q, upsert: () => q,
        delete: () => q, eq: () => q, neq: () => q, gte: () => q, lte: () => q,
        order: () => q, limit: () => q, range: () => q, single: () => q,
        maybeSingle: () => q, then: (resolve: any) => resolve({ data: null, error: null }),
    };
    return q;
};

const mockSupabase = {
    auth: {
        getSession: async () => ({ data: { session: null }, error: null }),
        getUser: async () => ({ data: { user: null }, error: null }),
        signInWithPassword: async () => ({ data: { user: null, session: null }, error: { message: 'Offline mode' } }),
        signOut: async () => ({ error: null }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
    from: () => mockQuery(),
    storage: { from: () => ({ upload: async () => ({ data: null, error: { message: 'Offline mode' } }), getPublicUrl: () => ({ data: { publicUrl: '' } }) }) },
    rpc: async () => ({ data: null, error: null }),
};

export const supabase = hasSupabase
    ? createClient(supabaseUrl!, supabaseAnonKey!, {
          auth: { storage: safeStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
      })
    : (mockSupabase as any);
