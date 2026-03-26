import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, FileText, Link as LinkIcon, X, Save, FileUp } from 'lucide-react';
import { useDocumentStore, Document } from '../../store/documentStore';
import { useAuthStore } from '../../store/authStore';
import { confirmDialog, toast } from '../../utils/swal';

export default function DocumentsAdmin() {
  const { getDocumentsBySchoolId, addDocument, updateDocument, deleteDocument } = useDocumentStore();
  const { schoolId } = useAuthStore();
  const documents = getDocumentsBySchoolId(schoolId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Document>>({ 
    title: '', 
    url: '', 
    type: 'pdf',
    size: '0.0 MB'
  });

  const handleEdit = (doc: Document) => {
    setFormData(doc);
    setEditingId(doc.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    const result = await confirmDialog(
      'Hapus Dokumen',
      'Apakah Anda yakin ingin menghapus dokumen ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteDocument(id);
      toast.fire({
        icon: 'success',
        title: 'Dokumen Berhasil Dihapus'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    
    if (editingId) {
      updateDocument(editingId, { ...formData, date });
      toast.fire({
        icon: 'success',
        title: 'Dokumen Berhasil Diperbarui'
      });
    } else {
      addDocument({ 
        id: Date.now().toString(), 
        title: formData.title || '',
        url: formData.url || '',
        type: formData.type || 'pdf',
        size: formData.size || '0.0 MB',
        date,
        schoolId: schoolId || null
      });
      toast.fire({
        icon: 'success',
        title: 'Dokumen Berhasil Ditambahkan'
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', url: '', type: 'pdf', size: '0.0 MB' });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Mock upload - in real app would upload to storage
      const size = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      setFormData({ 
        ...formData, 
        title: file.name.replace('.pdf', ''),
        size,
        type: 'pdf',
        url: URL.createObjectURL(file) // Temporary URL for preview
      });
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Dokumen</h1>
          <p className="text-slate-500 mt-1">Kelola file unduhan dan dokumen resmi sekolah.</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ title: '', url: '', type: 'pdf', size: '0.0 MB' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Dokumen
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari dokumen..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Dokumen</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipe</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ukuran / Sumber</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${doc.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {doc.type === 'pdf' ? <FileText className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                      </div>
                      <span className="font-medium text-slate-900">{doc.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      doc.type === 'pdf' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {doc.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {doc.type === 'pdf' ? doc.size : 'Google Drive / External'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{doc.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(doc)}
                        className="p-2 text-slate-400 hover:text-primary transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(doc.id)}
                        className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                        title="Hapus"
                      >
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">
                {editingId ? 'Edit Dokumen' : 'Tambah Dokumen Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Judul Dokumen</label>
                <input 
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="Contoh: Panduan Akademik 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Sumber</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'pdf' })}
                    className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                      formData.type === 'pdf' 
                        ? 'bg-primary/10 border-primary text-primary font-bold' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    File PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'link' })}
                    className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                      formData.type === 'link' 
                        ? 'bg-primary/10 border-primary text-primary font-bold' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <LinkIcon className="w-4 h-4" />
                    Link / Drive
                  </button>
                </div>
              </div>

              {formData.type === 'pdf' ? (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Upload File PDF</label>
                  <div className="relative">
                    <input 
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="pdf-upload"
                    />
                    <label 
                      htmlFor="pdf-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl hover:bg-slate-50 hover:border-primary transition-all cursor-pointer"
                    >
                      <FileUp className="w-8 h-8 text-slate-400 mb-2" />
                      <span className="text-sm text-slate-600 font-medium">Klik untuk upload atau drag & drop</span>
                      <span className="text-xs text-slate-400 mt-1">Hanya file PDF (Maks. 10MB)</span>
                    </label>
                  </div>
                  {formData.url && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-green-600 font-medium">
                      <FileText className="w-3 h-3" />
                      File terpilih: {formData.title}.pdf ({formData.size})
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Link Google Drive / URL</label>
                  <input 
                    type="url"
                    required
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="https://drive.google.com/file/d/..."
                  />
                </div>
              )}

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
