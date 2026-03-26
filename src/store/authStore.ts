import { create } from 'zustand';
import { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../services/supabase';

interface AuthState {
  user: User | null;
  role: 'super_admin' | 'school_admin' | null;
  schoolId: string | null;
  isLoading: boolean;
  setUser: (user: User | null, role: 'super_admin' | 'school_admin' | null, schoolId: string | null) => void;
  setLoading: (loading: boolean) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  schoolId: null,
  isLoading: true,
  setUser: (user, role, schoolId) => set({ user, role, schoolId }),
  setLoading: (isLoading) => set({ isLoading }),
  initialize: () => {
    if (!isSupabaseConfigured()) {
      set({ isLoading: false });
      return;
    }

    supabase.auth.getSession().then(async ({ data: { session }, error: sessionError }) => {
      if (sessionError) {
        console.error('Error getting session:', sessionError);
        set({ user: null, role: null, schoolId: null, isLoading: false });
        return;
      }

      if (session?.user) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('role, school_id')
            .eq('id', session.user.id)
            .single();

          if (!error && data) {
            let userRole = data.role;
            
            if (session.user.email === 'kpbgalimka@gmail.com' && userRole !== 'super_admin') {
              const { error: updateError } = await supabase.from('profiles').update({ role: 'super_admin' }).eq('id', session.user.id);
              if (!updateError) {
                set({ role: 'super_admin' });
              }
              userRole = 'super_admin';
            } else if (userRole === 'admin') {
              userRole = session.user.email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
              await supabase.from('profiles').update({ role: userRole }).eq('id', session.user.id);
            }
            
            set({ 
              user: session.user, 
              role: userRole as 'super_admin' | 'school_admin', 
              schoolId: data.school_id,
              isLoading: false 
            });
          } else {
            set({ user: session.user, role: null, schoolId: null, isLoading: false });
          }
        } catch (err) {
          console.error('Error fetching profile:', err);
          set({ user: session.user, role: null, schoolId: null, isLoading: false });
        }
      } else {
        set({ user: null, role: null, schoolId: null, isLoading: false });
      }
    }).catch((err) => {
      console.error('Error getting session:', err);
      set({ user: null, role: null, schoolId: null, isLoading: false });
    });

    supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('role, school_id')
            .eq('id', session.user.id)
            .single();

          if (!error && data) {
            let userRole = data.role;
            
            if (session.user.email === 'kpbgalimka@gmail.com' && userRole !== 'super_admin') {
              const { error: updateError } = await supabase.from('profiles').update({ role: 'super_admin' }).eq('id', session.user.id);
              if (!updateError) {
                set({ role: 'super_admin' });
              }
              userRole = 'super_admin';
            } else if (userRole === 'admin') {
              userRole = session.user.email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
              await supabase.from('profiles').update({ role: userRole }).eq('id', session.user.id);
            }
            
            set({ 
              user: session.user, 
              role: userRole as 'super_admin' | 'school_admin', 
              schoolId: data.school_id,
              isLoading: false 
            });
          } else {
            set({ user: session.user, role: null, schoolId: null, isLoading: false });
          }
        } catch (err) {
          console.error('Error fetching profile on auth change:', err);
          set({ user: session.user, role: null, schoolId: null, isLoading: false });
        }
      } else {
        set({ user: null, role: null, schoolId: null, isLoading: false });
      }
    });
  }
}));
