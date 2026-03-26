import { create } from 'zustand';

export interface Teacher {
  id: number;
  name: string;
  role: string;
  subject: string;
  email: string;
  phone: string;
  imageUrl: string;
  status: string;
  bio?: string;
  office?: string;
  education?: string[];
  achievements?: string[];
  schoolId?: string | null;
}

interface TeacherState {
  teachers: Teacher[];
  setTeachers: (teachers: Teacher[]) => void;
  addTeacher: (teacher: Teacher) => void;
  updateTeacher: (id: number, teacher: Partial<Teacher>) => void;
  deleteTeacher: (id: number) => void;
  getTeachersBySchoolId: (schoolId: string | null | undefined) => Teacher[];
}

export const useTeacherStore = create<TeacherState>((set, get) => ({
  teachers: [
    { id: 1, name: 'Dr. Sarah Johnson', role: 'Kepala Sekolah', subject: 'Administrasi', email: 'sarah.j@school.edu', phone: '+62 812-3456-7890', imageUrl: 'https://picsum.photos/seed/sarah/400/400', status: 'Aktif', schoolId: 'school-1' },
    { id: 2, name: 'Michael Chen, M.Sc.', role: 'Guru Senior', subject: 'Matematika & Fisika', email: 'm.chen@school.edu', phone: '+62 812-3456-7891', imageUrl: 'https://picsum.photos/seed/michael/400/400', status: 'Aktif', schoolId: 'school-1' },
    { id: 3, name: 'Emily Rodriguez, M.A.', role: 'Kepala Departemen', subject: 'Sastra Inggris', email: 'e.rodriguez@school.edu', phone: '+62 812-3456-7892', imageUrl: 'https://picsum.photos/seed/emily/400/400', status: 'Cuti', schoolId: 'school-1' },
  ],
  setTeachers: (teachers) => set({ teachers }),
  addTeacher: (teacher) => set((state) => ({ teachers: [...state.teachers, teacher] })),
  updateTeacher: (id, updatedTeacher) => set((state) => ({
    teachers: state.teachers.map(t => t.id === id ? { ...t, ...updatedTeacher } : t)
  })),
  deleteTeacher: (id) => set((state) => ({
    teachers: state.teachers.filter(t => t.id !== id)
  })),
  getTeachersBySchoolId: (schoolId) => {
    if (!schoolId) return get().teachers;
    return get().teachers.filter(t => t.schoolId === schoolId || !t.schoolId);
  }
}));
