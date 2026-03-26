import React, { useState } from 'react';
import { Plus, Trash2, X, Save, Edit, Image as ImageIcon } from 'lucide-react';
import { useGalleryStore, GalleryImage } from '../../store/galleryStore';
import { useAuthStore } from '../../store/authStore';
import { confirmDialog, toast } from '../../utils/swal';
import ImageUpload from '../../components/ImageUpload';

export default function GalleryAdmin() {
  const { getImagesBySchoolId, addImage, updateImage, deleteImage } = useGalleryStore();
  const { schoolId } = useAuthStore();
  const images = getImagesBySchoolId(schoolId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: '', url: '', category: 'Umum' });

  const handleEdit = (image: GalleryImage) => {
    setFormData({ title: image.title, url: image.url, category: image.category || 'Umum' });
    setEditingId(image.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    const result = await confirmDialog(
      'Hapus Foto',
      'Apakah Anda yakin ingin menghapus foto ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteImage(id);
      toast.fire({
        icon: 'success',
        title: 'Foto Berhasil Dihapus'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateImage(editingId, formData);
      toast.fire({
        icon: 'success',
        title: 'Foto Berhasil Diperbarui'
      });
    } else {
      addImage({ id: Date.now(), ...formData, schoolId: schoolId || null });
      toast.fire({
        icon: 'success',
        title: 'Foto Berhasil Ditambahkan'
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', url: '', category: 'Umum' });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ title: '', url: '', category: 'Umum' });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Galeri</h1>
          <p className="text-slate-500 mt-1">Kelola foto-foto kegiatan sekolah.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Unggah Foto
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <div key={image.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group">
            <div className="relative aspect-square bg-slate-100">
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 gap-2">
                <button onClick={() => handleEdit(image)} className="p-3 bg-white text-blue-500 rounded-full hover:bg-blue-50 transition-colors shadow-lg transform scale-75 group-hover:scale-100 duration-300">
                  <Edit className="w-5 h-5" />
                </button>
                <button onClick={() => handleDelete(image.id)} className="p-3 bg-white text-red-500 rounded-full hover:bg-red-50 transition-colors shadow-lg transform scale-75 group-hover:scale-100 duration-300">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1">
                <ImageIcon className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{image.title}</span>
              </div>
              <div className="text-xs text-slate-500 pl-6">{image.category}</div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Foto' : 'Unggah Foto Baru'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul Foto</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
                <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary">
                  <option value="Umum">Umum</option>
                  <option value="Akademik">Akademik</option>
                  <option value="Ekstrakurikuler">Ekstrakurikuler</option>
                  <option value="Acara">Acara</option>
                  <option value="Fasilitas">Fasilitas</option>
                </select>
              </div>
              <div>
                <ImageUpload 
                  label="File Gambar"
                  value={formData.url}
                  onChange={(val) => setFormData({...formData, url: val})}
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
