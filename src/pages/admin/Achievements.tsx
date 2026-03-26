import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Trophy, X, Save } from 'lucide-react';
import { useAchievementStore, Achievement } from '../../store/achievementStore';
import { useAuthStore } from '../../store/authStore';
import { confirmDialog, toast } from '../../utils/swal';
import ImageUpload from '../../components/ImageUpload';

export default function AchievementsAdmin() {
  const { getAchievementsBySchoolId, addAchievement, updateAchievement, deleteAchievement } = useAchievementStore();
  const { schoolId } = useAuthStore();
  const achievements = getAchievementsBySchoolId(schoolId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: '', desc: '', year: new Date().getFullYear().toString(), imageUrl: '' });

  const handleEdit = (achievement: Achievement) => {
    setFormData({ title: achievement.title, desc: achievement.desc, year: achievement.year, imageUrl: achievement.imageUrl || '' });
    setEditingId(achievement.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    const result = await confirmDialog(
      'Hapus Prestasi',
      'Apakah Anda yakin ingin menghapus prestasi ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteAchievement(id);
      toast.fire({
        icon: 'success',
        title: 'Prestasi Berhasil Dihapus'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateAchievement(editingId, formData);
      toast.fire({
        icon: 'success',
        title: 'Prestasi Berhasil Diperbarui'
      });
    } else {
      addAchievement({ id: Date.now(), ...formData, schoolId: schoolId || null });
      toast.fire({
        icon: 'success',
        title: 'Prestasi Berhasil Ditambahkan'
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', desc: '', year: new Date().getFullYear().toString(), imageUrl: '' });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ title: '', desc: '', year: new Date().getFullYear().toString(), imageUrl: '' });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Prestasi</h1>
          <p className="text-slate-500 mt-1">Kelola daftar prestasi dan penghargaan sekolah.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Prestasi
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari prestasi..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Penghargaan</th>
                <th className="px-6 py-4">Deskripsi</th>
                <th className="px-6 py-4">Tahun</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {achievements.map((achievement) => (
                <tr key={achievement.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600 overflow-hidden">
                        {achievement.imageUrl ? (
                          <img src={achievement.imageUrl} alt={achievement.title} className="w-full h-full object-cover" />
                        ) : (
                          <Trophy className="w-5 h-5" />
                        )}
                      </div>
                      <div className="font-bold text-slate-900">{achievement.title}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 max-w-xs truncate">
                    {achievement.desc}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                      {achievement.year}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(achievement)} className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(achievement.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Prestasi' : 'Tambah Prestasi Baru'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Penghargaan</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tahun</label>
                <input type="text" required value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Singkat</label>
                <textarea required rows={3} value={formData.desc} onChange={(e) => setFormData({...formData, desc: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"></textarea>
              </div>
              <div>
                <ImageUpload 
                  label="Foto/Gambar Prestasi"
                  value={formData.imageUrl}
                  onChange={(val) => setFormData({...formData, imageUrl: val})}
                />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Batal</button>
                <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Save className="w-4 h-4" /> Simpan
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
