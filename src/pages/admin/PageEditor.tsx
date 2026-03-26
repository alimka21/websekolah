import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { usePageStore } from '../../store/pageStore';

export default function PageEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pages, addPage, updatePage } = usePageStore();
  
  const isEditing = Boolean(id);
  const existingPage = isEditing ? pages.find(p => p.id === id) : null;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: ''
  });

  useEffect(() => {
    if (existingPage) {
      setFormData({
        title: existingPage.title,
        slug: existingPage.slug,
        content: existingPage.content
      });
    }
  }, [existingPage]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: !isEditing ? generateSlug(title) : formData.slug
    });
  };

  const handleSave = () => {
    if (!formData.title || !formData.slug) {
      alert('Judul dan slug harus diisi!');
      return;
    }

    if (isEditing && id) {
      updatePage(id, formData);
    } else {
      addPage({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    
    navigate('/admin/pages');
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'color': [] }, { 'background': [] }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin/pages" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">
            {isEditing ? 'Edit Halaman' : 'Tambah Halaman Baru'}
          </h1>
        </div>
        <div className="flex gap-2">
          <Link 
            to="/admin/pages"
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium flex items-center"
          >
            <X className="w-4 h-4 mr-2" />
            Batal
          </Link>
          <button 
            onClick={handleSave}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center transition-colors shadow-sm font-medium"
          >
            <Save className="w-4 h-4 mr-2" />
            Simpan Halaman
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Judul Halaman
              </label>
              <input 
                type="text" 
                value={formData.title}
                onChange={handleTitleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Masukkan judul halaman..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Slug (URL)
              </label>
              <div className="flex items-center">
                <span className="px-3 py-2 bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg text-slate-500 font-mono text-sm">
                  /page/
                </span>
                <input 
                  type="text" 
                  value={formData.slug}
                  onChange={(e) => setFormData({...formData, slug: e.target.value})}
                  className="w-full px-4 py-2 rounded-r-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-mono text-sm"
                  placeholder="slug-halaman"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Konten Halaman
            </label>
            <div className="border border-slate-300 rounded-lg overflow-hidden">
              <ReactQuill 
                theme="snow" 
                value={formData.content} 
                onChange={(content) => setFormData({...formData, content})} 
                modules={modules}
                className="h-96"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
