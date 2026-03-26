import { create } from 'zustand';

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  author: string;
  category: string;
  status: string;
  content: string;
  imageUrl: string;
  views?: number;
  schoolId?: string | null;
}

interface BlogState {
  posts: BlogPost[];
  setPosts: (posts: BlogPost[]) => void;
  addPost: (post: BlogPost) => void;
  updatePost: (id: number, post: Partial<BlogPost>) => void;
  deletePost: (id: number) => void;
  getPostById: (id: string | number) => BlogPost | undefined;
  getPostsBySchoolId: (schoolId: string | null | undefined) => BlogPost[];
}

export const useBlogStore = create<BlogState>((set, get) => ({
  posts: [
    { id: 1, title: 'Pentingnya STEM dalam Pendidikan Modern', date: '24 Okt 2023', author: 'Admin', category: 'Pendidikan', status: 'Diterbitkan', content: '<p>Konten artikel...</p>', imageUrl: 'https://picsum.photos/seed/stem/800/400', views: 1250, schoolId: 'school-1' },
    { id: 2, title: 'Persiapan Pameran Sekolah Tahunan', date: '20 Okt 2023', author: 'Admin', category: 'Acara', status: 'Diterbitkan', content: '<p>Konten artikel...</p>', imageUrl: 'https://picsum.photos/seed/pameran/800/400', views: 850, schoolId: 'school-1' },
    { id: 3, title: 'Rekap Pekan Kesadaran Kesehatan Mental', date: '15 Okt 2023', author: 'Admin', category: 'Kesehatan', status: 'Draf', content: '<p>Konten artikel...</p>', imageUrl: 'https://picsum.photos/seed/mental/800/400', views: 320, schoolId: 'school-1' },
  ],
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  updatePost: (id, updatedPost) => set((state) => ({
    posts: state.posts.map(p => p.id === id ? { ...p, ...updatedPost } : p)
  })),
  deletePost: (id) => set((state) => ({
    posts: state.posts.filter(p => p.id !== id)
  })),
  getPostById: (id) => {
    const numId = typeof id === 'string' ? parseInt(id, 10) : id;
    return get().posts.find(p => p.id === numId);
  },
  getPostsBySchoolId: (schoolId) => {
    if (!schoolId) return get().posts;
    return get().posts.filter(p => p.schoolId === schoolId || !p.schoolId);
  }
}));
