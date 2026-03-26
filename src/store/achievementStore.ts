import { create } from 'zustand';

export interface Achievement {
  id: number;
  title: string;
  desc: string;
  year: string;
  imageUrl: string;
  category?: string;
  schoolId?: string | null;
}

interface AchievementState {
  achievements: Achievement[];
  setAchievements: (achievements: Achievement[]) => void;
  addAchievement: (achievement: Achievement) => void;
  updateAchievement: (id: number, achievement: Partial<Achievement>) => void;
  deleteAchievement: (id: number) => void;
  getAchievementsBySchoolId: (schoolId: string | null | undefined) => Achievement[];
}

export const useAchievementStore = create<AchievementState>((set, get) => ({
  achievements: [
    { id: 1, title: 'Penghargaan Pendidikan Nasional', desc: 'Inovasi Terbaik dalam Integrasi Alat Pembelajaran Digital.', year: '2023', imageUrl: 'https://picsum.photos/seed/award1/400/300', schoolId: 'school-1' },
    { id: 2, title: 'Guru Terbaik Tahun Ini', desc: 'Dra. Siti Aminah dihormati atas bimbingan yang luar biasa.', year: '2023', imageUrl: 'https://picsum.photos/seed/award2/400/300', schoolId: 'school-1' },
    { id: 3, title: 'Emas Olimpiade Matematika', desc: 'Juara 1 di antara 50 sekolah yang bersaing secara regional.', year: '2023', imageUrl: 'https://picsum.photos/seed/award3/400/300', schoolId: 'school-1' },
    { id: 4, title: 'Juara Pameran Sains', desc: 'Proyek tentang sumber energi terbarukan memenangkan final negara bagian.', year: '2022', imageUrl: 'https://picsum.photos/seed/award4/400/300', schoolId: 'school-1' },
  ],
  setAchievements: (achievements) => set({ achievements }),
  addAchievement: (achievement) => set((state) => ({ achievements: [achievement, ...state.achievements] })),
  updateAchievement: (id, updatedAchievement) => set((state) => ({
    achievements: state.achievements.map(a => a.id === id ? { ...a, ...updatedAchievement } : a)
  })),
  deleteAchievement: (id) => set((state) => ({
    achievements: state.achievements.filter(a => a.id !== id)
  })),
  getAchievementsBySchoolId: (schoolId) => {
    if (!schoolId) return get().achievements;
    return get().achievements.filter(a => a.schoolId === schoolId || !a.schoolId);
  }
}));
