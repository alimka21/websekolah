import React from 'react';
import { Plus, Search, Edit, Trash2, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTeacherStore } from '../../store/teacherStore';
import { useAuthStore } from '../../store/authStore';
import { confirmDialog, toast } from '../../utils/swal';

export default function TeachersAdmin() {
  const navigate = useNavigate();
  const { getTeachersBySchoolId, deleteTeacher } = useTeacherStore();
  const { schoolId } = useAuthStore();
  const teachers = getTeachersBySchoolId(schoolId);

  const handleEdit = (id: number) => {
    navigate(`/admin/teachers/edit/${id}`);
  };

  const handleDelete = async (id: number) => {
    const result = await confirmDialog(
      'Hapus Staf',
      'Apakah Anda yakin ingin menghapus staf ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (result.isConfirmed) {
      deleteTeacher(id);
      toast.fire({
        icon: 'success',
        title: 'Staf Berhasil Dihapus'
      });
    }
  };

  const openAddPage = () => {
    navigate('/admin/teachers/create');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Guru & Staf</h1>
          <p className="text-slate-500 mt-1">Kelola profil guru dan staf sekolah.</p>
        </div>
        <button 
          onClick={openAddPage}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Staf
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari staf..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Profil</th>
                <th className="px-6 py-4">Jabatan</th>
                <th className="px-6 py-4">Deskripsi Singkat</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 overflow-hidden">
                        {teacher.imageUrl ? (
                          <img src={teacher.imageUrl} alt={teacher.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-5 h-5" />
                        )}
                      </div>
                      <div className="font-bold text-slate-900">{teacher.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-primary font-medium">{teacher.role}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {teacher.subject}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      teacher.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {teacher.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(teacher.id)} className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(teacher.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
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

      {/* Modal removed as we use Swal */}
    </div>
  );
}
