import { create } from 'zustand';
import { supabase, isSupabaseConfigured } from '../services/supabase';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  schoolId: string | null;
  lastLogin: string;
}

interface UserState {
  users: User[];
  isLoading: boolean;
  fetchUsers: (schoolId?: string | null) => Promise<void>;
  updateUser: (id: string, user: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  isLoading: false,
  fetchUsers: async (schoolId?: string | null) => {
    set({ isLoading: true });
    try {
      if (!isSupabaseConfigured()) {
        let mockUsers = [
          { id: '1', name: 'Admin Sekolah', email: 'smpn6@gmail.com', role: 'school_admin', schoolId: 'school-1', lastLogin: '2023-10-26 10:30' },
          { id: '2', name: 'Super Admin', email: 'kpbgalimka@gmail.com', role: 'super_admin', schoolId: null, lastLogin: '2023-10-26 14:45' },
        ];
        if (schoolId) {
          mockUsers = mockUsers.filter(u => u.schoolId === schoolId);
        }
        set({ users: mockUsers });
        return;
      }

      let query = supabase
        .from('profiles')
        .select('*');
      
      if (schoolId) {
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(schoolId);
        if (isUUID) {
          query = query.eq('school_id', schoolId);
        } else {
          throw new Error(`Invalid UUID: ${schoolId}`);
        }
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedUsers: User[] = data.map((p: any) => {
          let userRole = p.role;
          if (userRole === 'admin') {
            userRole = p.email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
          }
          return {
            id: p.id,
            name: p.full_name || 'Unknown',
            email: p.email || '-',
            role: userRole,
            schoolId: p.school_id,
            lastLogin: new Date(p.created_at).toLocaleDateString()
          };
        });
        set({ users: mappedUsers });
      }
    } catch (error) {
      if (error instanceof Error && !error.message.includes('Invalid UUID')) {
        console.error('Error fetching users:', error);
      }
      // Fallback to mock data
      let mockUsers: User[] = [
        { id: '1', name: 'Admin Sekolah', email: 'admin@sekolah.id', role: 'school_admin', schoolId: 'school-1', lastLogin: '2023-10-27 08:30' },
        { id: '2', name: 'Super Admin', email: 'kpbgalimka@gmail.com', role: 'super_admin', schoolId: null, lastLogin: '2023-10-26 14:45' },
      ];
      if (schoolId) {
        mockUsers = mockUsers.filter(u => u.schoolId === schoolId);
      }
      set({ users: mockUsers });
    } finally {
      set({ isLoading: false });
    }
  },
  updateUser: async (id, updatedUser) => {
    try {
      if (!isSupabaseConfigured()) {
        set((state) => ({
          users: state.users.map(u => u.id === id ? { ...u, ...updatedUser } : u)
        }));
        return;
      }

      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: updatedUser.name,
          role: updatedUser.role,
          school_id: updatedUser.schoolId
        })
        .eq('id', id);

      if (error) throw error;

      set((state) => ({
        users: state.users.map(u => u.id === id ? { ...u, ...updatedUser } : u)
      }));
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },
  deleteUser: async (id) => {
    try {
      if (!isSupabaseConfigured()) {
        set((state) => ({
          users: state.users.filter(u => u.id !== id)
        }));
        return;
      }

      // Note: Deleting from profiles might not delete from auth.users depending on RLS and triggers.
      // Usually, you need a secure edge function to delete auth users.
      // For now, we just delete the profile if RLS allows.
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);

      if (error) throw error;

      set((state) => ({
        users: state.users.filter(u => u.id !== id)
      }));
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },
}));
