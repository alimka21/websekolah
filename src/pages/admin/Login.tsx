import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSchoolStore } from '../../store/schoolStore';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from '../../utils/swal';
import { supabase, isSupabaseConfigured } from '../../services/supabase';

export default function Login() {
  const { school } = useSchoolStore();
  const { setUser, role, isLoading, initialize } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    initialize();
  }, [initialize]);

  React.useEffect(() => {
    if (!isLoading && role) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isLoading, role, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      if (!isSupabaseConfigured()) {
        // Fallback to mock login if Supabase is not configured
        setTimeout(() => {
          setIsSubmitting(false);
          const role = email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          setUser({ id: '1', email } as unknown as any, role, school?.id || null);
          
          toast.fire({
            icon: 'success',
            title: 'Berhasil Login',
            text: `Selamat datang kembali, ${email}`
          });
          
          navigate('/admin/dashboard');
        }, 1000);
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Fetch user profile to get role and schoolId
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('role, school_id')
          .eq('id', data.user.id)
          .single();

        if (profileError) {
          console.error('Error fetching profile:', profileError);
          // If profile not found, they might have been deleted or not properly registered
          if (profileError.code === 'PGRST116') {
            await supabase.auth.signOut();
            throw new Error('Akun Anda tidak memiliki akses ke sistem ini.');
          }
          // Default fallback based on email if profile fetch fails for other reasons
          const role = email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
          setUser(data.user, role, null);
        } else {
          let userRole = profileData.role;
          if (email === 'kpbgalimka@gmail.com' && userRole !== 'super_admin') {
            // Auto-upgrade to super_admin for the owner email
            const { error: updateError } = await supabase
              .from('profiles')
              .update({ role: 'super_admin' })
              .eq('id', data.user.id);
            
            if (!updateError) {
              userRole = 'super_admin';
            }
          } else if (userRole === 'admin') {
            // Handle legacy 'admin' role
            userRole = email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
            await supabase
              .from('profiles')
              .update({ role: userRole })
              .eq('id', data.user.id);
          }
          
          setUser(data.user, userRole as 'super_admin' | 'school_admin', profileData.school_id);
        }

        toast.fire({
          icon: 'success',
          title: 'Berhasil Login',
          text: `Selamat datang kembali, ${email}`
        });
        
        navigate('/admin/dashboard');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Email atau password salah.';
      
      if (errorMessage.includes('Failed to fetch')) {
        // Fallback to mock login if Supabase fetch fails (e.g. project paused)
        const role = email === 'kpbgalimka@gmail.com' ? 'super_admin' : 'school_admin';
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setUser({ id: '1', email } as unknown as any, role, school?.id || null);
        
        toast.fire({
          icon: 'success',
          title: 'Berhasil Login (Mode Offline)',
          text: `Selamat datang kembali, ${email}`
        });
        
        navigate('/admin/dashboard');
      } else {
        toast.fire({
          icon: 'error',
          title: 'Gagal Login',
          text: errorMessage
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--theme-color,#3b82f6)]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-[var(--theme-color,#3b82f6)]/10 flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-[var(--theme-color,#3b82f6)]" />
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Admin Login</h2>
            <p className="mt-2 text-sm text-gray-600">
              Sign in to manage {school?.name}
            </p>
          </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--theme-color,#3b82f6)] focus:border-[var(--theme-color,#3b82f6)] focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--theme-color,#3b82f6)] focus:border-[var(--theme-color,#3b82f6)] focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500 focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[var(--theme-color,#3b82f6)] focus:ring-[var(--theme-color,#3b82f6)] border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-[var(--theme-color,#3b82f6)] hover:underline">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <Button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[var(--theme-color,#3b82f6)] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--theme-color,#3b82f6)]"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
