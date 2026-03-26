import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Globe, Search, Building2, X } from 'lucide-react';
import { schoolService } from '../../services/schoolService';
import { School } from '../../store/schoolStore';
import { confirmDialog, toast } from '../../utils/swal';

import { supabase, isSupabaseConfigured } from '../../services/supabase';

export default function SchoolsAdmin() {
  const [schools, setSchools] = useState<School[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [currentSchool, setCurrentSchool] = useState<Partial<School> | null>(null);

  useEffect(() => {
    fetchSchools();

    if (isSupabaseConfigured()) {
      const schoolsSubscription = supabase
        .channel('public:school_profile')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'school_profile' }, () => {
          fetchSchools();
        })
        .subscribe();

      return () => {
        supabase.removeChannel(schoolsSubscription);
      };
    }
  }, []);

  const fetchSchools = async () => {
    setIsLoading(true);
    try {
      const data = await schoolService.getAllSchools();
      setSchools(data);
    } catch (error) {
      console.error('Error fetching schools:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (school: School) => {
    setCurrentSchool(school);
    setShowModal(true);
  };

  const handleCreate = () => {
    setCurrentSchool({
      name: '',
      domain: '',
      theme_color: '#3b82f6',
      address: '',
      phone: '',
      email: '',
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!currentSchool?.name || !currentSchool?.domain) {
      toast.fire({
        icon: 'warning',
        title: 'Data Tidak Lengkap',
        text: 'Nama Sekolah dan Domain wajib diisi.'
      });
      return;
    }

    const domainRegex = /^[a-zA-Z0-9.-]+$/;
    if (!domainRegex.test(currentSchool.domain)) {
      toast.fire({
        icon: 'warning',
        title: 'Domain Tidak Valid',
        text: 'Domain hanya boleh berisi huruf, angka, titik, dan strip.'
      });
      return;
    }

    try {
      if (currentSchool?.id) {
        await schoolService.updateSchool(currentSchool.id, currentSchool);
        toast.fire({
          icon: 'success',
          title: 'Sekolah Berhasil Diperbarui'
        });
      } else {
        await schoolService.createSchool(currentSchool as Partial<School>);
        toast.fire({
          icon: 'success',
          title: 'Sekolah Berhasil Ditambahkan'
        });
      }
      setShowModal(false);
      fetchSchools();
    } catch (error: unknown) {
      console.error('Error saving school:', error);
      const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan saat menyimpan data.';
      toast.fire({
        icon: 'error',
        title: 'Gagal Menyimpan Sekolah',
        text: errorMessage
      });
    }
  };

  const handleDelete = async (id: string) => {
    const result = await confirmDialog(
      'Hapus Sekolah',
      'Apakah Anda yakin ingin menghapus sekolah ini? Semua data terkait akan ikut terhapus dan tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      try {
        await schoolService.deleteSchool(id);
        setSchools(schools.filter(s => s.id !== id));
        toast.fire({
          icon: 'success',
          title: 'Sekolah Berhasil Dihapus'
        });
      } catch (error) {
        console.error('Error deleting school:', error);
        toast.fire({
          icon: 'error',
          title: 'Gagal Menghapus Sekolah'
        });
      }
    }
  };

  const filteredSchools = schools.filter(school => 
    school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Sekolah</h1>
          <p className="text-slate-500 mt-1">Kelola semua website sekolah dalam sistem multi-tenant.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Tambah Sekolah Baru
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Sekolah</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{schools.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Domain Aktif</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{schools.filter(s => s.domain).length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Sekolah Baru (Bulan Ini)</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {schools.filter(s => {
              const createdDate = s.created_at ? new Date(s.created_at) : new Date();
              const now = new Date();
              return createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear();
            }).length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-80">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari sekolah atau domain..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all"
            />
          </div>
          <div className="text-sm text-slate-500 font-bold bg-white px-4 py-2 rounded-lg border border-slate-100 shadow-sm">
            MENAMPILKAN <span className="text-primary">{filteredSchools.length}</span> SEKOLAH
          </div>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-slate-500">Memuat data sekolah...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Sekolah</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Domain & Akses</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Akun Admin</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kontak</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tema</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSchools.map((school) => (
                  <tr key={school.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm border border-white/20"
                          style={{ backgroundColor: school.theme_color || '#3b82f6' }}
                        >
                          {school.logo_url ? (
                            <img src={school.logo_url} alt="" className="w-6 h-6 object-contain brightness-0 invert" />
                          ) : (
                            <Building2 className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 leading-tight">{school.name}</div>
                          <div className="text-[10px] font-mono text-slate-400 mt-0.5 uppercase tracking-tighter">ID: {school.id.split('-')[0]}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                          <Globe className="w-3.5 h-3.5 text-primary" />
                          <a 
                            href={`http://${school.domain}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-primary hover:underline transition-colors"
                          >
                            {school.domain}
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Aktif</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-400 font-medium w-10">Email:</span>
                          <span className="text-slate-700 font-semibold">{school.admin_email || '-'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-400 font-medium w-10">Pass:</span>
                          <div className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 group/pass">
                            <span className="text-slate-700 font-mono">{school.admin_password || '-'}</span>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(school.admin_password || '');
                                toast.fire({ icon: 'success', title: 'Password disalin!' });
                              }}
                              className="opacity-0 group-hover/pass:opacity-100 transition-opacity text-slate-400 hover:text-primary"
                              title="Salin Password"
                            >
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-0.5">
                        <div className="text-sm font-medium text-slate-700">{school.email || '-'}</div>
                        <div className="text-xs text-slate-400 font-medium">{school.phone || '-'}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-8 h-8 rounded-lg border-2 border-white shadow-sm ring-1 ring-slate-200" 
                          style={{ backgroundColor: school.theme_color }}
                        ></div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase font-mono tracking-wider">{school.theme_color}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={`http://${school.domain}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all active:scale-90"
                          title="Lihat Website"
                        >
                          <Globe className="w-4 h-4" />
                        </a>
                        <button 
                          onClick={() => handleEdit(school)}
                          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all active:scale-90"
                          title="Edit Sekolah"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(school.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                          title="Hapus Sekolah"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                
                {filteredSchools.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                          <Search className="w-8 h-8" />
                        </div>
                        <p className="text-slate-500 font-medium">Tidak ada sekolah yang ditemukan.</p>
                        <button 
                          onClick={() => setSearchTerm('')}
                          className="text-primary text-sm font-bold hover:underline"
                        >
                          Reset Pencarian
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showModal && currentSchool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {currentSchool.id ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {currentSchool.id ? 'Edit Sekolah' : 'Tambah Sekolah Baru'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">Lengkapi informasi detail sekolah di bawah ini.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
              {/* Section: Identitas & Domain */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Building2 className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Identitas & Domain</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Nama Sekolah <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      value={currentSchool.name || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, name: e.target.value })}
                      placeholder="Contoh: SMA Negeri 1 Jakarta"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Domain <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <Globe className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        value={currentSchool.domain || ''}
                        onChange={(e) => setCurrentSchool({ ...currentSchool, domain: e.target.value })}
                        placeholder="Contoh: sman1jkt.sch.id"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      />
                    </div>
                    <p className="text-[10px] text-slate-500 ml-1 italic">Domain ini akan digunakan sebagai alamat akses website sekolah.</p>
                  </div>
                </div>
              </section>

              {/* Section: Informasi Kontak */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Informasi Kontak</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Email Sekolah</label>
                    <input 
                      type="email" 
                      value={currentSchool.email || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, email: e.target.value })}
                      placeholder="email@sekolah.sch.id"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Nomor Telepon</label>
                    <input 
                      type="text" 
                      value={currentSchool.phone || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, phone: e.target.value })}
                      placeholder="021-xxxxxxx"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Alamat Lengkap</label>
                    <textarea 
                      value={currentSchool.address || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, address: e.target.value })}
                      placeholder="Jl. Pendidikan No. 123..."
                      rows={2}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
                    />
                  </div>
                </div>
              </section>

              {/* Section: Akun Admin Sekolah */}
              <section className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Akun Admin Sekolah</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Email Admin <span className="text-rose-500">*</span></label>
                    <input 
                      type="email" 
                      value={currentSchool.admin_email || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, admin_email: e.target.value })}
                      placeholder="admin@sekolah.sch.id"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Password Admin <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      value={currentSchool.admin_password || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, admin_password: e.target.value })}
                      placeholder="Password akses admin"
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-mono"
                    />
                  </div>
                </div>
                <div className="flex items-start gap-2 mt-2 text-[10px] text-slate-500 bg-blue-50 p-2 rounded-lg border border-blue-100">
                  <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>Akun ini digunakan oleh admin sekolah untuk mengelola konten website mereka sendiri. Harap catat informasi ini dengan baik.</p>
                </div>
              </section>

              {/* Section: Branding & Tampilan */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Branding & Tampilan</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">Warna Tema</label>
                    <div className="flex items-center gap-3">
                      <input 
                        type="color" 
                        value={currentSchool.theme_color || '#3b82f6'}
                        onChange={(e) => setCurrentSchool({ ...currentSchool, theme_color: e.target.value })}
                        className="w-12 h-12 rounded-xl border-0 p-0 cursor-pointer shadow-sm overflow-hidden"
                      />
                      <input 
                        type="text" 
                        value={currentSchool.theme_color || '#3b82f6'}
                        onChange={(e) => setCurrentSchool({ ...currentSchool, theme_color: e.target.value })}
                        className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-mono uppercase"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wider">URL Logo</label>
                    <input 
                      type="text" 
                      value={currentSchool.logo_url || ''}
                      onChange={(e) => setCurrentSchool({ ...currentSchool, logo_url: e.target.value })}
                      placeholder="https://example.com/logo.png"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-xl transition-all active:scale-95"
              >
                Batal
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-primary/20 active:scale-95 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Simpan Data Sekolah
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal removed as we use Swal */}
    </div>
  );
}
