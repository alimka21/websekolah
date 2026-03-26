import { create } from 'zustand';

export interface Agenda {
  id: number;
  title: string;
  date: string;
  month: string;
  time: string;
  type: string;
  location: string;
  status: string;
  desc: string;
  schoolId?: string | null;
}

interface AgendaState {
  agendas: Agenda[];
  calendarImageUrl: string;
  setAgendas: (agendas: Agenda[]) => void;
  setCalendarImageUrl: (url: string) => void;
  addAgenda: (agenda: Agenda) => void;
  updateAgenda: (id: number, agenda: Partial<Agenda>) => void;
  deleteAgenda: (id: number) => void;
  getAgendasBySchoolId: (schoolId: string | null | undefined) => Agenda[];
}

export const useAgendaStore = create<AgendaState>((set, get) => ({
  agendas: [
    { id: 1, title: 'Ujian Akhir Semester', date: '20', month: 'Des', time: '09:00 WIB', type: 'Akademik', location: 'Semua Kelas', status: 'Akan Datang', desc: 'Ujian akhir semester ganjil untuk seluruh siswa.', schoolId: 'school-1' },
    { id: 2, title: 'Hari Pertama Sekolah Semester Genap', date: '05', month: 'Jan', time: '08:00 WIB', type: 'Umum', location: 'Lapangan Utama', status: 'Akan Datang', desc: 'Upacara pembukaan semester genap.', schoolId: 'school-1' },
    { id: 3, title: 'Gala Amal Natal Tahunan', date: '15', month: 'Des', time: '18:00 WIB', type: 'Acara Spesial', location: 'Auditorium Utama', status: 'Akan Datang', desc: 'Acara amal tahunan untuk mengumpulkan dana.', schoolId: 'school-1' },
  ],
  calendarImageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
  setAgendas: (agendas) => set({ agendas }),
  setCalendarImageUrl: (url) => set({ calendarImageUrl: url }),
  addAgenda: (agenda) => set((state) => ({ agendas: [...state.agendas, agenda] })),
  updateAgenda: (id, updatedAgenda) => set((state) => ({
    agendas: state.agendas.map(a => a.id === id ? { ...a, ...updatedAgenda } : a)
  })),
  deleteAgenda: (id) => set((state) => ({
    agendas: state.agendas.filter(a => a.id !== id)
  })),
  getAgendasBySchoolId: (schoolId) => {
    if (!schoolId) return get().agendas;
    return get().agendas.filter(a => a.schoolId === schoolId || !a.schoolId);
  }
}));
