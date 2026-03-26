import React, { useState, useEffect } from 'react';
import { Search, Edit, Trash2, Shield, X, Save, Users } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useSchoolStore, School } from '../../store/schoolStore';
import { useUserStore, User } from '../../store/userStore';
import { schoolService } from '../../services/schoolService';
import { confirmDialog, toast } from '../../utils/swal';

import { supabase, isSupabaseConfigured } from '../../services/supabase';

export default function UsersAdmin() {
  const { role } = useAuthStore();
  const { school: currentSchool } = useSchoolStore();
  const { users, fetchUsers, updateUser, deleteUser, isLoading } = useUserStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'guru', schoolId: '' });
  const [schools, setSchools] = useState<School[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState({ name: '', email: '', password: '', role: 'school_admin', schoolId: '' });

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSupabaseConfigured()) {
        const { data, error } = await supabase.auth.signUp({
          email: addFormData.email,
          password: addFormData.password,
          options: {
            data: {
              full_name: addFormData.name,
            }
          }
        });

        if (error) throw error;

        // Note: The trigger will create the profile. We might need to update the role and school_id later
        if (data.user) {
          await supabase.from('profiles').update({
            role: addFormData.role,
            school_id: addFormData.schoolId || null
          }).eq('id', data.user.id);
        }
      }

      toast.fire({
        icon: 'success',
        title: 'User Berhasil Ditambahkan',
        text: 'Silakan login kembali jika sesi Anda terputus.'
      });
      setIsAddModalOpen(false);
      setAddFormData({ name: '', email: '', password: '', role: 'school_admin', schoolId: '' });
      fetchUsers(role === 'school_admin' ? currentSchool?.id : null);
    } catch (error: unknown) {
      toast.fire({
        icon: 'error',
        title: 'Gagal Menambahkan User',
        text: error instanceof Error ? error.message : 'Terjadi kesalahan'
      });
    }
  };

  useEffect(() => {
    fetchUsers(role === 'school_admin' ? currentSchool?.id : null);
    if (role === 'super_admin') {
      schoolService.getAllSchools().then(setSchools);
    }

    if (isSupabaseConfigured()) {
      const usersSubscription = supabase
        .channel('public:profiles')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
          fetchUsers(role === 'school_admin' ? currentSchool?.id : null);
        })
        .subscribe();

      const schoolsSubscription = supabase
        .channel('public:school_profile')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'school_profile' }, () => {
          if (role === 'super_admin') {
            schoolService.getAllSchools().then(setSchools);
          }
        })
        .subscribe();

      return () => {
        supabase.removeChannel(usersSubscription);
        supabase.removeChannel(schoolsSubscription);
      };
    }
  }, [role, fetchUsers, currentSchool?.id]);

  const handleEdit = (user: User) => {
    setFormData({ name: user.name, email: user.email, role: user.role, schoolId: user.schoolId || '' });
    setEditingId(user.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    const result = await confirmDialog(
      'Hapus User',
      'Apakah Anda yakin ingin menghapus user ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      try {
        await deleteUser(id);
        toast.fire({
          icon: 'success',
          title: 'User Berhasil Dihapus'
        });
      } catch (error) {
        toast.fire({
          icon: 'error',
          title: 'Gagal Menghapus User'
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let finalSchoolId = role === 'super_admin' ? formData.schoolId : (currentSchool?.id || null);
    
    // Super admin users don't belong to a specific school
    if (formData.role === 'super_admin') {
      finalSchoolId = null;
    } else if (finalSchoolId === '') {
      finalSchoolId = null;
    }
    
    if (editingId) {
      try {
        await updateUser(editingId, { ...formData, schoolId: finalSchoolId });
        toast.fire({
          icon: 'success',
          title: 'User Berhasil Diperbarui'
        });
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ name: '', email: '', role: 'guru', schoolId: '' });
      } catch (error) {
        toast.fire({
          icon: 'error',
          title: 'Gagal Memperbarui User'
        });
      }
    }
  };

  const filteredUsers = role === 'super_admin' ? users : users.filter(u => u.schoolId === currentSchool?.id);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen User</h1>
          <p className="text-slate-500 mt-1">Kelola pengguna yang memiliki akses ke sistem admin.</p>
        </div>
        {role === 'super_admin' ? (
          <button 
            onClick={() => {
              setAddFormData({ name: '', email: '', password: '', role: 'school_admin', schoolId: '' });
              setIsAddModalOpen(true);
            }}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-sm"
          >
            <Shield className="w-5 h-5" />
            Tambah Admin Sekolah
          </button>
        ) : (
          <button 
            onClick={() => {
              setAddFormData({ name: '', email: '', password: '', role: 'guru', schoolId: currentSchool?.id || '' });
              setIsAddModalOpen(true);
            }}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-sm"
          >
            <Users className="w-5 h-5" />
            Tambah Guru
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari user..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Nama & Email</th>
                <th className="px-6 py-4">Peran</th>
                {role === 'super_admin' && <th className="px-6 py-4">Sekolah</th>}
                <th className="px-6 py-4">Login Terakhir</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={role === 'super_admin' ? 5 : 4} className="px-6 py-8 text-center text-slate-500">
                    Memuat data user...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={role === 'super_admin' ? 5 : 4} className="px-6 py-8 text-center text-slate-500">
                    Belum ada user yang terdaftar.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{user.name}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                        user.role === 'super_admin' ? 'bg-purple-100 text-purple-700' : 
                        user.role === 'school_admin' ? 'bg-blue-100 text-blue-700' : 
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {user.role === 'super_admin' && <Shield className="w-3 h-3" />}
                        {user.role === 'super_admin' ? 'Super Admin' : user.role === 'school_admin' ? 'Admin Sekolah' : 'Guru'}
                      </span>
                    </td>
                    {role === 'super_admin' && (
                      <td className="px-6 py-4 text-slate-500">
                        {user.role === 'super_admin' ? '-' : (schools.find(s => s.id === user.schoolId)?.name || 'Belum diatur')}
                      </td>
                    )}
                    <td className="px-6 py-4 text-slate-500">{user.lastLogin}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(user)} className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(user.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Edit User</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" required value={formData.email} disabled className="w-full p-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed" />
                <p className="text-xs text-slate-500 mt-1">Email tidak dapat diubah.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Peran</label>
                <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary">
                  <option value="guru">Guru / Staf</option>
                  <option value="school_admin">Admin Sekolah</option>
                  {role === 'super_admin' && <option value="super_admin">Super Admin</option>}
                </select>
              </div>
              
              {role === 'super_admin' && formData.role !== 'super_admin' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Sekolah</label>
                  <select 
                    required 
                    value={formData.schoolId} 
                    onChange={(e) => setFormData({...formData, schoolId: e.target.value})} 
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                  >
                    <option value="">-- Pilih Sekolah --</option>
                    {schools.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Save className="w-4 h-4" /> Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {role === 'super_admin' ? 'Tambah Admin Sekolah' : 'Tambah Guru'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input type="text" required value={addFormData.name} onChange={(e) => setAddFormData({...addFormData, name: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" required value={addFormData.email} onChange={(e) => setAddFormData({...addFormData, email: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" required minLength={6} value={addFormData.password} onChange={(e) => setAddFormData({...addFormData, password: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
                <p className="text-xs text-slate-500 mt-1">Minimal 6 karakter.</p>
              </div>
              
              {role === 'super_admin' ? (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Sekolah</label>
                  <select 
                    required 
                    value={addFormData.schoolId} 
                    onChange={(e) => setAddFormData({...addFormData, schoolId: e.target.value})} 
                    className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                  >
                    <option value="">-- Pilih Sekolah --</option>
                    {schools.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <input type="hidden" value={addFormData.schoolId} />
              )}

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Save className="w-4 h-4" /> Tambah User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal removed as we use Swal */}
    </div>
  );
}
