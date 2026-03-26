import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { useTeacherStore } from '../../store/teacherStore';
import { useAuthStore } from '../../store/authStore';
import ImageUpload from '../../components/ImageUpload';

export default function TeacherEditor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;
  const { teachers, addTeacher, updateTeacher } = useTeacherStore();
  const { schoolId } = useAuthStore();

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    subject: '',
    email: '',
    phone: '',
    office: '',
    bio: '',
    status: 'Aktif',
    imageUrl: '',
    education: [''],
    achievements: ['']
  });

  useEffect(() => {
    if (isEditing) {
      const teacherToEdit = teachers.find(t => t.id === Number(id));
      if (teacherToEdit) {
        setFormData({
          name: teacherToEdit.name,
          role: teacherToEdit.role,
          subject: teacherToEdit.subject,
          email: teacherToEdit.email,
          phone: teacherToEdit.phone,
          office: (teacherToEdit as unknown as Record<string, unknown>).office as string || '',
          bio: (teacherToEdit as unknown as Record<string, unknown>).bio as string || '',
          status: teacherToEdit.status,
          imageUrl: teacherToEdit.imageUrl,
          education: (teacherToEdit as unknown as Record<string, unknown>).education as string[] || [''],
          achievements: (teacherToEdit as unknown as Record<string, unknown>).achievements as string[] || ['']
        });
      }
    }
  }, [id, isEditing, teachers]);

  const handleArrayChange = (index: number, field: 'education' | 'achievements', value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: 'education' | 'achievements') => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayItem = (index: number, field: 'education' | 'achievements') => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateTeacher(Number(id), formData);
    } else {
      addTeacher({
        id: Date.now(),
        ...formData,
        schoolId: schoolId || null
      });
    }
    navigate('/admin/teachers');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/teachers')}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{isEditing ? 'Edit Profil Staf' : 'Tambah Staf Baru'}</h1>
          <p className="text-slate-500 mt-1">Lengkapi informasi profil guru atau staf.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Basic Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap & Gelar</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="Contoh: Dr. Budi Santoso, M.Pd."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jabatan</label>
                <input 
                  type="text" 
                  required 
                  value={formData.role} 
                  onChange={(e) => setFormData({...formData, role: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="Contoh: Kepala Sekolah"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Mata Pelajaran / Bidang</label>
                <input 
                  type="text" 
                  value={formData.subject} 
                  onChange={(e) => setFormData({...formData, subject: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="Contoh: Matematika"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="email@sekolah.edu"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nomor Telepon</label>
                <input 
                  type="text" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="+62 812..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Ruangan / Kantor</label>
                <input 
                  type="text" 
                  value={formData.office} 
                  onChange={(e) => setFormData({...formData, office: e.target.value})} 
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                  placeholder="Contoh: Ruang Guru 1"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Biografi Singkat</label>
              <textarea 
                rows={5}
                value={formData.bio} 
                onChange={(e) => setFormData({...formData, bio: e.target.value})} 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                placeholder="Tuliskan biografi singkat tentang guru/staf..."
              />
            </div>

            {/* Education History */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-semibold text-slate-700">Riwayat Pendidikan</label>
                <button 
                  type="button" 
                  onClick={() => addArrayItem('education')}
                  className="text-sm flex items-center gap-1 text-primary hover:text-blue-700 font-medium"
                >
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </div>
              <div className="space-y-3">
                {formData.education.map((edu, index) => (
                  <div key={index} className="flex gap-2">
                    <input 
                      type="text" 
                      value={edu} 
                      onChange={(e) => handleArrayChange(index, 'education', e.target.value)} 
                      className="flex-1 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                      placeholder="Contoh: S1 Pendidikan Matematika, Universitas Gadjah Mada (2000)"
                    />
                    <button 
                      type="button" 
                      onClick={() => removeArrayItem(index, 'education')}
                      className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-semibold text-slate-700">Penghargaan & Prestasi</label>
                <button 
                  type="button" 
                  onClick={() => addArrayItem('achievements')}
                  className="text-sm flex items-center gap-1 text-primary hover:text-blue-700 font-medium"
                >
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </div>
              <div className="space-y-3">
                {formData.achievements.map((ach, index) => (
                  <div key={index} className="flex gap-2">
                    <input 
                      type="text" 
                      value={ach} 
                      onChange={(e) => handleArrayChange(index, 'achievements', e.target.value)} 
                      className="flex-1 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary" 
                      placeholder="Contoh: Guru Teladan Tingkat Provinsi (2022)"
                    />
                    <button 
                      type="button" 
                      onClick={() => removeArrayItem(index, 'achievements')}
                      className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
              <select 
                value={formData.status} 
                onChange={(e) => setFormData({...formData, status: e.target.value})} 
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
              >
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>

            <div>
              <ImageUpload 
                label="Foto Profil"
                value={formData.imageUrl}
                onChange={(val) => setFormData({...formData, imageUrl: val})}
              />
            </div>
          </div>
        </div>
        
        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
          <button 
            type="button" 
            onClick={() => navigate('/admin/teachers')} 
            className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-200 rounded-xl transition-colors"
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-primary text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm shadow-primary/30"
          >
            <Save className="w-5 h-5" />
            {isEditing ? 'Simpan Perubahan' : 'Simpan Profil Staf'}
          </button>
        </div>
      </form>
    </div>
  );
}
