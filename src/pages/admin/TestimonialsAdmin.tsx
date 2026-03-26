import React, { useState } from 'react';
import { useTestimonialStore } from '../../store/testimonialStore';
import { useAuthStore } from '../../store/authStore';
import { Plus, Edit, Trash2, X, Save } from 'lucide-react';
import { confirmDialog, toast } from '../../utils/swal';

export default function TestimonialsAdmin() {
  const { getTestimonialsBySchoolId, addTestimonial, updateTestimonial, deleteTestimonial } = useTestimonialStore();
  const { schoolId } = useAuthStore();
  const testimonials = getTestimonialsBySchoolId(schoolId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    content: '',
    imageUrl: ''
  });

  const handleOpenModal = (testimonial?: { id: string, name: string, role: string, content: string, imageUrl: string }) => {
    if (testimonial) {
      setEditingId(testimonial.id);
      setFormData({
        name: testimonial.name,
        role: testimonial.role,
        content: testimonial.content,
        imageUrl: testimonial.imageUrl
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', role: '', content: '', imageUrl: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateTestimonial(editingId, formData);
      toast.fire({
        icon: 'success',
        title: 'Testimoni Berhasil Diperbarui'
      });
    } else {
      addTestimonial({ ...formData, schoolId: schoolId || null });
      toast.fire({
        icon: 'success',
        title: 'Testimoni Berhasil Ditambahkan'
      });
    }
    handleCloseModal();
  };

  const handleDelete = async (id: string) => {
    const result = await confirmDialog(
      'Hapus Testimoni',
      'Apakah Anda yakin ingin menghapus testimoni ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteTestimonial(id);
      toast.fire({
        icon: 'success',
        title: 'Testimoni Berhasil Dihapus'
      });
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Testimoni</h1>
          <p className="text-slate-500 mt-1">Kelola testimoni yang ditampilkan di halaman utama.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Tambah Testimoni
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-4 font-semibold text-slate-700">Foto</th>
              <th className="p-4 font-semibold text-slate-700">Nama</th>
              <th className="p-4 font-semibold text-slate-700">Peran</th>
              <th className="p-4 font-semibold text-slate-700">Isi Testimoni</th>
              <th className="p-4 font-semibold text-slate-700 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {testimonials.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50">
                <td className="p-4">
                  <img src={t.imageUrl} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                </td>
                <td className="p-4 font-medium text-slate-900">{t.name}</td>
                <td className="p-4 text-slate-600">{t.role}</td>
                <td className="p-4 text-slate-600 max-w-xs truncate">{t.content}</td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => handleOpenModal(t)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors mr-2"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(t.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {testimonials.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-500">
                  Belum ada testimoni.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {editingId ? 'Edit Testimoni' : 'Tambah Testimoni'}
              </h3>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Peran (Misal: Alumni, Orang Tua)</label>
                <input 
                  type="text" 
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">URL Foto</label>
                <input 
                  type="url" 
                  required
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                  placeholder="https://example.com/photo.jpg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Isi Testimoni</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                ></textarea>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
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
