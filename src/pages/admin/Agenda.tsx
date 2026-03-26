import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Clock, MapPin, X, Save, Image as ImageIcon } from 'lucide-react';
import { useAgendaStore, Agenda } from '../../store/agendaStore';
import { useAuthStore } from '../../store/authStore';
import { confirmDialog, toast } from '../../utils/swal';
import ImageUpload from '../../components/ImageUpload';

export default function AgendaAdmin() {
  const { getAgendasBySchoolId, addAgenda, updateAgenda, deleteAgenda, calendarImageUrl, setCalendarImageUrl } = useAgendaStore();
  const { schoolId } = useAuthStore();
  const agendas = getAgendasBySchoolId(schoolId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: '', date: '', month: '', time: '', type: 'Akademik', location: '', desc: '' });

  const handleEdit = (agenda: Agenda) => {
    setFormData({ title: agenda.title, date: agenda.date, month: agenda.month, time: agenda.time, type: agenda.type, location: agenda.location, desc: agenda.desc || '' });
    setEditingId(agenda.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    const result = await confirmDialog(
      'Hapus Agenda',
      'Apakah Anda yakin ingin menghapus agenda ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteAgenda(id);
      toast.fire({
        icon: 'success',
        title: 'Agenda Berhasil Dihapus'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateAgenda(editingId, formData);
      toast.fire({
        icon: 'success',
        title: 'Agenda Berhasil Diperbarui'
      });
    } else {
      addAgenda({ id: Date.now(), ...formData, status: 'Akan Datang', schoolId: schoolId || null });
      toast.fire({
        icon: 'success',
        title: 'Agenda Berhasil Ditambahkan'
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', date: '', month: '', time: '', type: 'Akademik', location: '', desc: '' });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ title: '', date: '', month: '', time: '', type: 'Akademik', location: '', desc: '' });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Agenda</h1>
          <p className="text-slate-500 mt-1">Kelola jadwal acara dan kegiatan sekolah.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Agenda
        </button>
      </div>

      {/* Calendar Main Image Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-primary rounded-lg">
            <ImageIcon className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Gambar Utama Kalender</h2>
        </div>
        <div className="p-6">
          <div className="max-w-md">
            <ImageUpload 
              label="Unggah Gambar Kalender"
              value={calendarImageUrl}
              onChange={setCalendarImageUrl}
            />
            <p className="text-xs text-slate-500 mt-2">Gambar ini akan tampil sebagai latar belakang utama di bagian Kalender Sekolah pada halaman beranda.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari agenda..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Acara</th>
                <th className="px-6 py-4">Waktu & Lokasi</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agendas.map((agenda) => (
                <tr key={agenda.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-center border border-blue-100 shrink-0">
                        <span className="text-sm font-black text-slate-900">{agenda.date}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-500">{agenda.month}</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{agenda.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5 max-w-xs truncate">{agenda.desc}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    <div className="flex items-center gap-1.5 mb-1 text-xs">
                      <Clock className="w-3.5 h-3.5" /> {agenda.time}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <MapPin className="w-3.5 h-3.5" /> {agenda.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                      {agenda.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(agenda)} className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(agenda.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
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
              <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Agenda' : 'Tambah Agenda Baru'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Acara</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal (cth: 20)</label>
                  <input type="text" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Bulan (cth: Des)</label>
                  <input type="text" required value={formData.month} onChange={(e) => setFormData({...formData, month: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Waktu</label>
                  <input type="text" required placeholder="09:00 WIB" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                  <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary">
                    <option value="Akademik">Akademik</option>
                    <option value="Umum">Umum</option>
                    <option value="Acara Spesial">Acara Spesial</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lokasi</label>
                <input type="text" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Singkat</label>
                <textarea rows={2} value={formData.desc} onChange={(e) => setFormData({...formData, desc: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"></textarea>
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
