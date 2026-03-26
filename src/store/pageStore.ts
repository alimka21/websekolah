import { create } from 'zustand';

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface PageState {
  pages: Page[];
  setPages: (pages: Page[]) => void;
  addPage: (page: Page) => void;
  updatePage: (id: string, page: Partial<Page>) => void;
  deletePage: (id: string) => void;
  getPageBySlug: (slug: string) => Page | undefined;
}

export const usePageStore = create<PageState>((set, get) => ({
  pages: [
    {
      id: '1',
      title: 'Sejarah',
      slug: 'sejarah',
      content: '<p>Didirikan dengan komitmen terhadap pendidikan berkualitas, sekolah ini telah berkembang dari sekolah komunitas kecil menjadi institusi pendidikan utama.</p>',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Makna Logo Sekolah',
      slug: 'makna-logo-sekolah',
      content: '<p>Logo sekolah kami melambangkan dedikasi terhadap ilmu pengetahuan dan karakter.</p>',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ],
  setPages: (pages) => set({ pages }),
  addPage: (page) => set((state) => ({ pages: [page, ...state.pages] })),
  updatePage: (id, updatedPage) => set((state) => ({
    pages: state.pages.map(p => p.id === id ? { ...p, ...updatedPage, updatedAt: new Date().toISOString() } : p)
  })),
  deletePage: (id) => set((state) => ({
    pages: state.pages.filter(p => p.id !== id)
  })),
  getPageBySlug: (slug) => {
    return get().pages.find(p => p.slug === slug);
  }
}));
