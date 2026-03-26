import { create } from 'zustand';

export interface GalleryImage {
  id: number;
  url: string;
  title: string;
  category: string;
  schoolId?: string | null;
}

interface GalleryState {
  images: GalleryImage[];
  setImages: (images: GalleryImage[]) => void;
  addImage: (image: GalleryImage) => void;
  updateImage: (id: number, image: Partial<GalleryImage>) => void;
  deleteImage: (id: number) => void;
  getImagesBySchoolId: (schoolId: string | null | undefined) => GalleryImage[];
}

export const useGalleryStore = create<GalleryState>((set, get) => ({
  images: [
    { id: 1, url: 'https://picsum.photos/seed/1/400/400', title: 'Kegiatan Belajar', category: 'Akademik', schoolId: 'school-1' },
    { id: 2, url: 'https://picsum.photos/seed/2/400/400', title: 'Upacara Bendera', category: 'Umum', schoolId: 'school-1' },
    { id: 3, url: 'https://picsum.photos/seed/3/400/400', title: 'Praktek Lab', category: 'Akademik', schoolId: 'school-1' },
    { id: 4, url: 'https://picsum.photos/seed/4/400/400', title: 'Lomba Olahraga', category: 'Ekstrakurikuler', schoolId: 'school-1' },
    { id: 5, url: 'https://picsum.photos/seed/5/400/400', title: 'Pentas Seni', category: 'Acara', schoolId: 'school-1' },
    { id: 6, url: 'https://picsum.photos/seed/6/400/400', title: 'Kunjungan Industri', category: 'Akademik', schoolId: 'school-1' },
  ],
  setImages: (images) => set({ images }),
  addImage: (image) => set((state) => ({ images: [image, ...state.images] })),
  updateImage: (id, updatedImage) => set((state) => ({
    images: state.images.map(img => img.id === id ? { ...img, ...updatedImage } : img)
  })),
  deleteImage: (id) => set((state) => ({
    images: state.images.filter(img => img.id !== id)
  })),
  getImagesBySchoolId: (schoolId) => {
    if (!schoolId) return get().images;
    return get().images.filter(img => img.schoolId === schoolId || !img.schoolId);
  }
}));
