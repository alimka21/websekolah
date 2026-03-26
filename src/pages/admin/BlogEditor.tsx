import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { ArrowLeft, Save, Check, Image as ImageIcon } from 'lucide-react';
import { useBlogStore } from '../../store/blogStore';
import { useAuthStore } from '../../store/authStore';

export default function BlogEditor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const { posts, addPost, updatePost } = useBlogStore();
  const { user, schoolId } = useAuthStore();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Pendidikan',
    author: user?.user_metadata?.full_name || 'Admin',
    content: '',
    imageUrl: '',
    status: 'Draf',
    date: new Date().toISOString().split('T')[0],
    schoolId: schoolId || null
  });

  const [newCategory, setNewCategory] = useState('');
  const [categories, setCategories] = useState(['Pendidikan', 'Acara', 'Kesehatan', 'Pengumuman']);

  useEffect(() => {
    if (isEditing) {
      const postToEdit = posts.find(p => p.id === Number(id));
      if (postToEdit) {
        // Try to parse the date string back to YYYY-MM-DD if possible, 
        // or just use today's date if it's in a non-standard format
        let dateValue = new Date().toISOString().split('T')[0];
        if (postToEdit.date) {
          const parsedDate = new Date(postToEdit.date);
          if (!isNaN(parsedDate.getTime())) {
            dateValue = parsedDate.toISOString().split('T')[0];
          }
        }

        setFormData({
          title: postToEdit.title,
          category: postToEdit.category,
          author: postToEdit.author,
          content: postToEdit.content,
          imageUrl: postToEdit.imageUrl,
          status: postToEdit.status,
          date: dateValue,
          schoolId: postToEdit.schoolId || schoolId || null
        });
        setCategories(prev => {
          if (!prev.includes(postToEdit.category)) {
            return [...prev, postToEdit.category];
          }
          return prev;
        });
      }
    }
  }, [id, isEditing, posts, schoolId]);

  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setFormData({ ...formData, category: newCategory });
      setNewCategory('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedDate = new Date(formData.date).toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });

    if (isEditing) {
      updatePost(Number(id), {
        ...formData,
        date: formattedDate
      });
    } else {
      addPost({
        id: Date.now(),
        ...formData,
        date: formattedDate
      });
    }
    navigate('/admin/blog');
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'script': 'sub'}, { 'script': 'super' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'direction': 'rtl' }],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/blog')}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{isEditing ? 'Edit Artikel' : 'Tulis Artikel Baru'}</h1>
          <p className="text-slate-500 mt-1">Buat konten yang menarik untuk pengunjung website.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Judul Artikel</label>
              <input 
                type="text" 
                required 
                placeholder="Masukkan judul yang menarik..." 
                value={formData.title} 
                onChange={(e) => setFormData({...formData, title: e.target.value})} 
                className="w-full p-3 text-lg border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Konten Artikel</label>
              <div className="border border-slate-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                <ReactQuill 
                  theme="snow" 
                  value={formData.content} 
                  onChange={(content) => setFormData({...formData, content})} 
                  modules={modules}
                  className="bg-white"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tanggal Publikasi</label>
                <input 
                  type="date" 
                  value={formData.date} 
                  onChange={(e) => setFormData({...formData, date: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Status Publikasi</label>
                <select 
                  value={formData.status} 
                  onChange={(e) => setFormData({...formData, status: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
                >
                  <option value="Draf">Simpan sebagai Draf</option>
                  <option value="Diterbitkan">Terbitkan Langsung</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Kategori</label>
              <div className="space-y-3">
                <select 
                  value={formData.category} 
                  onChange={(e) => setFormData({...formData, category: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Kategori baru..." 
                    value={newCategory} 
                    onChange={(e) => setNewCategory(e.target.value)} 
                    className="flex-1 p-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  />
                  <button 
                    type="button" 
                    onClick={handleAddCategory} 
                    className="px-3 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-sm font-medium"
                  >
                    Tambah
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Penulis</label>
              <input 
                type="text" 
                required 
                value={formData.author} 
                onChange={(e) => setFormData({...formData, author: e.target.value})} 
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">URL Gambar Sampul</label>
              <input 
                type="url" 
                placeholder="https://..." 
                value={formData.imageUrl} 
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} 
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary mb-3" 
              />
              {formData.imageUrl ? (
                <div className="aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                </div>
              ) : (
                <div className="aspect-video rounded-lg border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                  <span className="text-xs font-medium">Preview Gambar</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
          <button 
            type="button" 
            onClick={() => navigate('/admin/blog')} 
            className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-200 rounded-xl transition-colors"
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-primary text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm shadow-primary/30"
          >
            {formData.status === 'Diterbitkan' ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {isEditing ? 'Simpan Perubahan' : (formData.status === 'Diterbitkan' ? 'Terbitkan Artikel' : 'Simpan Draf')}
          </button>
        </div>
      </form>
    </div>
  );
}
