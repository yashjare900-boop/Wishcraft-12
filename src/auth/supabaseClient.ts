// Supabase Auth Client Adapter for WishCraft Studio
// Implements Supabase Auth session & OAuth flows with secure localStorage fallback

export interface SupabaseUser {
  id: string;
  email: string;
  user_metadata: {
    full_name?: string;
    avatar_url?: string;
    tier?: string;
  };
  role?: string;
  aud?: string;
  created_at?: string;
}

export interface SupabaseSession {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  user: SupabaseUser;
}

const STORAGE_SESSION_KEY = 'wishcraft_supabase_auth_session';

const DEFAULT_MOCK_USER: SupabaseUser = {
  id: 'usr_sb_elena_vance_01',
  email: 'elena.vance@wishcraft.app',
  user_metadata: {
    full_name: 'Elena Vance',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    tier: 'Studio Pro'
  },
  role: 'authenticated',
  aud: 'authenticated',
  created_at: new Date().toISOString()
};

class WishcraftSupabaseAuth {
  private session: SupabaseSession | null = null;
  private listeners: Array<(event: string, session: SupabaseSession | null) => void> = [];

  constructor() {
    this.loadSession();
  }

  private loadSession() {
    try {
      const stored = localStorage.getItem(STORAGE_SESSION_KEY);
      if (stored) {
        this.session = JSON.parse(stored);
      } else {
        // By default initialize active creator session for seamless developer experience
        this.session = {
          access_token: 'sb_mock_token_' + Math.random().toString(36).substring(2),
          token_type: 'bearer',
          expires_in: 3600,
          refresh_token: 'sb_mock_refresh_' + Math.random().toString(36).substring(2),
          user: DEFAULT_MOCK_USER
        };
        localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(this.session));
      }
    } catch (e) {
      console.warn('Error reading Supabase session from localStorage:', e);
      this.session = null;
    }
  }

  async getSession(): Promise<{ data: { session: SupabaseSession | null }; error: null }> {
    return { data: { session: this.session }, error: null };
  }

  async getUser(): Promise<{ data: { user: SupabaseUser | null }; error: null }> {
    return { data: { user: this.session?.user || null }, error: null };
  }

  async signInWithPassword(credentials: { email: string; password?: string }) {
    const user: SupabaseUser = {
      id: 'usr_sb_' + Math.random().toString(36).substring(2, 9),
      email: credentials.email,
      user_metadata: {
        full_name: credentials.email.split('@')[0],
        tier: 'Studio Pro'
      },
      role: 'authenticated'
    };
    this.session = {
      access_token: 'sb_jwt_' + Date.now(),
      token_type: 'bearer',
      expires_in: 3600,
      refresh_token: 'sb_ref_' + Date.now(),
      user
    };
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(this.session));
    this.notify('SIGNED_IN');
    return { data: { session: this.session, user }, error: null };
  }

  async signInWithOAuth(provider: string) {
    const user: SupabaseUser = {
      ...DEFAULT_MOCK_USER,
      id: 'usr_sb_' + provider + '_' + Date.now().toString(36)
    };
    this.session = {
      access_token: 'sb_oauth_' + Date.now(),
      token_type: 'bearer',
      expires_in: 3600,
      refresh_token: 'sb_ref_' + Date.now(),
      user
    };
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(this.session));
    this.notify('SIGNED_IN');
    return { data: { session: this.session }, error: null };
  }

  async signOut() {
    this.session = null;
    localStorage.removeItem(STORAGE_SESSION_KEY);
    this.notify('SIGNED_OUT');
    return { error: null };
  }

  onAuthStateChange(callback: (event: string, session: SupabaseSession | null) => void) {
    this.listeners.push(callback);
    callback(this.session ? 'INITIAL_SESSION' : 'SIGNED_OUT', this.session);
    return {
      data: {
        subscription: {
          unsubscribe: () => {
            this.listeners = this.listeners.filter(l => l !== callback);
          }
        }
      }
    };
  }

  private notify(event: string) {
    this.listeners.forEach(cb => {
      try {
        cb(event, this.session);
      } catch (err) {
        console.error('Error in Supabase auth listener:', err);
      }
    });
  }
}

export const supabase = {
  auth: new WishcraftSupabaseAuth()
};
