import { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSchoolStore } from '../../store/schoolStore';
import { useAuthStore } from '../../store/authStore';
import { LayoutDashboard, FileText, Users, Calendar, Image as ImageIcon, Settings, LogOut, Trophy, UserCog, MessageSquare, Menu as MenuIcon, LayoutTemplate, Mail, Building2, Globe } from 'lucide-react';
import { confirmDialog, toast } from '../../utils/swal';

import { supabase, isSupabaseConfigured } from '../../services/supabase';

export default function AdminLayout() {
  const { school } = useSchoolStore();
  const { role, isLoading, initialize } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (isLoading) return;

    // Protect routes based on role
    const path = location.pathname;
    
    if (!role) {
      navigate('/admin/login', { replace: true });
      return;
    }
    
    if (role === 'super_admin') {
      const allowedPaths = ['/admin', '/admin/dashboard', '/admin/schools', '/admin/users'];
      if (!allowedPaths.includes(path)) {
        navigate('/admin/dashboard', { replace: true });
        toast.fire({
          icon: 'warning',
          title: 'Akses Ditolak',
          text: 'Super Admin hanya dapat mengakses Manajemen Sekolah dan User.'
        });
      }
    } else if (role === 'school_admin') {
      if (path === '/admin/schools') {
        navigate('/admin/dashboard', { replace: true });
        toast.fire({
          icon: 'warning',
          title: 'Akses Ditolak',
          text: 'Hanya Super Admin yang dapat mengakses Manajemen Sekolah.'
        });
      }
    }
  }, [location.pathname, role, navigate, isLoading]);

  const handleLogout = async () => {
    const result = await confirmDialog(
      'Konfirmasi Keluar',
      'Apakah Anda yakin ingin keluar dari panel administrasi?',
      'question'
    );

    if (result.isConfirmed) {
      if (isSupabaseConfigured()) {
        await supabase.auth.signOut();
      }
      // Implement logout logic
      useAuthStore.getState().setUser(null, null, null);
      toast.fire({
        icon: 'success',
        title: 'Berhasil Keluar',
        text: 'Sampai jumpa lagi!'
      });
      navigate('/admin/login');
    }
  };

  const superAdminNav = [
    { 
      group: 'Utama', 
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      ]
    },
    { 
      group: 'Sistem', 
      items: [
        { name: 'Manajemen Sekolah', path: '/admin/schools', icon: Building2 },
        { name: 'Manajemen User', path: '/admin/users', icon: UserCog },
      ]
    }
  ];

  const schoolAdminNav = [
    { 
      group: 'Utama', 
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      ]
    },
    { 
      group: 'Konten Website', 
      items: [
        { name: 'Agenda', path: '/admin/agenda', icon: Calendar },
        { name: 'Blog & Berita', path: '/admin/blog', icon: FileText },
        { name: 'Prestasi', path: '/admin/prestasi', icon: Trophy },
        { name: 'Galeri', path: '/admin/gallery', icon: ImageIcon },
        { name: 'Testimoni', path: '/admin/testimonials', icon: MessageSquare },
      ]
    },
    { 
      group: 'Data Sekolah', 
      items: [
        { name: 'Guru & Staf', path: '/admin/teachers', icon: Users },
        { name: 'Dokumen', path: '/admin/documents', icon: FileText },
        { name: 'Halaman Kustom', path: '/admin/pages', icon: FileText },
      ]
    },
    { 
      group: 'Interaksi', 
      items: [
        { name: 'Pesan', path: '/admin/messages', icon: Mail },
      ]
    },
    { 
      group: 'Konfigurasi', 
      items: [
        { name: 'Navigasi', path: '/admin/navbar', icon: MenuIcon },
        { name: 'Profil Sekolah', path: '/admin/settings', icon: Settings },
        { name: 'Pengaturan Tampilan', path: '/admin/display', icon: LayoutTemplate },
        { name: 'Manajemen User', path: '/admin/users', icon: UserCog },
      ]
    }
  ];

  const navigation = role === 'super_admin' ? superAdminNav : schoolAdminNav;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--theme-color,#3b82f6)]"></div>
      </div>
    );
  }

  if (!role) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-800">
          <div className="font-bold text-lg truncate">{school?.name}</div>
          <div className="text-xs text-gray-400 truncate">Panel Administrasi</div>
        </div>
        
        <nav className="flex-1 p-4 space-y-6 overflow-y-auto custom-scrollbar">
          {navigation.map((group) => (
            <div key={group.group}>
              <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {group.group}
              </h3>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--theme-color,#3b82f6)] text-white shadow-lg shadow-blue-500/20'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-8 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-gray-900">
            {navigation.flatMap(g => g.items).find(i => i.path === location.pathname)?.name || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            {role !== 'super_admin' && (
              <Link to="/" target="_blank" className="text-sm text-[var(--theme-color,#3b82f6)] hover:underline flex items-center gap-1">
                <Globe className="w-4 h-4" />
                Lihat Website
              </Link>
            )}
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

