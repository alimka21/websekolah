import { create } from 'zustand';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  imageUrl: string;
  schoolId?: string | null;
}

interface TestimonialState {
  testimonials: Testimonial[];
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, testimonial: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  getTestimonialsBySchoolId: (schoolId: string | null | undefined) => Testimonial[];
}

export const useTestimonialStore = create<TestimonialState>((set, get) => ({
  testimonials: [
    {
      id: '1',
      name: 'Budi Santoso',
      role: 'Alumni 2020',
      content: 'Sekolah ini memberikan pondasi yang kuat untuk karir saya. Fasilitas lengkap dan guru yang sangat mendukung.',
      imageUrl: 'https://picsum.photos/seed/testi1/200/200',
      schoolId: 'school-1'
    },
    {
      id: '2',
      name: 'Siti Aminah',
      role: 'Orang Tua Siswa',
      content: 'Saya sangat senang melihat perkembangan anak saya sejak bersekolah di sini. Karakter dan akademiknya berkembang pesat.',
      imageUrl: 'https://picsum.photos/seed/testi2/200/200',
      schoolId: 'school-1'
    },
    {
      id: '3',
      name: 'Andi Wijaya',
      role: 'Siswa Kelas XII',
      content: 'Lingkungan belajar yang menyenangkan dan banyak kegiatan ekstrakurikuler yang bermanfaat.',
      imageUrl: 'https://picsum.photos/seed/testi3/200/200',
      schoolId: 'school-1'
    }
  ],
  addTestimonial: (testimonial) => set((state) => ({
    testimonials: [...state.testimonials, { ...testimonial, id: Math.random().toString(36).substr(2, 9) }]
  })),
  updateTestimonial: (id, updatedTestimonial) => set((state) => ({
    testimonials: state.testimonials.map((t) => (t.id === id ? { ...t, ...updatedTestimonial } : t))
  })),
  deleteTestimonial: (id) => set((state) => ({
    testimonials: state.testimonials.filter((t) => t.id !== id)
  })),
  getTestimonialsBySchoolId: (schoolId) => {
    if (!schoolId) return get().testimonials;
    return get().testimonials.filter(t => t.schoolId === schoolId || !t.schoolId);
  }
}));
